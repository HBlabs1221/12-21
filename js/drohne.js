export const DROHNEN = 12;
export const drohnePruefen = (roh, ziel) => {
  const stufe = (x, min, max) => Math.min(max, Math.max(min, Math.floor(Number(x)) || min)), z = ziel || [];
  return { stufe: stufe(roh && roh.stufe, 1, 144), alt: [0, 1, 2].map((i) => stufe((Array.isArray(roh && roh.alt) ? roh.alt : [z[3], z[8], z[9]])[i], 0, 12)) };
};

export function drohnenSystem(api) {
  const s = () => api.stand(), d = () => api.daten(), alt = (i) => (s().alt || [])[i] || 0;
  const preis = (stufe) => (stufe >= 120 ? 20 : 1) * d().preisMal * api.kosten((stufe % 12) + 1, Math.floor(stufe / 12) + 1);
  const plan = (menge) => Array.from({ length: menge }, (_, k) => s().stufe + k).filter((x) => x < 144 && Math.floor(x / 12) < api.plaene());
  return {
    nr: () => Math.floor((s().stufe - 1) / 12),
    level: () => ((s().stufe - 1) % 12) + 1,
    fertig: () => s().stufe >= 144,
    plaene: () => api.plaene(),
    geld: (mehr = 0) => d().geldJeStufe * (s().stufe - 1 + mehr),
    beute: (mehr = 0) => Math.max(d().beuteJeStufe * (s().stufe - 1 + mehr), 0.01 * (alt(0) + alt(2))),
    bauplaene: (mehr = 0) => {
      const n = s().stufe - 1 + mehr;
      return Math.max(d().plaeneJeStufe * n, (1 + 0.0025 * n) * (1 + 0.005 * alt(1)) - 1);
    },
    kaufbar: (menge) => plan(menge).length,
    preisBei: (mehr) => preis(s().stufe + mehr),
    preis: (menge) => plan(menge).reduce((a, x) => a + preis(x), 0),
    bauen(menge) {
      if (api.belegt?.()) return 0;
      let n = 0;
      for (const x of plan(menge)) {
        if (!api.bezahlen(preis(x))) break;
        n++;
      }
      if (n) api.starten ? api.starten(0, n, s().stufe - 1) : (s().stufe += n);
      return n;
    },
  };
}
