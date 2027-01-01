
export const reiseExp = (marke) => Math.round(10 * (marke / 11) ** 1.5);
export const reisePunkte = (marke) => Math.floor(marke / 11) + (marke >= 132 ? 14 : 0);

export const permaBaum = (roh) => Array.from({ length: 12 }, (_, r) => Array.from({ length: 12 }, (_, k) => Math.min(12, Math.max(0, Math.floor(Number(roh?.[r]?.[k])) || 0))));

export function permaSystem(api) {
  const d = () => api.daten();
  const p = () => api.permaStand();

  const stufe = (r, k) => p().baum[r][k];
  const voll = (r) => p().baum[r].every((n) => n >= d().max);
  const offen = (r) => Array.from({ length: r }, (_, i) => i).every(voll);

  const preis = (r) => (r + 1) ** 2;

  function wert(wirkung) {
    const k = d().knoten.findIndex((x) => x.wirkung === wirkung);
    if (k < 0) return 0;
    return (p().baum.reduce((s, zeile) => s + zeile[k], 0) * d().knoten[k].voll) / (d().reiter * d().max);
  }

  const levelBei = (exp) => {
    let l = 0;
    while (l < 100 && exp >= Math.round(50 * (l + 1) ** 1.6)) l++;
    return l;
  };
  const reiseLevel = () => levelBei(p().exp || 0);

  return {
    knoten: () => d().knoten,
    reiter: () => d().reiter,
    max: () => d().max,
    stufe,
    voll,
    offen,
    preis,
    wert,
    punkte: () => p().punkte,
    neustarts: () => p().neustarts || 0,
    mitPunkten: () => (p().neustarts || 0) - (p().leer || 0),
    durchlaeufe: () => p().durchlaeufe || 0,
    reiseLevel,
    levelNach: (exp) => levelBei((p().exp || 0) + exp),
    ertrag: () => 1 + 0.12 * reiseLevel(),
    gutschreiben(n, reise) {
      p().punkte += n;
      p().exp = (p().exp || 0) + reise.exp;
      if (reise.voll) p().durchlaeufe = (p().durchlaeufe || 0) + 1;
      p().neustarts = (p().neustarts || 0) + 1;
      if (!(n > 0)) p().leer = (p().leer || 0) + 1;
    },
    erstatten() {
      const alt = Object.values(p().stufen || {}).map((n) => Math.min(59, Math.max(0, Math.floor(Number(n)) || 0)));
      const zurueck = alt.reduce((s, n) => s + (n * (n + 1)) / 2, 0);
      if (!zurueck) return 0;
      p().alt = { punkte: p().punkte, stufen: p().stufen };
      p().stufen = {};
      p().punkte += zurueck;
      return zurueck;
    },
    kaufen(r, k) {
      if (!offen(r)) return "Erst alle Knoten im Reiter davor auf 12 bringen.";
      if (stufe(r, k) >= d().max) return "Schon auf Höchststufe.";
      if (p().punkte < preis(r)) return "Zu wenig Perma-Punkte. Die gibt es nur durch eine Zeitreise.";
      if (api.belegt?.("perma")) return "Erst warten, bis das laufende Upgrade fertig ist.";
      p().punkte -= preis(r);
      if (api.starten) api.starten("perma", [r, k], stufe(r, k));
      else p().baum[r][k]++;
      return null;
    },
  };
}
