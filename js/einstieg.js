export const neuerEinstieg = () => ({ fertig: [], basis: {} });
export function einstiegPruefen(roh) {
  const r = roh && typeof roh === "object" ? roh : {}, basis = {};
  for (const [k, v] of Object.entries(r.basis && typeof r.basis === "object" ? r.basis : {})) if (Number.isFinite(v)) basis[k] = v;
  return { fertig: Array.isArray(r.fertig) ? [...new Set(r.fertig.filter((x) => typeof x === "string"))] : [], basis };
}
export function abhaken(schritte, e) {
  const neu = schritte.filter((s) => !e.fertig.includes(s.id) && s.stand && s.stand() > (e.basis[s.id] || 0));
  e.fertig.push(...neu.map((s) => s.id));
  return neu.length > 0;
}
export function dran(schritte, e, aktuell) {
  const geht = schritte.filter((s) => !e.fertig.includes(s.id) && s.bereit());
  return geht.find((s) => s.id === aktuell) || geht[0] || null;
}
export const vonVorn = (schritte) => ({ fertig: [], basis: Object.fromEntries(schritte.filter((s) => s.stand).map((s) => [s.id, s.stand()])) });
export const kastenOrt = (r, hoehe, kasten, feld, rand = 12) => {
  if (feld && feld.top - rand - kasten >= rand) return feld.top - rand - kasten;
  if (feld && feld.bottom + rand + kasten <= hoehe - rand) return feld.bottom + rand;
  const oben = r.top - rand - kasten, unten = hoehe - kasten - rand;
  return Math.min(unten, r.top + r.height / 2 > hoehe / 2 && oben >= rand ? oben : r.bottom + rand);
};

let licht = null, zuletzt = null;
const versteckt = () => {
  if (licht) licht.hidden = true;
  zuletzt = null;
};
const feldVon = (ziel) => {
  for (let e = ziel; e; e = e.parentElement) if (e.assignedSlot) return e.assignedSlot.closest("#auswahl");
  return ziel.closest("#info .karte") || ziel.closest("#auswahl");
};
const unterBuehne = (ziel) => {
  const b = ziel.closest("#leiste") && document.querySelector("#mech-fenster:not([hidden]) .effekt-wirt")?.shadowRoot?.querySelector("#buehne")?.getBoundingClientRect();
  return b && b.height ? { top: b.bottom, bottom: innerHeight } : null;
};
const zuSehen = (ziel, r) => {
  const t = ziel.getRootNode().elementFromPoint?.(r.left + r.width / 2, r.top + r.height / 2);
  return !!t && (t === ziel || ziel.contains(t));
};
export function zeigen(kasten, ziel) {
  const r = ziel ? ziel.getBoundingClientRect() : null;
  if (!r || !r.width || !r.height) {
    kasten.hidden = true;
    return versteckt();
  }
  if (!licht) {
    licht = document.createElement("div");
    licht.id = "einstieg-licht";
    licht.setAttribute("aria-hidden", "true");
    kasten.before(licht);
  }
  if (zuletzt !== ziel) {
    zuletzt = ziel;
    if (r.top < 0 || r.bottom > innerHeight || ziel.closest(".karte") || (ziel.getRootNode() !== document && !zuSehen(ziel, r))) ziel.scrollIntoView({ block: "nearest" });
    return zeigen(kasten, ziel);
  }
  licht.hidden = kasten.hidden = false;
  Object.assign(licht.style, { left: r.left - 4 + "px", top: r.top - 4 + "px", width: r.width + 8 + "px", height: r.height + 8 + "px" });
  const oben = !document.querySelector(".fenster:not([hidden])");
  kasten.classList.toggle("kampfbild", oben);
  kasten.style.top = oben ? "" : kastenOrt(r, innerHeight, kasten.offsetHeight, feldVon(ziel)?.getBoundingClientRect() ?? unterBuehne(ziel)) + "px";
}
