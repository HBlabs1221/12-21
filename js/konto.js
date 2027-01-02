import { ZUGANG, frist } from "./rangliste.js?v=251";

export const MAIL_FREI = true;
export const MAIL_PFLICHT = true;
export const PFLICHT_DATENSCHUTZ = "Datenschutz: Zum Spielen brauchst du eine Anmeldung mit E-Mail. Wenn du Ziffern anforderst, senden wir deine E-Mail-Adresse an unseren Speicher bei Supabase (EU). Die E-Mail verschicken wir über unser Postfach bei Google (Gmail); dabei verarbeitet Google deine Adresse, auch in den USA. Mit der Anmeldung sichern wir deinen Spielstand online und merken uns zu deiner Adresse den Code dafür, damit du ihn auf jedem Gerät laden kannst. Gesendet werden dabei dein Spielstand samt Zufalls-Kennung der Rangliste, eine zufällige Geräte-Kennung und der Code. Dein Profil-Name bleibt auf dem Gerät. Technisch wird auch deine IP-Adresse verarbeitet; gegen Missbrauch zählen wir Anfragen kurz unter einem Hash davon. Wir nutzen die Adresse nur für die Anmeldung, nicht für Werbung. Wer in dein E-Mail-Postfach kommt, kann auch deinen Spielstand laden. Wir behalten die letzten 5 Stände. Wird 12 Monate lang nichts gesichert, löschen wir sie (ganz neue, nur einmal gesicherte Stände mit Level unter 5 schon nach 30 Tagen) und danach spätestens nach 30 Tagen auch die Adresse. Du kannst alles in den Einstellungen unter „Spielstand“ jederzeit löschen; zum Weiterspielen meldest du dich dann neu an. Fragen zum Datenschutz: HB Labs, 1221game.hblabs@gmail.com";
export const MAIL_DATENSCHUTZ = "Datenschutz: Erst wenn du Ziffern anforderst, senden wir deine E-Mail-Adresse an unseren Speicher bei Supabase (EU). Die E-Mail verschicken wir über unser Postfach bei Google (Gmail); dabei verarbeitet Google deine Adresse, auch in den USA. Zu deiner Adresse speichern wir den Code deiner Online-Sicherung, damit du sie auf einem neuen Gerät laden kannst. Wir nutzen die Adresse nur für die Anmeldung, nicht für Werbung. Technisch wird dabei auch deine IP-Adresse verarbeitet. Wer in dein E-Mail-Postfach kommt, kann auch deinen Spielstand laden. Du kannst die Anmeldung hier jederzeit löschen. Gibt es deine Online-Sicherung nicht mehr, löschen wir sie spätestens nach 30 Tagen. Fragen zum Datenschutz: HB Labs, 1221game.hblabs@gmail.com";

const MERKER = "the-game-konto";
const FEHLER = {
  mail: "Diese E-Mail-Adresse geht nicht. Bitte prüfe sie.",
  ziffern: "Die Ziffern stimmen nicht oder sind abgelaufen. Hol dir neue.",
  warten: "Gerade geht keine E-Mail raus. Bitte warte ein paar Minuten und versuch es nochmal.",
  versand: "Die E-Mail ließ sich gerade nicht schicken. Bitte später nochmal.",
  sitzung: "Diese Anmeldung ist abgelaufen. Melde dich nochmal mit der E-Mail an, dann kannst du sie löschen.",
  unbekannt: "Dein Spielstand ist noch nicht online gesichert. Bitte nochmal versuchen.",
  bremse: "Gerade zu viele Anfragen. Bitte später nochmal.",
};
const fehler = (art) => Object.assign(new Error(FEHLER[art] || "Das ging nicht."), { art });
export const mailSauber = (roh) => {
  const m = String(roh || "").trim().toLowerCase();
  return m.length <= 254 && /^[^\s@<>"',;:()]+@[^\s@<>"',;:()]+\.[^\s@<>"',;:().]{2,}$/.test(m) ? m : "";
};

