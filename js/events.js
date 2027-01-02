import { avatarBild, nameGesperrt } from "./rangliste.js?v=251";
import { fahneBild } from "./fahne.js?v=251";

export const EVENTS_FREI = { boss: true, nachrichten: true, feedback: true, arena: true, preise: true };
export const BOSS_DATENSCHUTZ = "Datenschutz: Bist du in der Rangliste, senden wir nach jedem Boss-Kampf deinen Schaden. Mitspieler sehen ihn mit Name, Avatar, Titel und Fahne aus deinem Ranglisten-Eintrag. Montags merken wir uns deinen Platz für die Preise. Wir löschen diese Werte nach 5 Wochen oder sofort mit deinem Ranglisten-Eintrag.";

export function spielerListe(top, { el, zahl, titel }) {
  const liste = el("ol", "rang-liste");
  top.forEach((z, i) => {
    const zeile = el("li", z.ich ? "ich" : ""), platz = el("span", "rang-platz", i + 1 + "."), name = el("b", "rang-name", !z.ich && nameGesperrt(z.name) ? "Spieler" : String(z.name));
    const src = fahneBild(z.fahne), t = titel(z.titel || null);
    if (src) platz.prepend(Object.assign(el("img", "rang-fahne"), { src, alt: "" }));
    if (t) name.append(el("small", "rang-titel", t));
    zeile.append(Object.assign(el("img", "rang-bild"), { src: avatarBild(z.avatar), alt: "" }), platz, name, el("b", "", zahl(Number(z.wert) || 0)));
    liste.append(zeile);
  });
  return liste;
}

export function bossDienst({ frei = EVENTS_FREI.boss, rufen, warten = (ms) => new Promise((ok) => setTimeout(ok, ms)) }) {
  return {
    frei,
    stand: async (art) => (frei ? rufen("boss_stand", { p_art: art }) : null),
    async start(art) {
      if (!frei) return "nur_hier";
      const r = await rufen("boss_start", { p_art: art }).catch(() => null);
      return r?.versuche ? "ok" : r?.fehler === "keine_versuche" ? "keine_versuche" : "nur_hier";
    },
    async ende(art, schaden) {
      for (let i = 0; i < 4; i++) {
        if (i) await warten(3000 * i);
        const r = await rufen("boss_ende", { p_art: art, p_schaden: schaden }).catch(() => null);
        if (r) return r;
      }
      return { fehler: "netz" };
    },
  };
}

export const NACHRICHTEN_DATENSCHUTZ = "Datenschutz: Beim Laden der Nachrichten fragt das Spiel unseren Speicher bei Supabase (EU). Technisch wird dabei deine IP-Adresse verarbeitet, sonst senden wir nichts. Bist du in der Rangliste oder nutzt du die Online-Sicherung, lädt das Spiel sie von selbst, sonst nur, wenn du hier tippst.";
export const nachrichtText = (n, sprache) => String((sprache === "en" && n.text_en) || n.text).slice(0, 500);
export async function nachrichtenHolen(offen, frei = EVENTS_FREI.nachrichten) {
  if (!frei) return null;
  const r = await offen("nachrichten_lesen", {}).catch(() => null);
  return Array.isArray(r) ? r.filter((n) => Number.isSafeInteger(n?.id) && typeof n.text === "string") : null;
}

export const FEEDBACK_MAX = 1000;
export const FEEDBACK_DATENSCHUTZ = "Datenschutz: Erst wenn du auf „Abschicken“ tippst, senden wir deinen Text und die Spielwerte darunter an unseren Speicher bei Supabase (EU). Wir speichern nicht, von wem er kommt. Technisch wird dabei deine IP-Adresse verarbeitet; gegen Missbrauch zählen wir kurz unter einem Hash davon. Bitte schreib keine Namen, Adressen oder Telefonnummern hinein. Nach 90 Tagen löschen wir den Text. Fragen zum Datenschutz: HB Labs, 1221game.hblabs@gmail.com";
export async function feedbackSenden(offen, text, status) {
  const t = text.trim();
  if (t.length < 3) return { ok: false, satz: "Schreib bitte erst etwas hinein." };
  const r = await offen("feedback_senden", { p_text: t.slice(0, FEEDBACK_MAX), p_status: status }).catch(() => null);
  if (r?.ok) return { ok: true, satz: "Danke! Deine Nachricht ist angekommen." };
  return { ok: false, satz: r?.fehler === "bremse" ? "Gerade kommen zu viele Nachrichten an. Bitte später nochmal." : "Keine Verbindung. Dein Text bleibt hier stehen." };
}
