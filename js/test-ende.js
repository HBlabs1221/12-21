import { geldUmstellen } from "./geld.js?v=250";
const STAND = "the-game-spielstand", SCHALTER = "the-game-testmodus", RAFFER = "the-game-echter-test";

export function testEnde(ablage, zeitalter) {
  if (!ablage) return;
  try {
    ablage.removeItem(RAFFER + "-protokoll");
    if (ablage.getItem(RAFFER)) {
      const echt = ablage.getItem(RAFFER + "-sicherung");
      if (echt) ablage.setItem(STAND, echt);
      else if (echt === "") ablage.removeItem(STAND);
    } else if (ablage.getItem(SCHALTER) === "an") testModusEnde(ablage, zeitalter);
    for (const s of [RAFFER, RAFFER + "-sicherung", SCHALTER, SCHALTER + "-sicherung"]) ablage.removeItem(s);
  } catch {
  }
}

function testModusEnde(ablage, zeitalter) {
  const text = ablage.getItem(SCHALTER + "-sicherung");
  if (!text) return;
  let neu;
  try {
    const alt = JSON.parse(text);
    neu = JSON.stringify(alt.spiel ? alt : teilZurueck(JSON.parse(ablage.getItem(STAND)), alt, zeitalter));
  } catch {
    ablage.setItem("the-game-spielstand-unlesbar-" + Date.now(), text);
    return;
  }
  ablage.setItem(STAND, neu);
}

function teilZurueck(stand, sicher, zeitalter) {
  for (const [name, s] of Object.entries(stand.seiten)) {
    const alt = s && sicher[name];
    if (!alt) continue;
    geldUmstellen(Object.assign(alt, { zeitalter: s.zeitalter, waehrungen: alt.w, ...alt.kauf }), zeitalter);
    s.waehrungen = { ...alt.w };
    s.faehigkeiten.punkte = alt.fp;
    if (alt.raketen) s.faehigkeiten.raketen = alt.raketen;
    s.btc.menge = alt.btc;
    s.dungeons.schluessel = alt.schluessel;
    s.traenke = alt.traenke;
    if (alt.kauf) Object.assign(s, alt.kauf);
  }
  const g = stand.gemeinsam;
  if (sicher.stufen) g.forschung.stufen = sicher.stufen;
  for (const k of ["teile", "drohne", "bunker", "mech", "taeglich", "bauplaene"]) if (sicher[k]) g[k] = sicher[k];
  if ("forschung" in sicher) g.forschung.punkte = sicher.forschung;
  else g.tech.punkte = sicher.tech;
  return stand;
}
