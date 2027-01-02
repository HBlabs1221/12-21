import { ARENA_DATENSCHUTZ } from "./duell.js?v=251";
import { BOSS_DATENSCHUTZ, FEEDBACK_DATENSCHUTZ, NACHRICHTEN_DATENSCHUTZ } from "./events.js?v=251";
import { PFLICHT_DATENSCHUTZ } from "./konto.js?v=251";
import { DATENSCHUTZ as MELDUNGEN_DATENSCHUTZ } from "./meldungen.js?v=251";
import { FAHNE_DATENSCHUTZ } from "./rangliste.js?v=251";
export const VERANTWORTLICH = { name: "Harry Banmann", anschrift: "Ströbling 22, 72574 Bad Urach" };

export const rechtBereit = (v = VERANTWORTLICH) => !!(v.name.trim() && v.anschrift.trim());

export function rechtText(v, online) {
  return [
    "Impressum",
    v.name,
    v.anschrift,
    "E-Mail: 1221game.hblabs@gmail.com",
    "Datenschutz",
    "Verantwortlich ist, wer oben im Impressum steht.",
    "12:21 läuft ohne Werbung und ohne Analyse-Werkzeuge. Schriften und Bilder liegen im Spiel selbst.",
    "Auf deinem Gerät: Dein Spielstand, dein Profil und deine Einstellungen liegen im Speicher deines Browsers.",
    "Beim Öffnen: Das Spiel liegt bei GitHub Pages (GitHub Inc., USA). Beim Laden sieht GitHub technisch deine IP-Adresse und kann sie zur Sicherheit speichern.",
    "Rangliste, nur wenn du mitmachst: Dann werden Spielername, Titel, Power, Avatar-Nummer und eine zufällige Kennung an unseren Speicher bei Supabase (Region: EU, Irland) gesendet. Dabei wird technisch auch deine IP-Adresse verarbeitet; gegen Missbrauch zählen wir neue Einträge kurz unter einem Hash davon. Name, Titel, Power und Avatar sehen alle Mitspieler. Deinen Titel kannst du in der Rangliste jederzeit ausblenden. Nimm nicht deinen echten Namen. Du kannst deinen Eintrag jederzeit löschen. Zusätzlich wird eine zufällige Kennung aus deinem Spielstand gesendet, damit du nach einem Gerätewechsel nicht doppelt stehst. Gegen Schummeln wird die Power auf Glaubwürdigkeit geprüft (dafür werden dein höchster Wert und die Zeit deiner letzten Meldung gespeichert); unglaubwürdige Einträge werden für andere ausgeblendet. Für die Rangliste ist die Online-Sicherung Pflicht: Nur Einträge mit Sicherung sehen andere.",
    FAHNE_DATENSCHUTZ,
    "Anmeldung mit E-Mail",
    PFLICHT_DATENSCHUTZ,
    online && "Online-Sicherung, sie gehört zur Anmeldung: Dabei werden dein Spielstand ohne Profil-Namen, eine zufällige Geräte-Kennung und ein Hash deines Codes an denselben Speicher gesendet. Dabei wird technisch auch deine IP-Adresse verarbeitet, gegen Missbrauch zählen wir Anfragen kurz unter einem Hash davon. Den Code selbst speichern wir zu deiner E-Mail-Adresse, damit du dich auf jedem Gerät anmelden kannst. Wir behalten höchstens die letzten 5 Stände. Du kannst deinen Online-Stand jederzeit selbst löschen. Wird 12 Monate lang nichts gesichert, löschen wir die Stände (ganz neue, nur einmal gesicherte mit Level unter 5 nach 30 Tagen). Im Spielstand steckt auch die Zufalls-Kennung der Rangliste.",
    "Boss-Bestenliste und Welt-Boss",
    BOSS_DATENSCHUTZ,
    "Arena",
    ARENA_DATENSCHUTZ,
    "Fertig-Meldungen",
    MELDUNGEN_DATENSCHUTZ,
    "Nachrichten vom Team",
    NACHRICHTEN_DATENSCHUTZ,
    "Feedback im Spiel",
    FEEDBACK_DATENSCHUTZ,
    "Alles löschen: Das setzt das Spiel auf deinem Gerät zurück und legt vorher dort eine Sicherung an. Ranglisten-Eintrag und Online-Stand löschst du mit, wenn du sie dabei ankreuzt. Lösche zuerst, erst danach die Website-Daten im Browser, sonst kannst du deinen Eintrag nicht mehr selbst löschen. Schreib uns dann deinen Spielnamen per E-Mail.",
    "Feedback: Schreibst du uns eine E-Mail, nutzen wir deine Adresse und deinen Text nur, um dir zu antworten und den Fehler zu beheben.",
    "Deine Rechte: Du kannst Auskunft, Berichtigung und Löschung verlangen, Einwilligungen jederzeit widerrufen und dich bei einer Datenschutz-Aufsicht beschweren.",
  ].filter(Boolean);
}
