
export const BAUTEILE = [
  ["Reaktor-Kern", "Schaden", 3], ["Zielcomputer", "Krit-Chance", 0.3], ["Stahl-Rahmen", "Leben", 4], ["Stoßdämpfer", "Rüstung", 0.3],
  ["Munitions-Lader", "Feuerrate", 0.3], ["Feuerleit-Chip", "Genauigkeit", 0.5], ["Antriebs-Motor", "Reparatur", 0.02], ["Getriebe", "Raketen-Takt", 0.5],
  ["Energie-Magazin", "Skill-Dauer", 0.4], ["Kühl-System", "Bauzeit", -0.3], ["Servomotor", "Krit-Schaden", 1], ["Deflektor-Feld", "Ablenkung", 0.25],
];
const p = (x) => String(Math.round(x * 1000) / 10).replace(".", ",") + "\u00a0%";
export const MUNITION = [
  { name: "Wucht", text: (w) => "Stößt Gegner " + p(w.stoss) + " zurück", werte: { stoss: 0.02 } },
  { name: "Präzision", text: (w) => "+" + p(w.krit) + " Krit-Chance", werte: { krit: 0.1 } },
  { name: "Brand", text: (w) => p(w.brand) + ": Gegner brennt", werte: { brand: 0.2 } },
  { name: "Durchschlag", text: (w) => "Trifft 2 Gegner, 2. mit " + p(w.anteil), werte: { weitere: 1, anteil: 1 } },
  { name: "Panzerbruch", text: (w) => "+" + p(w.riesen) + " auf Anführer, Boss", werte: { riesen: 0.5 } },
  { name: "Splitter", text: (w) => p(w.anteil) + " auf Gegner daneben", werte: { weitere: 1, anteil: 0.35 } },
  { name: "Kettenblitz", text: (w) => "Springt weiter mit " + p(w.anteil), werte: { weitere: 1, anteil: 0.5 } },
  { name: "Plasma", text: (w) => "+" + p(w.ziel) + " auf das Ziel", werte: { ziel: 0.25 } },
  { name: "Frost", text: (w) => "Gegner " + p(w.frost) + " langsamer", werte: { frost: 0.5 } },
  { name: "Bohrer", text: (w) => "Trifft 4 Gegner, weitere " + p(w.anteil), werte: { weitere: 3, anteil: 1 } },
  { name: "Doppelschlag", text: (w) => p(w.doppelt) + ": doppelt", werte: { doppelt: 0.25 } },
  { name: "Hinrichtung", text: (w) => "Tötet unter " + p(w.hinrichten) + " Leben", werte: { hinrichten: 0.2 } },
];
const MUNI_WIRKUNG = 0.05, MUNI_SCHADEN = 0.005;

const MUNI_ALT = 0.3;
export function muniMischen(liste) {
  const r = { nachbar: [0, 0, 0] };
  for (const [w, f] of liste)
    for (const k in w) {
      if (k === "weitere") for (let j = 0; j < w.weitere; j++) r.nachbar[j] = Math.min(1, r.nachbar[j] + w.anteil * f);
      else if (k !== "anteil") r[k] = (r[k] || 0) + w[k] * f;
    }
  return r;
}

const GRUND = 700, WUCHS = 1.6;
const WUCHS_DROHNE = 1.395;

