import { ZUGANG, frist } from "./rangliste.js?v=250";

export const MELDUNGEN_FREI = true;
export const DATENSCHUTZ = "Datenschutz: Erst wenn du es einschaltest, werden die Melde-Adresse deines Geräts und die Zeitpunkte, zu denen etwas fertig wird, an unseren Speicher bei Supabase (EU) gesendet. Was fertig wird, bleibt auf deinem Gerät. Die Meldung stellt der Dienst deines Geräts oder Browsers zu, zum Beispiel Apple, Google oder Mozilla, auch in den USA. Technisch wird dabei deine IP-Adresse verarbeitet; gegen Missbrauch zählen wir Anfragen kurz unter einem Hash davon. Einen Zeitpunkt löschen wir, sobald er gemeldet ist oder du zurückkommst. Die Adresse löschen wir, wenn du ausschaltest oder 60 Tage nicht gespielt hast.";

const MERKER = "the-game-meldungen", FACH = "12-21-meldungen";
const MAX_SEKUNDEN = 90000;

export const termine = (liste) => liste.filter(([s]) => s > 0 && s <= MAX_SEKUNDEN).map(([s, name]) => [Math.ceil(s), name]).sort((a, b) => a[0] - b[0]);
const bytes = (b64) => Uint8Array.from(atob(b64.replace(/-/g, "+").replace(/_/g, "/")), (z) => z.charCodeAt(0));

export function meldungenDienst({ zugang = ZUGANG, frei = MELDUNGEN_FREI, platz = globalThis.localStorage, holen = (...a) => fetch(...a), welt = globalThis, liste, zu, t = (s) => s }) {
  const nav = welt.navigator, aktiv = !!(frei && zugang.url && zugang.key && nav?.serviceWorker && welt.caches);
  const lesen = () => {
    try {
      return JSON.parse(platz.getItem(MERKER)) || {};
    } catch {
      return {};
    }
  };
  async function anfrage(name, body = {}) {
    const antwort = await holen(zugang.url + "/rest/v1/rpc/" + name, {
      method: "POST",
      headers: { apikey: zugang.key, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
      signal: frist(10000),
    });
    const daten = antwort.ok && (await antwort.json());
    if (!daten || daten.fehler) throw new Error("push " + (daten?.fehler || antwort.status));
    return daten;
  }
  let kette = Promise.resolve();
  const nacheinander = (tun) => (kette = kette.catch(() => {}).then(tun));
  const setzen = (adresse, sekunden) => anfrage("push_setzen", { p_adresse: adresse, p_sekunden: sekunden });
  const abonnieren = async (reg, key) => (await reg.pushManager.getSubscription()) || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) });

  const dienst = {
    aktiv,
    an: () => aktiv && !!lesen().an,
    lage: () => (!welt.PushManager || !welt.Notification ? "ohne" : welt.Notification.permission === "denied" ? "gesperrt" : dienst.an() ? "an" : "aus"),
    async einschalten() {
      if ((await welt.Notification.requestPermission()) !== "granted") return false;
      const { key } = await anfrage("push_schluessel_lesen");
      await nav.serviceWorker.register("sw.js?v=250");
      const abo = await abonnieren(await nav.serviceWorker.ready, key);
      await nacheinander(() => setzen(abo.endpoint, []));
      platz.setItem(MERKER, JSON.stringify({ an: true, key, adresse: abo.endpoint }));
      return true;
    },
    async ausschalten() {
      const d = lesen();
      if (d.adresse) await nacheinander(() => anfrage("push_loeschen", { p_adresse: d.adresse }));
      platz.removeItem(MERKER);
      await nav.serviceWorker.getRegistration().then((r) => r?.pushManager.getSubscription()).then((a) => a?.unsubscribe()).catch(() => {});
    },
    verlassen() {
      const d = lesen();
      if (!aktiv || !d.an || zu()) return;
      const offen = termine(liste()), jetzt = Date.now();
      const merken = welt.caches.open(FACH).then((c) => c.put("liste", new Response(JSON.stringify({ titel: "12:21", fertig: t("Fertig") + ": ", sonst: t("Etwas ist fertig."), liste: offen.map(([s, name]) => [jetzt + s * 1000, t(name)]) }))));
      return Promise.allSettled([merken, nacheinander(() => setzen(d.adresse, [...new Set(offen.map(([s]) => s))]))]);
    },
    async zurueck() {
      const d = lesen();
      if (!aktiv || !d.an || dienst.lage() !== "an") return;
      try {
        const reg = await nav.serviceWorker.ready, abo = await abonnieren(reg, d.key);
        for (const m of (await reg.getNotifications?.()) || []) m.close();
        if (!lesen().an) return;
        if (abo.endpoint !== d.adresse) {
          platz.setItem(MERKER, JSON.stringify({ ...d, adresse: abo.endpoint }));
          nacheinander(() => anfrage("push_loeschen", { p_adresse: d.adresse })).catch(() => {});
        }
        await nacheinander(() => setzen(abo.endpoint, []));
      } catch {}
    },
  };
  return dienst;
}

export function meldungenSeite({ box, dienst, el, zu }) {
  const hinweis = (s) => el("p", "hinweis", s);
  const zeigen = (meldung = "") => {
    const lage = dienst.lage(), m = hinweis(meldung);
    m.setAttribute("role", "status");
    const an = Object.assign(el("input"), { type: "checkbox", checked: lage === "an", disabled: zu() || (lage !== "an" && lage !== "aus") });
    const schalter = el("label", "schalter");
    schalter.append(an, " Bescheid sagen, wenn etwas fertig ist");
    an.addEventListener("change", async () => {
      an.disabled = true;
      const ein = an.checked;
      try {
        const ok = ein ? await dienst.einschalten() : (await dienst.ausschalten(), true);
        zeigen(!ok ? "Ohne deine Erlaubnis kommt keine Meldung." : ein ? "Eingeschaltet." : "Ausgeschaltet und auf dem Server gelöscht.");
      } catch {
        zeigen("Das ging gerade nicht. Bitte später nochmal.");
      }
    });
    box.replaceChildren(
      el("h3", "", "Meldungen"),
      schalter,
      hinweis("Du bekommst eine Meldung, wenn ein Ausbau, eine Kiste oder eine Forschung fertig ist, auch wenn das Spiel zu ist. Sie kann ein bis zwei Minuten später kommen."),
      ...(lage === "ohne" ? [hinweis("Auf dem iPhone geht das nur in der App vom Home-Bildschirm: in Safari auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“. Dein Spielstand kommt nicht von selbst mit, sichere ihn vorher unter „Spielstand“.")] : []),
      ...(lage === "gesperrt" ? [hinweis("Meldungen sind für 12:21 gesperrt. Erlaube sie in den Einstellungen deines Geräts.")] : []),
      m,
      hinweis(DATENSCHUTZ),
    );
  };
  zeigen();
  return zeigen;
}
