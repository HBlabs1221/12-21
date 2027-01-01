import { reiseExp, reisePunkte } from "./perma.js?v=224";

const ANZAHL = 12, MAX = 12;
const MARKEN = 11;

export const KNOTEN = [
  { name: "Angriff", prozent: 2, text: "Schaden", x: 202, y: 430, vor: [], wirkt: { schaden: 0.02 } },
  { name: "Leben", prozent: 2, text: "Leben", x: 118, y: 338, vor: [0], wirkt: { leben: 0.02 } },
  { name: "Feuerrate", prozent: 1, text: "Feuerrate", x: 287, y: 338, vor: [0], wirkt: { feuerrate: 0.01 } },
  { name: "Geld", prozent: 2, text: "Geld", x: 66, y: 241, vor: [1], wirkt: { beute: 0.02, produktion: 0.02 } },
  { name: "Beute", prozent: 1, text: "Baupläne aus Dungeons", x: 66, y: 144, vor: [3], wirkt: { beuteGlueck: 0.01 }, vorab: { bis: 3, text: "Chance auf Baupläne", wird: "Baupläne aus Dungeons" } },
  { name: "Dungeons", prozent: 1, text: "Chance auf 1 Bauplan mehr", x: 202, y: 144, vor: [6], wirkt: { setSelten: 0.01, leben: 0.005 }, dazu: "Leben", dazuJe: 0.5, neu: true,
    frueh: { baeume: 2, name: "Raketen-Lager", text: "Rakete mehr im Lager", stueck: true, dazu: null, wirkt: { setSelten: 0.01, lager: 1 } } },
  { name: "Krit", prozent: 1, text: "kritische Treffer", x: 202, y: 241, vor: [1, 2], wirkt: { kritFaktor: 0.01 } },
  { name: "Offline", prozent: 0.2, text: "Offline-Ertrag", x: 66, y: 48, vor: [4], wirkt: { offlineBeute: 0.002 } },
  { name: "Bunker", prozent: 0.7, text: "Bunker-Ertrag", x: 339, y: 144, vor: [10], wirkt: { bunkerErtrag: 0.007 } },
  { name: "Zeitreise", prozent: 1, text: "Zeitreise-Punkte", x: 202, y: 48, vor: [5], wirkt: { zeitreise: 0.01, bossSchaden: 0.005 }, dazu: "Boss-Schaden", dazuJe: 0.5, neu: true, vorab: { bis: 12, name: "Boss-Jäger", text: "Boss-Schaden", prozent: 0.5, bild: 13 } },
  { name: "Energie", prozent: 2, text: "weniger Stromkosten", x: 339, y: 241, vor: [2], wirkt: { stromSparen: 0.02, nachladen: 0.003 }, dazu: "Nachladezeit", dazuJe: -0.3, neu: true, vorab: { bis: 12, name: "Nachladen", text: "kürzere Nachladezeit", prozent: 0.3, bild: 12 } },
  { name: "Mining", prozent: 2, text: "Mining", x: 339, y: 48, vor: [10], wirkt: { rechenleistung: 0.02, schaden: 0.005 }, dazu: "Schaden", dazuJe: 0.5, neu: true, vorab: { bis: 12, name: "Feuerkraft", text: "Schaden", prozent: 0.5, bild: 0 } },
];

export function anzeige(k, za = ANZAHL, z) {
  const n = KNOTEN[k], v = n.vorab;
  if (n.frueh && (z === undefined ? za <= n.frueh.baeume : z < n.frueh.baeume)) return { ...n, ...n.frueh, bild: k };
  return v && za < v.bis ? { ...n, dazu: null, ...v, bild: v.bild ?? k, spaeter: v.bis, wird: v.wird || n.name } : { ...n, bild: k };
}

export const verdeckt = (k, za = ANZAHL) => !!KNOTEN[k].ohne || (KNOTEN[k].ab || 1) > za;
export const vorher = (k, za = ANZAHL) => KNOTEN[k].vor.flatMap((v) => (verdeckt(v, za) ? vorher(v, za) : [v]));

const ganz = (x, max = Number.MAX_SAFE_INTEGER) => Math.min(max, Math.max(0, Math.floor(Number(x)) || 0));

export const neueForschung = () => ({ punkte: 0, frei: 0, tag: 0, marke: 0, belohnt: 0, za: 1, stufen: Array.from({ length: ANZAHL }, () => Array(ANZAHL).fill(0)) });