export const MUNI_UPDATES = [["Geschossspitze", "kritSchaden"], ["Mantel", "block"], ["Kern", "bossjaeger"], ["Hülse", "sammler"], ["Zünder", "krit"], ["Drall", "ausweichen"], ["Kaliber", "schutzschild"], ["Leuchtspur", "raub"], ["Treibpulver", "tempo"], ["Zündhütchen", "perma-zeitalter-tempo"], ["Ladedruck", "perma-startstaerke"], ["Präzisionsguss", "beute"]];
const summe = (u, von, bis) => u.lv.slice(von, bis).reduce((a, v) => a + (u.evo - 1) * 12 + v, 0);
const wirkungLevel = (u) => 1 + (11 * summe(u, 0, 8)) / 1152, schadenLevel = (u) => 1 + (11 * summe(u, 8, 12)) / 576;
const spiegel = (u) => Math.floor(1 + (11 * summe(u, 0, 12)) / 1728);
const muniEvo = (u) => (u.evo < 12 && u.lv.every((v) => v >= 12) && (u.evo++, u.lv.fill(0)), u);
const muniAusLevel = (L) => {
  const s = Math.ceil((144 * (L - 1)) / 11), evo = Math.min(12, Math.floor(s / 12) + 1);
  return { evo, lv: Array(12).fill(s - (evo - 1) * 12) };
};
export function muniBuchen(mech, [i, k], n) {
  const u = mech?.muniUp?.[i];
  if (!u || !(k >= 0 && k < 12)) return;
  u.lv[k] = Math.min(12, u.lv[k] + n);
  muniEvo(u);
  mech.muni[i] = spiegel(u);
}

export const neuerMech = () => ({ evo: 1, lv: Array(12).fill(1), muni: Array(12).fill(1), muniUp: Array.from({ length: 12 }, () => muniAusLevel(1)), muniAlt: 1 });
export function mechPruefen(roh) {
  const m = roh && typeof roh === "object" ? roh : {};
  const ganz = (x) => Math.min(12, Math.max(1, Math.floor(Number(x)) || 1));
  const zwoelf = (l) => Array.from({ length: 12 }, (_, i) => ganz(Array.isArray(l) ? l[i] : 1));
  const alt = zwoelf(m.muni), zahl = (x, max) => Math.min(max, Math.max(0, Math.floor(Number(x)) || 0));
  const muniUp = alt.map((L, i) => {
    const u = m.muniUp?.[i];
    return Array.isArray(u?.lv) ? muniEvo({ evo: Math.max(1, zahl(u.evo, 12)), lv: Array.from({ length: 12 }, (_, k) => zahl(u.lv[k], 12)) }) : muniAusLevel(L);
  });
  const mech = { evo: ganz(m.evo), lv: zwoelf(m.lv), muni: muniUp.map(spiegel), muniUp, muniAlt: ganz("muniAlt" in m ? m.muniAlt : m.evo) };
  return mech.evo < 12 && mech.lv.every((l) => l >= 12) ? { ...mech, evo: mech.evo + 1, lv: Array(12).fill(1) } : mech;
}

