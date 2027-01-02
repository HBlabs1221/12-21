import { mechPruefen, muniBuchen } from "./bauteile.js?v=250";
import { raketeBuchen } from "./faehigkeiten.js?v=250";


export const bauzeit = (liste, stufe) => liste[stufe % liste.length];

export function bauSchritt(lauf, sekunden) {
  const fertig = [];
  for (const id of Object.keys(lauf)) if ((lauf[id] -= sekunden) <= 0) delete lauf[id], fertig.push(id);
  return fertig;
}

export const bauPruefen = (roh, ids, hoechstens = 7200) =>
  Object.fromEntries(Object.entries(roh && typeof roh === "object" ? roh : {}).filter(([id, s]) => ids.includes(id) && Number(s) > 0).map(([id, s]) => [id, Math.min(hoechstens, Number(s))]));

const AUSBAU_ARTEN = ["tech", "drohne", "ziel", "schild", "teil", "muni", "rakete", "werkstatt", "bunker", "wehr", "firma", "farm", "teile", "rig", "perma", "kiste"], MIT_NAME = ["farm", "teile"];
const KATEGORIE = { werkstatt: "rakete", wehr: "bunker", farm: "mining" };
export const kategorie = (art, i) => (art === "teile" ? (String(i).startsWith("zm-") ? "zeitmaschine" : "mining") : KATEGORIE[art] || art);
export const RIG_EXTRA = ["strom", "familie", "signal"];
export const ausbauDauer = (liste, von, n) => Array.from({ length: n }, (_, k) => bauzeit(liste, von + k)).reduce((a, b) => a + b, 0);
export function ausbauPruefen(roh) {
  const gut = {};
  for (const x of roh?.art ? [roh] : Object.values(roh && typeof roh === "object" ? roh : {})) {
    const a = einPruefen(x);
    if (a) gut[kategorie(a.art, a.i)] ||= a;
  }
  return gut;
}
function einPruefen(roh, hoechstens = 14655) {
  const zahlen = [].concat(roh?.i ?? 0), n = Number(roh?.n), rest = Number(roh?.rest);
  if (!AUSBAU_ARTEN.includes(roh?.art) || !(n >= 1 && n <= 12) || !(rest > 0)) return null;
  if (MIT_NAME.includes(roh.art) ? typeof roh.i !== "string" || !/^[a-z][\w-]{0,39}$/i.test(roh.i) : zahlen.length !== (["tech", "perma", "rakete", "muni"].includes(roh.art) ? 2 : 1) || !zahlen.every((x) => Number.isInteger(x) && x >= 0 && x < 100)) return null;
  return { art: roh.art, i: roh.i, n: Math.floor(n), rest: Math.min(hoechstens, rest), ganz: Math.min(hoechstens, Math.max(rest, Number(roh.ganz) || 0)) };
}
export function ausbauBuchen(g, { art, i, n }, s) {
  const bis12 = (l) => l && i in l && (l[i] = Math.min(12, l[i] + n));
  if (art === "teil") bis12(g.mech.lv), (g.mech = mechPruefen(g.mech));
  if (art === "muni" && Array.isArray(i)) muniBuchen(g.mech, i, n);
  if (art === "bunker") bis12(g.bunker);
  if (art === "wehr") bis12(g.wehr);
  const r = s?.faehigkeiten?.raketen;
  if (art === "rakete" && Array.isArray(i)) raketeBuchen(r, i, n);
  if (art === "werkstatt" && r) r.werkstatt = Math.min(12, (r.werkstatt || 0) + 1);
  if (art === "firma") s.haushalt.firma += 1;
  if (art === "farm") s.farm.teile[i] = (s.farm.teile[i] || 0) + 1;
  if (art === "teile" && g.teile?.stufe?.[i] >= 0) {
    if (g.teile.stufe[i] % 12 === 11) delete g.teile.plan?.[i];
    g.teile.stufe[i] = Math.min(143, g.teile.stufe[i] + 1);
  }
  if (art === "rig" && g.rigs) {
    if (i < 12) g.rigs.stufen[i] = Math.min(144, g.rigs.stufen[i] + 1);
    else if (RIG_EXTRA[i - 12]) g.rigs[RIG_EXTRA[i - 12]] = Math.min(12, g.rigs[RIG_EXTRA[i - 12]] + 1);
  }
  if (art === "perma" && g.perma?.baum?.[i[0]]?.[i[1]] >= 0) g.perma.baum[i[0]][i[1]] = Math.min(12, g.perma.baum[i[0]][i[1]] + 1);
  if (art === "kiste" && g.kisten) g.kisten.glueck = Math.min(144, g.kisten.glueck + 1);
  if (art === "schild") g.schild = Math.min(12, g.schild + n);
  if (art === "drohne" && i in g.drohne.lv) g.drohne.lv[i] = Math.min(12, g.drohne.lv[i] + n);
  if (art === "ziel" && i in g.ziel2.lv) g.ziel2.lv[i] = Math.min(12, g.ziel2.lv[i] + n);
  if (art === "tech" && g.forschung.stufen[i[0]]?.[i[1]] >= 0) g.forschung.stufen[i[0]][i[1]] = Math.min(12, g.forschung.stufen[i[0]][i[1]] + n);
}

export function restKurz(sekunden) {
  const s = Math.max(1, Math.ceil(sekunden)), zwei = (n) => String(n).padStart(2, "0");
  if (s < 60) return s + " s";
  return s < 3600 ? Math.floor(s / 60) + ":" + zwei(s % 60) : Math.floor(s / 3600) + ":" + zwei(Math.floor(s / 60) % 60) + ":" + zwei(s % 60);
}
