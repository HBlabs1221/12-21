import { halten } from "./bedienung.js?v=250";
import { fahneBild } from "./fahne.js?v=250";
export const ZUGANG = { url: "https://ghjbatbqycnvhstvsgpe.supabase.co", key: "sb_publishable__iIExxDEKDpCzA9gIMLDyQ_pvSc8CXs", frei: true };

const MERKER = "the-game-rangliste";
const dehnen = (woerter) => woerter.split(",").map((w) => [...w].map((c) => c + "+").join("")).join("|");
export const LANG = dehnen("pimmel,sackratte,sacksau,sackgesicht,arschloch,arschgeige,arschgesicht,arschkrampe,schlampe,hurensohn,scheiss,schwuchtel,missgeburt,motherfucker,asshole,dickhead,cocksucker,siegheil,hitler,faggot,bastard,bollocks,moderator,hblabs,ritzenlurch,arschritze,schwanzlutscher,drecksau,drecksack,hackfresse,pissnelke,pissgesicht,nuttensohn,hurenbock,bückbert,bueckbert,bückstück,bueckstueck,bücksau,buecksau,bückluder,bueckluder,bückdich,bueckdich,riemenralf,riemenrudi,riemenreiter,riemenlutscher,lattenlutscher,rosettenralf,rosettenrudi,rosettenreiter,rosettenritter,rosettenlecker,arschpirat,popopirat,sackkrauler,eierkrauler,eierlutscher,samenschleuder,samenräuber,samenraeuber,lustlurch");
const RIEMEN = "(^|[^fpt])r+i+e+m+e+n+(?!s+c+h+n+e+i+d+e+r+)", BUECK = "^b+(ü+|u+e+)c+k+(?!e+b+u+r+g+)";
export const KURZ = [dehnen("fuck,shit,fotz,wichs,wixx,wixer,nigg,porn,penis,vagina,fick,muschi,titte,nutte,kacke,pisse,möse,bitch,whore,slut,cunt,dildo,pussy,wanker,retard,spast,kanake,admin"), "(^|[^c])h+u+r+e+", "(^|[^g])n+a+z+i+($|[^fmr])", RIEMEN, BUECK].join("|");
export const EXAKT = dehnen("arsch,sex,anal,anus,cock,rape,rapist,fag,kys,twat,mongo,ritze,pisser,spacko,nutten");
export const frist = (ms) => AbortSignal.timeout?.(ms);
export const POWER_MAX = 1e18;

export const nameSauber = (roh) => String(roh || "").replace(/\s+/g, " ").trim();
export function nameGesperrt(roh) {
  const lang = new RegExp(LANG), kurz = new RegExp(KURZ), exakt = new RegExp("^(" + EXAKT + ")$");
  return ["oieastbg", "oleastbg"].some((leet) => {
    const text = String(roh || "").toLowerCase().replace(/ß/g, "ss").replace(/[01345789]/g, (z) => leet["01345789".indexOf(z)]);
    const ganz = text.replace(/[^a-zäöü]/g, "");
    if (lang.test(ganz) || new RegExp("^(" + KURZ + "|" + EXAKT + ")$").test(ganz)) return true;
    const woerter = [];
    let einzeln = "";
    for (const w of [...text.split(/[^a-zäöü]+/), ".."]) {
      if (w.length === 1) einzeln += w;
      else woerter.push(einzeln, w), (einzeln = "");
    }
    return woerter.some((w) => lang.test(w) || kurz.test(w) || exakt.test(w));
  });
}
export function nameFehler(roh) {
  const n = nameSauber(roh);
  if (n.length < 3 || n.length > 16) return "Der Name braucht 3 bis 16 Zeichen.";
  if (!/^[A-Za-z0-9ÄÖÜäöüß _.-]+$/.test(n)) return "Nur Buchstaben, Zahlen, Leerzeichen, Punkt, _ und -.";
  if (nameGesperrt(n)) return "Dieser Name geht nicht.";
  return "";
}
export const eigenerAvatar = (a) => Number.isInteger(a) && a >= 101 && a <= 244;
export const avatarZahl = (a) => (eigenerAvatar(Math.floor(Number(a))) ? Math.floor(Number(a)) : Math.min(12, Math.max(1, Math.floor(Number(a)) || 1)));
export const avatarBild = (n) => (eigenerAvatar(avatarZahl(n)) ? "bilder/avatare/" + String(avatarZahl(n) - 100).padStart(3, "0") : "bilder/album/mech-" + avatarZahl(n)) + ".webp";