export function bauteilSystem(api) {
  const m = () => api.stand();
  const nummer = (i, evo = m().evo) => (evo - 1) * 12 + i;
  const hatPlan = (i, evo) => api.plaene() > nummer(i, evo);
  const wert = (i, l = m().lv[i]) => (m().evo === 1 && !hatPlan(i) ? 0 : BAUTEILE[i][2] * ((m().evo - 1) * 11 + l));
  const basisKosten = (l, evo = m().evo, wuchs = WUCHS_DROHNE) => (evo === 11 ? 2 : 1) * GRUND * Math.pow(wuchs, (((evo - 1) * 12 + l - 1) * 10) / 12) * (1 - Math.min(0.6, api.rabatt()));
  const kosten = (l, evo = m().evo) => (evo === 12 ? 30 : 1) * basisKosten(l, evo, WUCHS);
  const plan = (teil, menge) => {
    const s = [];
    m().lv.forEach((l, i) => {
      if ((teil !== null && teil !== i) || !hatPlan(i)) return;
      for (let k = l; k < Math.min(12, l + menge); k++) s.push([i, k]);
    });
    return s.sort((a, b) => a[1] - b[1]);
  };
  const evoPruefen = () => {
    if (m().evo >= 12 || m().lv.some((l) => l < 12)) return 0;
    m().lv.fill(1);
    return (m().evo += 1);
  };
  const muniOffen = () => Math.min(m().evo, Math.max(m().muniAlt || 1, api.muniPlaene()));
  const muniWerte = (i, l) => Object.fromEntries(Object.entries(MUNITION[i].werte).map(([k, v]) => [k, k === "weitere" ? v : v * (1 + MUNI_WIRKUNG * (l - 1))]));
  const up = (i) => m().muniUp[i];
  const munition = (i = muniOffen() - 1, l = wirkungLevel(up(i))) => ({ name: MUNITION[i].name, werte: muniWerte(i, l), text: MUNITION[i].text(muniWerte(i, l)) });
  const naechstes = (i) => up(i).lv.indexOf(Math.min(...up(i).lv));
  const fertigMuni = (i) => up(i).evo >= 12 && up(i).lv.every((v) => v >= 12);
  const mit = (i, k) => ({ evo: up(i).evo, lv: up(i).lv.map((v, j) => (j === k ? Math.min(12, v + 1) : v)) });
  const muniKosten = (i, k, mehr = 0) => {
    const T = Array.from({ length: 11 }, (_, l) => kosten(l + 1, i + 1)).reduce((a, b) => a + b, 0), r = 1.6 ** (10 / 12);
    return Math.max(1, Math.round((((T * r ** (up(i).evo - 1) * (r - 1)) / (r ** 12 - 1) / 144) * (up(i).lv[k] + mehr + 1)) / 6.5));
  };
  return {
    evo: () => m().evo,
    fertig: () => m().evo >= 12 && m().lv.every((l) => l >= 12),
    nummer,
    hatPlan,
    level: (i) => m().lv[i],
    summe: () => m().lv.reduce((a, b) => a + b, 0),
    wert,
    anteil: (i) => wert(i) / 100,
    evoFaktor: () => 1 + 0.15 * (m().evo - 1),
    munition,
    muniOffen,
    muniWirkung: () => muniMischen(Array.from({ length: muniOffen() }, (_, i) => [muniWerte(i, wirkungLevel(up(i))), i === muniOffen() - 1 ? 1 : MUNI_ALT])),
    muniLevel: (i) => m().muni[i],
    muniStand: (i) => ({ evo: up(i).evo, lv: [...up(i).lv], fertig: fertigMuni(i) }),
    muniText: (i, k) => munition(i, wirkungLevel(mit(i, k))).text,
    muniProzent: (i, k) => 100 * MUNI_SCHADEN * (schadenLevel(k === undefined ? up(i) : mit(i, k)) - 1),
    muniPreis: (i, k = naechstes(i)) => (i < muniOffen() && up(i).lv[k] < 12 ? muniKosten(i, k) : 0),
    muniSchaden: () => MUNI_SCHADEN * m().muniUp.reduce((s, u) => s + schadenLevel(u) - 1, 0),
    muniBauen(i, k, menge = 1) {
      if (api.belegt?.("muni") || i >= muniOffen()) return 0;
      let gebaut = 0;
      for (let n = api.starten ? 1 : menge; n > 0; n--) {
        const ziel = k ?? naechstes(i);
        if (up(i).lv[ziel] >= 12 || !api.bezahlen(muniKosten(i, ziel))) break;
        api.starten ? api.starten("muni", [i, ziel], up(i).lv[ziel]) : muniBuchen(m(), [i, ziel], 1);
        gebaut++;
      }
      return gebaut;
    },
    kosten,
    basisKosten,
    plan,
    preis: (p) => p.reduce((s, x) => s + kosten(x[1]), 0),
    baubar: () => m().lv.filter((l, i) => l < 12 && hatPlan(i) && api.guthaben() >= kosten(l)).length,
    bauen(teil, menge) {
      if (api.belegt?.("teil")) return { gebaut: 0, evo: 0 };
      let gebaut = 0;
      for (const [i, l] of api.starten ? plan(teil, 1).slice(0, 1) : plan(teil, menge)) {
        if (!api.bezahlen(kosten(l))) break;
        api.starten ? api.starten("teil", i, l - 1) : (m().lv[i] = l + 1);
        gebaut++;
      }
      return { gebaut, evo: gebaut ? evoPruefen() : 0 };
    },
  };
}
