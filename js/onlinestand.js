import { ZUGANG, frist } from "./rangliste.js?v=251";
import { halten } from "./bedienung.js?v=251";
import { kopieren, speichernZeigen, wackeln } from "./antwort.js?v=251";
import { allesOnlineLoeschen, MAIL_DATENSCHUTZ, MAIL_PFLICHT, PFLICHT_DATENSCHUTZ } from "./konto.js?v=251";
import { ausText, kappen, VERSION } from "./speicher.js?v=251";

export const FREI = true;

const MERKER = "the-game-online";
export const MAX_BYTES = 60000;
const ZEICHEN = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

const pruefzeichen = (s) => ZEICHEN[[...s].reduce((a, z, i) => a + (i + 1) * ZEICHEN.indexOf(z), 0) % 31];
export const codeZeigen = (code) => code.match(/.{4}/g).join("-");
export function codeNeu(krypto = globalThis.crypto) {
  const s = [...krypto.getRandomValues(new Uint8Array(19))].map((b) => ZEICHEN[b & 31]).join("");
  return s + pruefzeichen(s);
}
export function codeLesen(roh) {
  const s = String(roh || "").toUpperCase().replace(/[IL]/g, "1").replace(/O/g, "0").replace(/[\s-]/g, "");
  return /^[0-9A-HJKMNP-TV-Z]{20}$/.test(s) && pruefzeichen(s.slice(0, 19)) === s[19] ? s : "";
}
const hex = (puffer) => [...new Uint8Array(puffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

const seiteVon = (stand) => stand.seiten[stand.aktiveSeite];
const weitVon = ({ gemeinsam: g, ...stand }) => {
  const s = seiteVon(stand);
  return [s.level, s.gesamtVerdient, g.forschung?.za, g.perma?.neustarts].map((n) => Number(n) || 0);
};

export function fuerOnline(stand) {
  const s = JSON.parse(JSON.stringify(stand, kappen));
  s.zuletztGespeichert = Date.now();
  if (s.gemeinsam.figur) Object.assign(s.gemeinsam.figur, { name: "", geschlecht: "", titel: "" });
  return JSON.stringify(s);
}

export function geladenPruefen(text, jetzt) {
  if (typeof text !== "string" || groesse(text) > MAX_BYTES) return { fehler: "Der Online-Stand ist beschädigt." };
  let roh;
  try {
    roh = JSON.parse(text, (k, v) => {
      if (k === "__proto__" || k === "constructor" || k === "prototype") throw new Error("Schlüssel");
      if (typeof v === "number" && !Number.isFinite(v)) throw new Error("Zahl");
      if (/[<>]/.test(k) || (typeof v === "string" && (v.length > 200 || /[<>]/.test(v)))) throw new Error("Text");
      return v;
    });
  } catch {
    return { fehler: "Der Online-Stand ist beschädigt." };
  }
  if (roh && Number(roh.version) > VERSION) return { fehler: "Der Online-Stand ist von einer neueren Version. Bitte lade das Spiel neu." };
  if (roh && Number(roh.version) < 21) return { fehler: "Der Online-Stand ist zu alt für diese Version." };
  const e = ausText(JSON.stringify(roh));
  if (e.fehler) return e;
  const hier = (jetzt && jetzt.gemeinsam.figur) || {};
  e.stand.gemeinsam.figur = Object.assign(e.stand.gemeinsam.figur || {}, { name: hier.name || "", geschlecht: hier.geschlecht || "", titel: hier.titel || "" });
  return e;
}

const groesse = (text) => new TextEncoder().encode(text).length;
const FEHLER = {
  bremse: "Gerade zu viele Anfragen. Bitte später nochmal.",
  zu_gross: "Der Spielstand ist zu groß für die Online-Sicherung.",
  voll: "Der Online-Speicher ist gerade voll. Bitte später nochmal.",
  unbekannt: "Zu diesem Code gibt es keinen Online-Stand.",
  weg: "Dein Online-Stand wurde gelöscht. Auf diesem Gerät ist alles noch da.",
  ungueltig: "Dieser Spielstand lässt sich nicht online sichern. Auf diesem Gerät ist er sicher.",
};

export function onlineDienst({ zugang = ZUGANG, frei = FREI, platz = globalThis.localStorage, holen = (...a) => fetch(...a), krypto = globalThis.crypto, stand, zu, uebernehmen }) {
  const aktiv = !!(frei && zugang.url && zugang.key && krypto && krypto.subtle);
  const lesen = () => {
    try {
      const d = JSON.parse(platz.getItem(MERKER));
      return d && codeLesen(d.code) ? d : {};
    } catch {
      return {};
    }
  };
  const merken = (d) => platz.setItem(MERKER, JSON.stringify(d));
  const schluessel = async (code) => hex(await krypto.subtle.digest("SHA-256", new TextEncoder().encode("12:21-online:" + code)));
  const neuesGeraet = () => hex(krypto.getRandomValues(new Uint8Array(8)));

  async function anfrage(name, body) {
    const text = JSON.stringify(body);
    const antwort = await holen(zugang.url + "/rest/v1/rpc/" + name, {
      method: "POST",
      headers: { apikey: zugang.key, "Content-Type": "application/json" },
      body: text,
      keepalive: groesse(text) < 60000,
      signal: frist(10000),
    });
    if (!antwort.ok) throw new Error("Online " + antwort.status);
    const daten = await antwort.json();
    if (!daten || typeof daten !== "object") throw new Error("Online leer");
    if (daten.fehler) throw Object.assign(new Error(FEHLER[daten.fehler] || "Das ging nicht."), { art: String(daten.fehler) });
    return daten;
  }

  let laeuft = null;
  const sichern = (ja = false) =>
    (laeuft ||= (async () => {
      const d = lesen();
      if (!aktiv || !d.code || zu()) return "aus";
      if (d.frage && !ja) return "frage";
      if (d.frage && Number(d.frage.version) > VERSION) return "frage";
      const jetzt = stand(), weit = weitVon(jetzt);
      if (!ja && d.info && d.weit?.some((n, i) => weit[i] < n)) {
        merken({ ...d, frage: d.info });
        return "frage";
      }
      const text = fuerOnline(jetzt), art = groesse(text) > MAX_BYTES ? "zu_gross" : geladenPruefen(text).fehler && "ungueltig";
      if (art) throw Object.assign(new Error(FEHLER[art]), { art });
      const r = await anfrage("online_speichern", {
        p_schluessel: await schluessel(d.code),
        p_geraet: d.geraet,
        p_basis: d.frage ? d.frage.nr : d.nr || 0,
        p_stand: text,
        p_neu: ja || !!d.neu,
      }).catch((e) => {
        if (e.art === "weg" && lesen().code === d.code) platz.removeItem(MERKER);
        throw e;
      });
      const nun = lesen();
      if (nun.code !== d.code) return "aus";
      if (r.konflikt) {
        merken({ ...nun, frage: r.konflikt });
        return "frage";
      }
      merken({ code: d.code, geraet: d.geraet, nr: r.nr, info: r, weit, ...(nun.neu && !d.neu && { neu: true }) });
      return "ok";
    })().finally(() => (laeuft = null)));

  async function laden(code, nr = null) {
    const d = await anfrage("online_laden", { p_schluessel: await schluessel(code), p_nr: nr });
    const e = geladenPruefen(d.stand, stand());
    if (e.fehler) throw new Error(e.fehler);
    return { code, stand: e.stand, info: d.info, versionen: Array.isArray(d.versionen) ? d.versionen.slice(0, 5) : [d.info] };
  }

  return {
    aktiv,
    daten: lesen,
    sichern,
    async einschalten() {
      if (!aktiv || zu() || lesen().code) return "aus";
      merken({ code: codeNeu(krypto), geraet: neuesGeraet(), nr: 0 });
      return sichern();
    },
    async holen(roh, nr) {
      const code = codeLesen(roh || lesen().code);
      if (!code) throw new Error("Der Code stimmt nicht. Bitte prüfe die 20 Zeichen.");
      if (zu()) throw new Error("Das geht mit diesem Spielstand nicht.");
      return laden(code, nr);
    },
    annehmen(geholt) {
      if (zu() || !uebernehmen(geholt.stand)) return false;
      const d = lesen();
      merken({ code: geholt.code, geraet: d.code === geholt.code ? d.geraet : neuesGeraet(), nr: geholt.versionen[0].nr, info: geholt.versionen[0], weit: weitVon(stand()), neu: true });
      return true;
    },
    ersetzt() {
      const d = lesen();
      try {
        if (d.code) merken({ ...d, neu: true });
      } catch {}
    },
    async loeschen() {
      const d = lesen();
      if (!aktiv || !d.code) return;
      if (laeuft) await laeuft.catch(() => {});
      await anfrage("online_loeschen", { p_schluessel: await schluessel(d.code) });
      platz.removeItem(MERKER);
    },
    ausschalten: () => platz.removeItem(MERKER),
  };
}

const DATENSCHUTZ = "Datenschutz: Erst wenn du es einschaltest oder einen Code lädst, werden dein Spielstand, eine zufällige Geräte-Kennung und ein Hash deines Codes an unseren Speicher bei Supabase (EU) gesendet. Dabei wird technisch auch deine IP-Adresse verarbeitet; gegen Missbrauch zählen wir Anfragen kurz unter einem Hash davon. Dein Profil-Name bleibt auf dem Gerät. Im Spielstand steckt auch die Zufalls-Kennung der Rangliste, damit du nach einem Gerätewechsel nicht doppelt stehst. Wir behalten die letzten 5 Stände. Wird 12 Monate lang nichts gesichert, löschen wir sie (ganz neue, nur einmal gesicherte Stände mit Level unter 5 schon nach 30 Tagen). Du kannst alles hier jederzeit löschen. Fragen zum Datenschutz: HB Labs, 1221game.hblabs@gmail.com";

export function onlineSeite({ box, dienst, konto, el, stand, zu, nummer, melden, zahl, pflicht = MAIL_PFLICHT, warten = () => false }) {
  const knopf = (text, klasse, tun) => {
    const k = Object.assign(el("button", "knopf " + klasse, text), { type: "button" });
    k.addEventListener("click", () => tun(k));
    return k;
  };
  const hinweis = (t) => el("p", "hinweis", t);
  const wann = (t) => {
    const d = new Date(t);
    return isNaN(d) ? "unbekannt" : d.toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" });
  };
  const ganz = (x) => Math.max(1, Math.floor(Number(x)) || 1);
  const satz = (i) => "Zeitalter " + (nummer(i.zeitalter) || "?") + " · Level " + ganz(i.stufe) + " · Spieler-Level " + ganz(i.level) + (i.verdient != null && Number(i.verdient) >= 0 ? " · " + zahl(Number(i.verdient)) + " verdient" : "") + " · " + wann(i.gespeichert);
  const satzStand = (s, zeit) => {
    const x = seiteVon(s);
    return satz({ zeitalter: x.zeitalter, stufe: x.kampf && x.kampf.stufe, level: x.level, verdient: x.gesamtVerdient, gespeichert: zeit });
  };
  const hierSatz = () => "Dieses Gerät: " + satzStand(stand(), Date.now());
  const grund = (e) => (e && (e.art || /^(Das|Der|Im) /.test(e.message)) ? e.message : "Keine Verbindung. Dein Spielstand auf dem Gerät ist sicher.");
  const halteKnopf = (text, tun) => {
    const k = Object.assign(el("button", "knopf rot", text), { type: "button" });
    halten(k, tun);
    return k;
  };
  const machen = async (tun, meldung = "") => {
    box.replaceChildren(titel(), hinweis("Einen Moment …"));
    let text = meldung;
    try {
      const r = await tun();
      if (r === false) return;
      text = r || meldung;
    } catch (e) {
      text = grund(e);
    }
    zeigen(text);
  };
  const titel = () => el("h3", "", "Online-Sicherung");

  const vorLaden = (g, ...mehr) => {
    const hier = weitVon(stand()), achtung = el("p", "hinweis achtung", "Achtung: Online bist du weniger weit als hier. Laden wirft dich zurück.");
    achtung.setAttribute("role", "alert");
    box.replaceChildren(
      titel(),
      hinweis(hierSatz()),
      hinweis("Online: " + satzStand(g.stand, g.info.gespeichert)),
      ...(weitVon(g.stand).some((n, i) => n < hier[i]) ? [achtung] : []),
      hinweis("Laden ersetzt den Stand auf diesem Gerät. Vorher entsteht hier eine Sicherung („Sicherung holen“)."),
      halteKnopf("Online-Stand laden", () => {
        const ok = dienst.annehmen(g);
        if (ok && g.code === kontoCode) konto.gemerkt(g.code);
        zeigen(ok ? "Online-Stand geladen." : "Nichts geändert: Auf dem Gerät war kein Platz für die Sicherung.");
      }),
      ...mehr,
      knopf("Abbrechen", "still", () => zeigen()),
      ...g.versionen.filter((v) => v.nr !== g.info.nr).map((v) => knopf("Anderen Stand ansehen: " + satz(v), "still klein", () => holen(g.code, v.nr))),
    );
    return false;
  };
  const holen = (code, nr) => machen(async () => vorLaden(await dienst.holen(code, nr)));

  let kontoCode = "";
  const verbunden = () => !!konto?.aktiv && !!konto.daten().code && konto.daten().code === dienst.daten().code;
  async function verbinden(ersetzen) {
    if (!dienst.daten().code) await dienst.einschalten();
    else await dienst.sichern();
    if (!(await konto.verbinden(dienst.daten().code, ersetzen))) throw new Error("Im Konto liegt schon ein anderer Spielstand. Bitte melde dich nochmal an.");
    return "Verbunden. Auf einem neuen Gerät meldest du dich einfach mit deiner E-Mail an.";
  }
  let tor = null, torPlatz = null, dran = false;
  const torNoetig = () => pflicht && !!konto?.aktiv && !zu() && !konto.angemeldet();
  function torPruefen() {
    if (torNoetig() === !!tor || dran || (!tor && warten())) return;
    if (tor) {
      const t = tor;
      tor = null;
      torPlatz.replaceWith(box);
      return t.remove();
    }
    tor = Object.assign(document.createElement("dialog"), { id: "anmelde-tor" });
    tor.setAttribute("aria-label", "Anmelden");
    box.replaceWith((torPlatz = document.createComment("")));
    tor.append(box);
    tor.addEventListener("cancel", (e) => e.preventDefault());
    tor.addEventListener("close", () => tor?.showModal());
    document.body.append(tor);
    tor.showModal();
    mailSeite();
  }
  if (pflicht && konto?.aktiv) torPruefen(), setInterval(torPruefen, 500);

  async function anmelden(ziffern) {
    dran = true;
    kontoCode = await konto.pruefen(ziffern);
    if (kontoCode === null) return "";
    if (!kontoCode || kontoCode === dienst.daten().code) return verbinden(false);
    let g;
    try {
      g = await dienst.holen(kontoCode);
    } catch (e) {
      if (e.art !== "unbekannt") throw e;
      return verbinden(true);
    }
    const alt = el("p", "hinweis");
    alt.append("Oder du verbindest diese E-Mail mit dem Stand auf diesem Gerät. Der andere bleibt dann online, aber nur noch mit seinem Code. Schreib ihn vorher auf: ", el("b", "", codeZeigen(kontoCode)));
    return vorLaden(g, alt, halteKnopf("Code ist notiert: dieses Gerät verbinden", () => machen(() => verbinden(true))));
  }
  function mailSeite(meldung = "") {
    const k = konto.daten(), m = hinweis(meldung);
    m.setAttribute("role", "status");
    const schritt = (feld, tun) => async (b) => {
      b.disabled = true;
      m.textContent = "Einen Moment …";
      try {
        const r = await tun(feld.value);
        if (r !== false) zeigen(r || "");
      } catch (e) {
        dran = false;
        m.textContent = grund(e);
        if (e.art === "mail" || e.art === "ziffern") wackeln(feld);
      }
      b.disabled = false;
    };
    const feld = Object.assign(el("input", "feld"), k.wartet ? { type: "text", inputMode: "numeric", autocomplete: "one-time-code", maxLength: 12, placeholder: "Ziffern aus der E-Mail" } : { type: "email", autocomplete: "email", maxLength: 254, placeholder: "Deine E-Mail-Adresse", value: k.mail || "" });
    feld.setAttribute("aria-label", feld.placeholder);
    const schicken = (mail) => konto.senden(mail).then(() => (mailSeite(), false));
    const an = el("p", "hinweis"), adresse = el("b", "", k.wartet);
    adresse.setAttribute("translate", "no");
    an.append("Wir haben dir Ziffern geschickt an: ", adresse);
    box.replaceChildren(
      el("h3", "", "Anmelden mit E-Mail"),
      ...(pflicht
        ? [hinweis("Zum Spielen brauchst du eine Anmeldung. Das geht einmal je Gerät, danach spielst du auch ohne Internet."), hinweis("Dein bisheriger Spielstand bleibt und wird mit deiner E-Mail verbunden.")]
        : [hinweis("Damit holst du deinen Spielstand auf jedes Gerät, ohne den langen Code. Das ist freiwillig, dein Code gilt weiter."), ...(dienst.daten().code ? [] : [hinweis("Dabei schaltest du auch die Online-Sicherung ein.")])]),
      ...(k.wartet
        ? [
            an,
            hinweis("Nichts da? Schau auch im Spam-Ordner nach."),
            feld,
            knopf("Anmelden", "", schritt(feld, anmelden)),
            knopf("Neue Ziffern schicken", "still", schritt(feld, () => schicken(k.wartet))),
            knopf("Andere Adresse", "still", () => (konto.andere(), mailSeite())),
          ]
        : [feld, knopf("Ziffern schicken", "", schritt(feld, schicken))]),
      m,
      ...(tor ? [] : [knopf("Zurück", "still", () => (konto.andere(), zeigen()))]),
      ...(k.refresh ? [kontoWeg()] : []),
      hinweis(pflicht ? PFLICHT_DATENSCHUTZ : MAIL_DATENSCHUTZ),
      ...(pflicht || dienst.daten().code ? [] : [hinweis(DATENSCHUTZ)]),
    );
  }
  const kontoWeg = () => halteKnopf(pflicht ? "E-Mail-Anmeldung löschen, dann neu anmelden" : "E-Mail-Anmeldung löschen", () => machen(() => konto.loeschen(), "Deine E-Mail-Adresse ist gelöscht. Dein Spielstand und dein Code gelten weiter."));
  const mailKnopf = (text) => (konto?.aktiv ? [knopf(text, "still", () => mailSeite())] : []);

  function einrichten(meldung) {
    const ja = Object.assign(el("input"), { type: "checkbox" });
    const schalter = el("label", "schalter");
    schalter.append(ja, " Ja, ich will meinen Spielstand online sichern.");
    const code = Object.assign(el("input", "feld"), { type: "text", maxLength: 40, placeholder: "Code vom anderen Gerät", autocomplete: "off", spellcheck: false });
    code.setAttribute("aria-label", "Code vom anderen Gerät");
    const m = hinweis(meldung || "");
    m.setAttribute("role", "status");
    box.replaceChildren(
      titel(),
      hinweis("Damit holst du dein Spiel auf ein anderes Gerät oder nach einem Verlust zurück. Für die Rangliste ist sie Pflicht, sonst ist sie freiwillig."),
      hinweis(DATENSCHUTZ),
      schalter,
      knopf("Einschalten", "", () => {
        if (!ja.checked) return (m.textContent = "Ohne dein Ja wird nichts gesendet.");
        machen(async () => {
          await dienst.einschalten();
        });
      }),
      code,
      knopf("Mit Code laden", "still", () => (codeLesen(code.value) ? holen(code.value) : (wackeln(code), (m.textContent = "Der Code stimmt nicht. Bitte prüfe die 20 Zeichen.")))),
      ...mailKnopf("Mit E-Mail anmelden"),
      m,
    );
  }

  function frage(d, meldung) {
    const neuer = Number(d.frage.version) > VERSION;
    box.replaceChildren(
      titel(),
      hinweis("Online liegt ein anderer Spielstand. Welchen willst du behalten? Bis dahin wird nichts online gesichert."),
      hinweis(hierSatz()),
      hinweis("Online: " + satz(d.frage)),
      ...(neuer
        ? [hinweis("Der Online-Stand ist von einer neueren Version. Bitte lade das Spiel neu.")]
        : [knopf("Online-Stand ansehen und laden", "", () => holen()), knopf("Dieses Gerät behalten", "still", () => machen(async () => ((await dienst.sichern(true)) === "ok" ? "Online gesichert. Der andere Stand bleibt online als ältere Fassung." : "")))]),
      hinweis(meldung || ""),
      ende(),
    );
  }

  const ende = () => {
    const reihe = el("div", "knopf-paar");
    reihe.append(
      hinweis("Ohne Online-Sicherung sehen andere deinen Ranglisten-Eintrag nicht."),
      halteKnopf("Code ist notiert: auf diesem Gerät ausschalten", () => (dienst.ausschalten(), zeigen("Ausgeschaltet. Dein Online-Stand bleibt mit dem Code abrufbar."))),
      halteKnopf("Online-Stand löschen", () => machen(() => allesOnlineLoeschen(dienst, konto), "Dein Online-Stand ist gelöscht. Auf dem Gerät ist alles noch da.")),
    );
    return reihe;
  };

  function zeigen(meldung = "") {
    dran = false;
    const vorher = !!tor;
    torPruefen();
    if (tor) return mailSeite(meldung);
    if (vorher && meldung) melden(meldung);
    const d = dienst.daten();
    if (zu()) return box.replaceChildren(titel(), hinweis("Mit Test-Spielständen gibt es keine Online-Sicherung."));
    if (konto?.aktiv && konto.daten().wartet && !meldung) return mailSeite();
    if (!d.code) return einrichten(meldung);
    if (d.frage) return frage(d, meldung);
    const code = el("p", "feld", "•••• •••• •••• •••• ••••");
    const m = hinweis(meldung);
    m.setAttribute("role", "status");
    const mit = el("p", "hinweis"), adresse = el("b", "", verbunden() ? konto.daten().mail : "");
    adresse.setAttribute("translate", "no");
    mit.append("Verbunden mit: ", adresse);
    box.replaceChildren(
      titel(),
      ...(verbunden() ? [mit] : []),
      hinweis(d.info ? "Zuletzt online: " + satz(d.info) : "Noch nicht online gesichert. Das Spiel versucht es weiter."),
      hinweis("Dein Code. Halte ihn geheim: Wer ihn hat, kann deinen Spielstand laden und löschen. Ohne Code gibt es kein Zurückholen, auch nicht durch uns. Schreib ihn auf."),
      code,
      knopf("Code kopieren", "", async (b) => {
        if ((await kopieren(b, codeZeigen(d.code), "Bitte schreib den Code ab")) === false) code.textContent = codeZeigen(d.code);
      }),
      knopf("Code anzeigen", "still", () => (code.textContent = codeZeigen(d.code))),
      knopf("Jetzt online sichern", "still", async (b) => {
        let erg;
        await speichernZeigen(b, async () => {
          erg = await dienst.sichern().catch(grund);
          return erg === "ok" || (erg === "frage" ? "Online liegt ein anderer Spielstand" : erg);
        }, "Online gesichert");
        if (b.isConnected && (erg === "ok" || erg === "frage")) zeigen();
      }),
      knopf("Online-Stände ansehen", "still", () => holen()),
      ...(verbunden() ? [kontoWeg()] : mailKnopf("Mit E-Mail verbinden")),
      m,
      ende(),
    );
  }

  let zuletzt = 0, gemeldet = false;
  async function vonSelbst() {
    const d = dienst.daten();
    if (!d.code || Date.now() - zuletzt < 60000) return;
    zuletzt = Date.now();
    try {
      if ((await dienst.sichern()) === "frage" && !gemeldet) {
        gemeldet = true;
        melden("Online liegt ein anderer Spielstand. Bitte im Menü entscheiden.");
      }
    } catch (e) {
      if (e.art === "weg") melden(e.message);
    }
  }
  return { zeigen, vonSelbst };
}