export function kontoDienst({ zugang = ZUGANG, frei = MAIL_FREI, platz = globalThis.localStorage, holen = (...a) => fetch(...a), zu }) {
  const aktiv = !!(frei && zugang.url && zugang.key);
  const lesen = () => {
    try {
      return JSON.parse(platz.getItem(MERKER)) || {};
    } catch {
      return {};
    }
  };
  const merken = (d) => platz.setItem(MERKER, JSON.stringify(d));
  let zugriff = "";

  async function anfrage(pfad, body, wenn) {
    const antwort = await holen(zugang.url + pfad, {
      method: "POST",
      headers: { apikey: zugang.key, "Content-Type": "application/json", ...(zugriff && { Authorization: "Bearer " + zugriff }) },
      body: JSON.stringify(body),
      signal: frist(15000),
    });
    const text = await antwort.text();
    if (antwort.status === 429) throw fehler("warten");
    if (antwort.status >= 400 && antwort.status < 500 && wenn) throw fehler(wenn);
    if (!antwort.ok) throw pfad.endsWith("/otp") ? fehler("versand") : new Error("konto " + antwort.status);
    return text ? JSON.parse(text) : {};
  }
  const rpc = async (name, body = {}) => {
    const r = await anfrage("/rest/v1/rpc/" + name, body);
    if (r.fehler && r.fehler !== "anderer") throw fehler(r.fehler);
    return r;
  };

  return {
    aktiv,
    daten: () => (({ wartet, seit, ...d }) => (wartet && Date.now() - seit < 3600000 ? { ...d, wartet } : d))(lesen()),
    angemeldet: () => (({ mail, code }) => !!(mail && code))(lesen()),
    async senden(roh) {
      const mail = mailSauber(roh);
      if (!mail) throw fehler("mail");
      if (!aktiv || zu()) return false;
      zugriff = "";
      await anfrage("/auth/v1/otp", { email: mail, create_user: true, data: { spiel: "12-21" } }, "mail");
      merken({ ...lesen(), wartet: mail, seit: Date.now() });
      return true;
    },
    andere() {
      const { wartet, seit, ...d } = lesen();
      d.mail ? merken(d) : platz.removeItem(MERKER);
    },
    async pruefen(ziffern) {
      const { wartet, code, mail } = lesen(), z = String(ziffern || "").replace(/\D/g, "");
      if (!aktiv || zu() || !wartet) return null;
      if (z.length < 6 || z.length > 10) throw fehler("ziffern");
      zugriff = "";
      const s = await anfrage("/auth/v1/verify", { type: "email", email: wartet, token: z }, "ziffern");
      zugriff = s.access_token;
      merken({ mail: wartet, refresh: s.refresh_token, ...(mail === wartet && code && { code }) });
      return (await rpc("konto_lesen")).code || "";
    },
    async verbinden(code, ersetzen = false) {
      if ((await rpc("konto_setzen", { p_code: code, p_ersetzen: ersetzen })).fehler) return false;
      merken({ ...lesen(), code });
      return true;
    },
    gemerkt: (code) => merken({ ...lesen(), code }),
    async loeschen() {
      const d = lesen();
      if (!d.refresh) return platz.removeItem(MERKER);
      zugriff = "";
      let s;
      try {
        s = await anfrage("/auth/v1/token?grant_type=refresh_token", { refresh_token: d.refresh }, "sitzung");
      } catch (e) {
        if (e.art === "sitzung") platz.removeItem(MERKER);
        throw e;
      }
      zugriff = s.access_token;
      merken({ ...lesen(), refresh: s.refresh_token });
      await rpc("konto_loeschen");
      zugriff = "";
      platz.removeItem(MERKER);
    },
  };
}

export async function allesOnlineLoeschen(dienst, konto) {
  if (konto?.daten().refresh) await konto.loeschen().catch((e) => { if (e.art !== "sitzung") throw e; });
  return dienst.loeschen();
}