export function forschungPruefen(roh) {
  const f = neueForschung();
  if (!roh || typeof roh !== "object") return f;
  f.punkte = ganz(roh.punkte);
  f.frei = ganz(roh.frei, ANZAHL);
  f.tag = ganz(roh.tag);
  f.marke = ganz(roh.marke, ANZAHL * MARKEN);
  f.belohnt = ganz(roh.belohnt, f.marke);
  f.za = Math.max(1, ganz(roh.za, ANZAHL));
  f.stufen = f.stufen.map((zeile, z) => zeile.map((_, k) => ganz(((roh.stufen || [])[z] || [])[k], MAX)));
  if (!("frei" in roh)) {
    const z = f.stufen.findIndex((zeile) => zeile.some((n, k) => n < MAX && k !== 8 && !KNOTEN[k].ab && !KNOTEN[k].neu));
    f.frei = z < 0 ? ANZAHL : z;
  }
  KNOTEN.forEach((k, i) => k.ohne && f.stufen.forEach((zeile) => ((f.punkte += zeile[i]), (zeile[i] = 0))));
  return f;
}

export const tagNummer = (ms) => Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000) / 86400000);

export function forschungSystem(api) {
  const f = () => api.stand();
  const stufe = (z, k) => f().stufen[z][k];
  const za = () => api.hoechstes?.() ?? ANZAHL;
  const gesperrt = (k) => (verdeckt(k, za()) ? KNOTEN[k].ohne || "Ab Zeitalter " + KNOTEN[k].ab : "");
  const vor = (k) => vorher(k, za());
  const baum = () => {
    const z = f().stufen.findIndex((zeile, i) => i >= (f().frei || 0) && zeile.some((n, k) => n < MAX && !gesperrt(k)));
    return (f().frei = Math.max(f().frei || 0, z < 0 ? ANZAHL : z));
  };
  const offen = (z) => z < f().za && z <= baum();
  const erreichbar = (z, k) => stufe(z, k) > 0 || !vor(k).length || vor(k).some((v) => stufe(z, v) > 0);
  const hatPlan = (z, k) => api.hatPlan(z, k) || ((!!KNOTEN[k].ab || !!KNOTEN[k].neu) && !gesperrt(k) && z < f().frei);
  const sichtbar = (z, k) => !gesperrt(k) && (erreichbar(z, k) || hatPlan(z, k) || vor(k).some((v) => hatPlan(z, v)));
  const preis = (z, k, n = 1) => api.kosten(z) * 2 ** stufe(z, k) * (2 ** n - 1);
  const kaufbar = (z, k, wunsch) => (offen(z) && !gesperrt(k) && hatPlan(z, k) && erreichbar(z, k) ? Math.min(wunsch, MAX - stufe(z, k), Math.floor(Math.log2(api.guthaben() / preis(z, k) + 1))) : 0);
  const moeglichIn = (z) => KNOTEN.filter((_, k) => kaufbar(z, k, 1) > 0).length;
  return {
    stufe,
    sichtbar,
    erreichbar,
    naechster: (z) => KNOTEN.reduce((bester, _, k) => (offen(z) && sichtbar(z, k) && hatPlan(z, k) && erreichbar(z, k) && stufe(z, k) < MAX && (bester < 0 || preis(z, k) < preis(z, bester)) ? k : bester), -1),
    hatPlan,
    kaufbar,
    baum,
    offen,
    knoten: (k, z) => anzeige(k, za(), z),
    gesperrt,
    vor,
    summeMax: () => MAX * KNOTEN.filter((_, k) => !gesperrt(k)).length,
    kosten: preis,
    moeglichIn,
    moeglich: () => f().stufen.reduce((s, _, z) => s + moeglichIn(z), 0),
    voll: (z, k) => stufe(z, k) >= MAX,
    summe: (z) => f().stufen[z].reduce((a, b, k) => a + (gesperrt(k) ? 0 : b), 0),
    wert(id) {
      let summe = 0;
      KNOTEN.forEach((k, i) => {
        f().stufen.forEach((zeile, z) => (summe += zeile[i] * ((k.frueh && z < k.frueh.baeume ? k.frueh : k).wirkt[id] || 0)));
      });
      return summe;
    },
    forschen(z, k, wunsch) {
      const n = kaufbar(z, k, wunsch);
      if (api.belegt?.() || !n || !api.bezahlen(preis(z, k, n))) return 0;
      api.starten ? api.starten([z, k], n, stufe(z, k)) : (f().stufen[z][k] += n);
      return n;
    },
    fortschritt(zeitalter, level, boss) {
      const bis = (zeitalter - 1) * MARKEN + (boss ? MARKEN : Math.min(MARKEN - 1, Math.floor(level / 10)));
      f().marke = Math.max(f().marke, bis);
    },
    reise: () => ({ punkte: reisePunkte(f().marke) - reisePunkte(f().belohnt), exp: reiseExp(f().marke) - reiseExp(f().belohnt), voll: f().marke === ANZAHL * MARKEN }),
    neueReise() {
      if (f().marke === ANZAHL * MARKEN) f().marke = 0;
      f().belohnt = f().marke;
    },
    schritt: (zeitalter) => void (f().za = Math.max(f().za, zeitalter)),
  };
}
