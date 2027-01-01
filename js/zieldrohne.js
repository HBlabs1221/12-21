const z2 = (x) => String(Math.round(x * 100) / 100).replace(".", ",");
export const ZIEL_UPDATES = [
  ["Zielwahl", (n) => (n >= 8 ? "Anführer und Boss zuerst" : n >= 4 ? "stärkster Gegner zuerst" : "nächster Gegner") + ", +" + z2(0.5 * n) + " % Schaden aufs Ziel"],
  ["Markierung", (n) => "+" + z2(n) + " % Schaden aufs Ziel"],
  ["Mehrfach-Ziel", (n) => (n >= 12 ? "+2 Ziele" : n >= 6 ? "+1 Ziel" : "weitere Ziele ab Stufe 6") + ", +" + z2(0.3 * n) + " % Feuerrate"],
  ["Schwachstelle", (n) => "+" + z2(n) + " % Schaden aufs Ziel unter 30 % Leben", "schwachstelle"],
  ["Zieltempo", (n) => "−" + z2(4 * n) + " % Umschalt-Zeit"],
  ["Krit-Markierung", (n) => "+" + z2(0.3 * n) + " % Krit aufs Ziel"],
  ["Panzerbrecher-Scan", (n) => "+" + z2(2 * n) + " % auf Anführer und Boss"],
  ["Raketen-Lenkung", (n) => "+" + z2(n) + " % Raketen-Schaden"],
  ["Störsignal", (n) => "alle Gegner schießen " + z2(0.5 * n) + " % langsamer", "stoersignal"],
  ["Schild-Hilfe", (n) => "Schutzschild lädt in " + z2(2 * n) + " % weniger Zeit", "schild-hilfe"],
  ["Boss-Analyse", (n) => "+" + z2(n) + " % Boss-Schaden"],
  ["Laser-Schaden", (n) => "Laser: " + z2(n) + " % Mech-Schaden je Sekunde"],
];
export const SCHILD_HILFE = 9;
export const zielPruefen = (roh) => ZIEL_UPDATES.map((_, i) => Math.min(12, Math.max(0, Math.floor(Number(Array.isArray(roh) && roh[i])) || 0)));
const voraus = (alt, evo, lv) => Math.min(12, Math.max(lv, 12 * alt - 12 * (evo - 1)));
export const ziel2Pruefen = (roh, stufen, schild) => {
  const zahlen = (a, max) => Array.from({ length: 12 }, (_, i) => Math.min(max, Math.max(0, Math.floor(Number(a?.[i])) || 0)));
  if (Array.isArray(roh?.lv)) return { evo: Math.min(12, Math.max(1, Math.floor(Number(roh.evo)) || 1)), lv: zahlen(roh.lv, 12), alt: zahlen(roh.alt, 12) };
  const alt = zielPruefen(stufen), evo = Math.min(12, Math.min(...alt.filter((_, i) => i !== SCHILD_HILFE || schild > 0)) + 1);
  return { evo, lv: alt.map((a) => voraus(a, evo, 0)), alt };
};
const gross = (g) => !!(g.boss || g.zwischen || g.typ === "elite");
export const zielFolge = (gegner, wahl) =>
  [...gegner].sort((a, b) => (wahl >= 8 && gross(b) - gross(a)) || (wahl >= 4 && b.maxLeben - a.maxLeben) || a.x - b.x);

export function zielSystem(api) {
  const gesperrt = (i) => i === SCHILD_HILFE && !api.schildStufe?.();
  const s = () => {
    const x = api.stand();
    while (x.evo < 12 && x.lv.every((v, i) => v >= 12 || gesperrt(i))) x.evo++, (x.lv = x.alt.map((a) => voraus(a, x.evo, 0)));
    return x;
  };
  const w = (i, mehr = 0) => Math.max(s().alt[i], ((s().evo - 1) * 12 + s().lv[i] + mehr) / 12);
  const preis = (i, mehr = 0) => (s().lv[i] + mehr < 12 ? Math.max(1, Math.round(((api.kosten(s().evo) / 12) * (s().lv[i] + mehr + 1)) / 6.5)) : 0);
  const aktiv = () => [...Array(12).keys()].some((i) => w(i) > 0);
  return {
    stufe: (i) => s().lv[i],
    evo: () => s().evo,
    wert: w,
    sichtbar: (i) => i !== SCHILD_HILFE || !!api.schildDa?.(),
    gesperrt,
    preis,
    kaufen(i, menge = 1) {
      if (api.belegt?.() || gesperrt(i)) return false;
      let k = 0;
      while (k < menge && s().lv[i] + k < 12 && api.bezahlen(preis(i, k))) k++;
      if (!k) return false;
      api.starten ? api.starten(i, k, s().lv[i]) : (s().lv[i] += k);
      return true;
    },
    baubar: (guthaben) => ZIEL_UPDATES.some((_, i) => !gesperrt(i) && s().lv[i] < 12 && guthaben >= preis(i)),
    aktiv,
    ausbau: () => (aktiv() ? Math.max(s().evo, Math.floor(Math.max(...[...Array(12).keys()].map((i) => w(i))))) : 0),
    wahl: () => w(0),
    marke: () => 0.01 * w(1) + 0.005 * w(0),
    feuerrate: () => 0.003 * w(2),
    mehr: () => (w(2) >= 6) + (w(2) >= 12),
    schwach: (g) => (g.leben < 0.3 * g.maxLeben ? 0.01 * w(3) : 0),
    umschalten: () => 0.5 * (1 - 0.04 * w(4)),
    krit: () => 0.003 * w(5),
    gegenGross: (g) => (gross(g) ? 0.02 * w(6) : 0),
    rakete: () => 0.01 * w(7),
    stoeren: () => 0.005 * w(8),
    schild: () => 0.02 * w(SCHILD_HILFE),
    boss: () => 0.01 * w(10),
    laser: () => 0.01 * w(11),
  };
}