export const VERLOREN = "Ein älterer Eintrag von dir steht vielleicht noch in der Rangliste und lässt sich von hier nicht mehr löschen. Schreib uns dafür deinen Spielnamen über „Feedback“ im Menü.";
export const NAME_WEG = "Dieser Name geht nicht. Nimm einen anderen.";
const verloren = () => Object.assign(new Error(VERLOREN), { art: "verloren" });

export const FAHNE_ONLINE = true;
export const FAHNE_DATENSCHUTZ = "Auch deine Fahne (Länderflagge oder eigene) wird gesendet, und alle Mitspieler sehen sie. Nimm nur dann die Flagge deines Landes, wenn alle dein Land wissen dürfen. Du kannst die Fahne in der Rangliste jederzeit ausblenden; dann löschen wir sie aus deinem Eintrag.";

export function ranglisteDienst({ fahneOnline = FAHNE_ONLINE, zugang = ZUGANG, platz = globalThis.localStorage, holen = (...a) => fetch(...a), spieler }) {
  const aktiv = !!(zugang.url && zugang.key) && zugang.frei !== false;
  const lesen = () => {
    try {
      return JSON.parse(platz.getItem(MERKER)) || {};
    } catch {
      return {};
    }
  };
  const merken = (d) => platz.setItem(MERKER, JSON.stringify(d));

  async function anfrage(pfad, { token, body, kopf } = {}) {
    const antwort = await holen(zugang.url + pfad, {
      method: "POST",
      headers: { apikey: zugang.key, "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}), ...kopf },
      body: JSON.stringify(body || {}),
      signal: frist(8000),
    });
    const text = await antwort.text();
    let daten = null;
    try {
      daten = JSON.parse(text);
    } catch {}
    if (antwort.status === 400 && daten?.code === "23514" && /Name gesperrt/.test(daten.message)) throw Object.assign(new Error(NAME_WEG), { art: "name" });
    if (!antwort.ok) throw Object.assign(new Error("Rangliste " + antwort.status), { status: antwort.status, daten });
    return daten;
  }

  let laeuft = null;
  const anmelden = (neuErlaubt = true) =>
    (laeuft ||= (async () => {
      const d = lesen();
      if (d.access && Date.now() < d.bis) return d;
      let s = null;
      if (d.refresh) {
        try {
          s = await anfrage("/auth/v1/token?grant_type=refresh_token", { body: { refresh_token: d.refresh } });
        } catch (e) {
          const code = e.daten && (e.daten.error_code || e.daten.code);
          if (!["refresh_token_not_found", "refresh_token_already_used", "session_not_found"].includes(code)) throw e;
          const n = lesen();
          if (n.refresh && n.refresh !== d.refresh && Date.now() < n.bis) return n;
        }
      }
      if (!s && !neuErlaubt) throw verloren();
      const alt = d.alt || (!s && !!d.id);
      s ||= await anfrage("/auth/v1/signup", { body: { data: {} } });
      const neu = { ...lesen(), ...(alt && { alt }), access: s.access_token, refresh: s.refresh_token, id: s.user.id, bis: Date.now() + (s.expires_in - 60) * 1000 };
      merken(neu);
      return neu;
    })().finally(() => (laeuft = null)));

  async function senden() {
    const d = lesen(), s = spieler();
    if (!aktiv || !d.ja || s.probe || !(s.power >= 0) || !Number.isFinite(s.power)) return false;
    const a = await anmelden();
    await anfrage("/rest/v1/rangliste?on_conflict=id", {
      token: a.access,
      kopf: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: { id: a.id, name: d.name, power: Math.min(POWER_MAX, s.power), avatar: avatarZahl(s.avatar || d.avatar), ...(d.titelJa !== undefined && { titel: (d.titelJa && s.titel) || null }), ...(s.spiel && { spiel: s.spiel }), ...(fahneOnline && d.fahneJa !== undefined && { fahne: (d.fahneJa && s.fahne) || null }) },
    });
    return true;
  }

  return {
    aktiv,
    fahneOnline,
    daten: lesen,
    senden,
    async beitreten(name, avatar) {
      const fehler = nameFehler(name);
      if (fehler) throw new Error(fehler);
      if (!aktiv || spieler().probe) return false;
      merken({ ...lesen(), ja: true, name: nameSauber(name), avatar: avatarZahl(avatar), ...(!lesen().ja && { titelJa: true, ...(fahneOnline && { fahneJa: true }) }) });
      return senden();
    },
    titelZeigen: (an) => (merken({ ...lesen(), titelJa: !!an }), senden()),
    fahneZeigen: (an) => (merken({ ...lesen(), fahneJa: !!an }), senden()),
    async liste() {
      if (!aktiv || !lesen().ja) return null;
      const a = await anmelden();
      return anfrage("/rest/v1/rpc/rangliste", { token: a.access });
    },
    async rufen(name, daten) {
      if (!aktiv || !lesen().ja || spieler().probe) return null;
      const a = await anmelden();
      return anfrage("/rest/v1/rpc/" + name, { token: a.access, body: daten });
    },
    offen: async (name, daten) => (aktiv ? anfrage("/rest/v1/rpc/" + name, { body: daten }) : null),
    async loeschen() {
      if (!aktiv) return;
      const d = lesen();
      let alt = !!d.alt;
      if (d.ja) {
        if (laeuft) await laeuft.catch(() => {});
        try {
          const a = await anmelden(false);
          await anfrage("/rest/v1/rpc/rangliste_loeschen", { token: a.access });
        } catch (e) {
          if (e.art !== "verloren") throw e;
          alt = !!lesen().id || alt;
        }
      }
      if (!alt) return platz.removeItem(MERKER);
      merken({ alt });
      throw verloren();
    },
  };
}

export function ranglisteSeite({ box, dienst, el, zahl, spieler, evo, name, avatar, titel = () => "", profil, online, fahne = () => "" }) {
  const namensFeld = (text, unten) => {
    const b = el("b", "rang-name", text);
    if (unten) b.append(el("small", "rang-titel", unten));
    return b;
  };
  const bild = (n) => Object.assign(el("img", "rang-bild"), { src: avatarBild(n), alt: "" });
  const mitFahne = (feld, code) => {
    const src = fahneBild(code);
    if (src) feld.prepend(Object.assign(el("img", "rang-fahne"), { src, alt: "" }));
    return feld;
  };
  const knopf = (text, klasse, tun) => {
    const k = Object.assign(el("button", "knopf " + klasse, text), { type: "button" });
    k.addEventListener("click", tun);
    return k;
  };
  const hinweis = (t) => el("p", "hinweis", t);
  const sichern = async () => {
    const d = online && online();
    if (!d) return;
    const r = await (d.daten().code ? d.sichern() : d.einschalten());
    if (r !== "ok") throw Object.assign(new Error(r === "frage" ? "Online liegt ein anderer Spielstand. Öffne Einstellungen → Spielstand." : "Die Online-Sicherung ging nicht. Bitte später nochmal."), { art: "sicherung" });
  };
  const PFLICHT = "Zur Rangliste gehört die Online-Sicherung: Dein Spielstand wird laufend online gesichert. Deinen Code findest du unter Einstellungen → Spielstand, schreib ihn auf.";

  function formular() {
    const fehler = nameFehler(name());
    if (fehler) return box.replaceChildren(hinweis(nameGesperrt(name()) ? fehler : profil ? "Gib dir zuerst im Profil einen Namen." : "Gib dir oben einen Namen und tippe auf „Speichern“. Dann kannst du hier mitmachen."), ...(profil ? [knopf("Profil öffnen", "", profil)] : []));
    const zeile = el("div", "rang-ich");
    zeile.append(bild(avatar() || evo()), mitFahne(namensFeld(nameSauber(name()), titel()), fahne()));
    const ja = Object.assign(el("input"), { type: "checkbox" });
    const schalter = el("label", "schalter");
    schalter.append(ja, " Ja, ich will in die Rangliste, mit Online-Sicherung.");
    const meldung = hinweis(dienst.daten().alt ? VERLOREN : "");
    box.replaceChildren(
      zeile,
      hinweis(PFLICHT),
      hinweis("Datenschutz: Erst wenn du mitmachst, werden Spielername, Titel, Power, Avatar-Nummer und zwei zufällige Kennungen an unseren Speicher bei Supabase (EU) gesendet. Eine Kennung steckt in deinem Spielstand, damit du nach einem Gerätewechsel nicht doppelt in der Liste stehst. Dabei wird technisch auch deine IP-Adresse verarbeitet; gegen Missbrauch zählen wir neue Einträge kurz unter einem Hash davon. Name, Titel, Power und Avatar sehen alle Mitspieler. Gegen Schummeln wird die Power auf Glaubwürdigkeit geprüft (dafür werden dein höchster Wert und die Zeit deiner letzten Meldung gespeichert); unglaubwürdige Einträge werden für andere ausgeblendet. Nimm nicht deinen echten Namen. Für die Online-Sicherung werden außerdem dein Spielstand ohne Profil-Namen, eine Geräte-Kennung und ein Hash deines Codes gesendet. Über die Kennung im Spielstand prüft der Server, dass es zu deinem Eintrag eine Sicherung gibt. Wird 12 Monate lang nichts gesichert, löschen wir sie (ganz neue, nur einmal gesicherte Stände mit Level unter 5 schon nach 30 Tagen). Du kannst deinen Eintrag hier und deinen Online-Stand unter Einstellungen jederzeit löschen. Fragen zum Datenschutz: HB Labs, 1221game.hblabs@gmail.com"),
      ...(dienst.fahneOnline ? [hinweis(FAHNE_DATENSCHUTZ)] : []),
      schalter,
      knopf("Mitmachen", "", async () => {
        if (!ja.checked) return (meldung.textContent = "Ohne dein Ja wird nichts gesendet.");
        meldung.textContent = "Sende …";
        try {
          if (!spieler().probe) await sichern();
          await dienst.beitreten(name(), avatar() || evo());
          zeigen();
        } catch (e) {
          meldung.textContent = e.art ? e.message : e.status === 429 ? "Gerade zu viele neue Einträge. Bitte später nochmal." : "Keine Verbindung. Bitte später nochmal.";
        }
      }),
      meldung,
    );
  }

  async function zeigen() {
    const loeschen = (text = "Meinen Eintrag löschen") => {
      const k = Object.assign(el("button", "knopf rot", text), { type: "button" });
      halten(k, async () => {
        try {
          await dienst.loeschen();
          zeigen();
        } catch (e) {
          if (e.art === "verloren") return box.replaceChildren(hinweis(e.message), knopf("Weiter", "still", zeigen));
          k.replaceWith(loeschen("Keine Verbindung. Nochmal löschen"));
        }
      });
      return k;
    };
    if (spieler().probe) return box.replaceChildren(hinweis("Test-Spielstände zählen nicht in der Rangliste."), ...(dienst.daten().ja ? [loeschen()] : []));
    if (!dienst.daten().ja) return formular();
    box.replaceChildren(hinweis("Lade …"));
    try {
      await dienst.senden();
      const r = await dienst.liste();
      if (!r) return formular();
      const liste = el("ol", "rang-liste");
      r.top.forEach((z, i) => {
        const zeile = el("li", z.ich ? "ich" : "");
        zeile.append(bild(z.avatar), mitFahne(el("span", "rang-platz", i + 1 + "."), z.ich ? fahne() : z.fahne), namensFeld(!z.ich && nameGesperrt(z.name) ? "Spieler" : String(z.name), z.ich ? titel() : titel(z.titel || null)), el("b", "", "⚔ " + zahl(Number(z.power) || 0)));
        liste.append(zeile);
      });
      const sichtbar = (text, ja, zeigen) => {
        const an = Object.assign(el("input"), { type: "checkbox", checked: !!ja }), s = el("label", "schalter");
        s.append(an, text);
        an.addEventListener("change", () => zeigen(an.checked).catch(() => {}));
        return s;
      };
      const fehlt = [];
      if (r.gesichert === false) {
        const bis = r.frist && Date.parse(r.frist) > Date.now() ? new Date(r.frist).toLocaleDateString("de-DE") : "";
        const m = hinweis("");
        fehlt.push(
          hinweis(bis ? "Dein Eintrag ist für andere nur noch bis " + bis + " sichtbar." : "Andere sehen deinen Eintrag gerade nicht."),
          hinweis(PFLICHT),
          knopf("Online-Sicherung einschalten", "", async () => {
            m.textContent = "Sende …";
            try {
              await sichern();
              await dienst.senden();
              zeigen();
            } catch (e) {
              m.textContent = e.art ? e.message : "Keine Verbindung. Bitte später nochmal.";
            }
          }),
          m,
        );
      }
      if (r.umbenennen || nameGesperrt(dienst.daten().name))
        fehlt.unshift(hinweis("Dein Name geht nicht mehr. Bitte gib dir einen neuen. Bis dahin sehen andere „Spieler“."), ...(profil ? [knopf("Namen ändern", "", profil)] : []));
      box.replaceChildren(
        ...fehlt,
        hinweis("Spieler in der Rangliste: " + r.anzahl + (r.platz ? " · Dein Platz: " + r.platz : "")),
        liste,
        sichtbar(" Alle Mitspieler dürfen meinen Titel sehen", dienst.daten().titelJa, dienst.titelZeigen),
        ...(dienst.fahneOnline ? [sichtbar(" Alle Mitspieler dürfen meine Fahne sehen", dienst.daten().fahneJa, dienst.fahneZeigen), hinweis(FAHNE_DATENSCHUTZ)] : []),
        ...(profil ? [knopf("Name oder Avatar ändern", "still", profil)] : []),
        loeschen(),
      );
    } catch (e) {
      if (e.art === "name") return box.replaceChildren(hinweis(e.message), ...(profil ? [knopf("Namen ändern", "", profil)] : []), loeschen());
      box.replaceChildren(hinweis("Keine Verbindung zur Rangliste."), knopf("Nochmal", "still", zeigen), loeschen());
    }
  }
  return zeigen;
}
