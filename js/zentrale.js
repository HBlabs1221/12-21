import { andocken, KONTAKT } from "./zentrale-effekte.js?v=251";
import { armArbeitet, armAuftrag } from "./zentrale-arme.js?v=251";
import { schleifenFilm } from "./anim.js?v=251";
import { steht } from "./tipp.js?v=251";
import { pilot } from "./pilot.js?v=251";
export const PLAETZE = [
  { nr: 0, name: "Bauteile", ziel: [0.478, 0.834], satz: "Hier baue ich ihn aus. Fang mit einem Teil an, das leuchtet." },
  { nr: 1, name: "Munition", ziel: [0.5, 0.611], satz: "Neue Munition. Die alte wirkt schwächer weiter." },
  { nr: 8, name: "Raketen", ziel: [0.203, 0.462], satz: "Such dir aus, was in den Rucksack kommt." },
  { nr: 6, name: "Schild", ziel: [0.582, 0.442], satz: "Ohne Schild geht jeder Treffer direkt ans Leben." },
  { nr: 2, name: "Sammel-Drohne", ziel: null, satz: "Sie holt Geld und Baupläne vom Boden." },
  { nr: 5, name: "Ziel-Drohne", ziel: null, satz: "Sie zeigt dem Mech, wen er zuerst treffen soll." },
  { nr: 7, name: "Waffe und Werte", ziel: [0.723, 0.6] },
];
const NEBEN = { 3: "Aussehen", 4: "Alle Werte" };
const DROHNE = { 2: "#zd-beute", 5: "#zd-kampf" };
const DROHNEN_ORT = { 2: [0.071, 0.1, 0.169], 5: [0.835, 0.166, 0.225] };
const platz = (nr) => PLAETZE.find((p) => p.nr === nr);
const ruhig = () => window.EFFEKTE === "aus" || matchMedia("(prefers-reduced-motion: reduce)").matches;
export const titelVon = (nr) => platz(nr)?.name || NEBEN[nr];

const MONITORE = [[85, 61, 6, 10]];
const LEDS = [[69, 70], [77, 73], [63, 77, 1]];
const LAMPEN = [[16, 80], [86, 104], [198, 104], [268, 80]];
export const buehneHtml = '<b id="zname" class="h">Kommandozentrale</b>' + [0, 1, 2].map((i) => `<i class="zkegel n${i}" style="--i:${i}"></i>`).join("") + '<i class="zschiene l"></i><i class="zschiene r"></i><i class="zkabel a"></i><i class="zkabel b"></i>' + [0, 1, 2].map((i) => `<i class="zdampf n${i}" style="--i:${i}"></i>`).join("") + '<i id="pult">' + MONITORE.map(([x, y, w, h], i) => `<i class="zmon" style="--i:${i};left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`).join("") + LEDS.map(([x, y, w], i) => `<i class="zled${w ? " w" : ""}" style="--i:${i};left:${x}px;top:${y}px"></i>`).join("") + '<i class="ztaste"></i></i><i id="plattform">' + LAMPEN.map(([x, y], i) => `<i class="zlampe" style="--i:${i};left:${x}px;top:${y}px"></i>`).join("") + '</i><svg id="zlinien" aria-hidden="true"></svg><i id="zd-beute" class="zd" hidden></i><i id="zd-kampf" class="zd" hidden></i><i id="zschweiss" class="zschweiss" hidden></i><i id="zschweiss2" class="zschweiss" hidden></i><i id="zhalle" class="zhalle" hidden></i><i id="zhalle2" class="zhalle" hidden></i>' + ['l', 'r'].map((s) => `<i class="arm ${s}"><i class="sl"></i><i class="oa"><i class="ua"><i class="gr"><i class="teil"></i><i class="bo"></i><i class="bu"></i></i></i></i></i>`).join("") + '<button id="farbe" type="button" data-nr="3" aria-label="Aussehen"><i class="pb"></i><small></small></button>';
export const platzHtml = () => '<div id="plaetze">' + PLAETZE.map((p) => `<button class="platz" type="button" data-nr="${p.nr}"><i class="pb"></i><b>${p.name}</b><small></small></button>`).join("") + "</div>";

const merk = () => {
  try {
    return { satz: [], offen: null, ...JSON.parse(localStorage.getItem("the-game-zentrale")) };
  } catch {
    return { satz: [], offen: null };
  }
};
const merken = (m) => {
  try {
    localStorage.setItem("the-game-zentrale", JSON.stringify(m));
  } catch {}
};
export function vaterSatz(nr) {
  const m = merk(), text = platz(nr)?.satz;
  if (!text || m.satz.includes(nr)) return "";
  merken({ ...m, satz: [...m.satz, nr] });
  return text;
}
export function neuOffen(offen) {
  const m = merk(), neu = m.offen ? offen.filter((nr) => !m.offen.includes(nr)) : [];
  if (!m.offen || neu.length) merken({ ...m, offen });
  return neu;
}

function punkt(q, nr) {
  const m = q("#mechbild"), d = DROHNE[nr] && q(DROHNE[nr]);
  if (d) return [d.offsetLeft + d.offsetWidth / 2, d.offsetTop + d.offsetHeight / 2];
  const [x, y] = platz(nr)?.ziel || [0.5, 0.3];
  return [m.offsetLeft + x * m.offsetWidth, m.offsetTop + y * m.offsetHeight];
}

export function linienZeichnen(q) {
  const b = q("#buehne"), svg = q("#zlinien");
  if (!b.offsetWidth) return;
  const m = q("#mechbild");
  for (const [nr, [x, y, w]] of Object.entries(DROHNEN_ORT)) {
    const breit = w * m.offsetWidth, hoch = breit * 0.81;
    Object.assign(q(DROHNE[nr]).style, { width: breit + "px", height: hoch + "px", left: m.offsetLeft + x * m.offsetWidth - breit / 2 + "px", top: m.offsetTop + y * m.offsetHeight - hoch / 2 + "px" });
  }
  svg.setAttribute("viewBox", `0 0 ${b.offsetWidth} ${b.offsetHeight}`);
  const an = svg.querySelector("g.an")?.dataset.l;
  svg.innerHTML = PLAETZE.map((p, i) => {
    const k = q(`[data-nr="${p.nr}"]`), breit = i === 6, x = breit ? b.offsetWidth * 0.93 : k.offsetLeft + k.offsetWidth * (i < 3 ? 0.4 : 0.6), y = b.offsetHeight, [zx, zy] = punkt(q, p.nr);
    if (DROHNE[p.nr] && q(DROHNE[p.nr]).hidden) return "";
    return `<g data-l="${p.nr}"><path pathLength="1" d="M${x} ${y}V${y - 14}L${zx} ${zy}"/><path class="lauf" pathLength="1" d="M${x} ${y}V${y - 14}L${zx} ${zy}"/><circle cx="${zx}" cy="${zy}" r="3"/></g>`;
  }).join("");
  if (an) svg.querySelector(`[data-l="${an}"]`)?.classList.add("an");
}

let laufend = [];
export function ueberspringen() {
  const n = laufend.length;
  for (const a of laufend.splice(0)) a.finish();
  return n > 0;
}
function starten(e, bilder, o) {
  const a = e.animate(bilder, o);
  laufend.push(a);
  a.onfinish = () => {
    laufend = laufend.filter((x) => x !== a);
    if (e.classList.contains("weg")) e.remove();
  };
  return a;
}
const zahlPuls = (q) => {
  for (const id of ["#dps", "#kk2"]) starten(q(id), [{ scale: 1, filter: "brightness(1)" }, { scale: 1.22, filter: "brightness(1.8)", offset: 0.3 }, { scale: 1, filter: "brightness(1)" }], { duration: 520, delay: 460 });
};

export const KETTE = { 1: [0.984, 0.502, 0.837], 2: [0.990, 0.477, 0.836], 3: [0.990, 0.477, 0.838], 4: [0.990, 0.477, 0.837], 5: [0.990, 0.477, 0.837], 6: [0.990, 0.477, 0.837], 7: [0.990, 0.477, 0.837], 8: [0.990, 0.477, 0.836], 9: [0.990, 0.477, 0.836], 10: [0.990, 0.480, 0.830], 11: [0.990, 0.481, 0.828], 12: [0.990, 0.491, 0.848] };
export function aufstellen(q, evo) {
  const [u, x, w] = KETTE[evo] || KETTE[1], s = q("#buehne").style;
  s.setProperty("--ku", u), s.setProperty("--kx", x), s.setProperty("--kw", w);
  film(q, evo);
}

export function film(q, neu) {
  const b = q("#buehne");
  if (!b.dataset) return;
  if (neu) b.dataset.evo = neu;
  const teile = q("#ausruestung-bereich").classList.contains("teileplan");
  if (!teile && q("#ausruestung-bereich").classList.contains("offen")) return;
  const alt = b.querySelector("#zfilm"), evo = b.dataset.evo;
  const flach = b.offsetHeight && b.offsetHeight < (teile ? 0.6 : 0.8) * b.offsetWidth;
  const src = steht("werkstatt") || flach || !evo ? "" : "bilder/video/werkstatt-" + (pilot() === "mutter" ? "frau-" : "mann-") + String(evo).padStart(2, "0") + ".mp4";
  if ((alt?.getAttribute("src") || "") === src) return;
  alt?.remove();
  b.classList.remove("film");
  if (!src) return;
  const v = schleifenFilm(src, () => b.classList.remove("film"));
  v.id = "zfilm";
  v.addEventListener("playing", () => b.classList.add("film"));
  b.prepend(v);
}

const TIEF = 150;
const hub = (q, bilder, o) => ["#plattform", "#mechbild", "#zlinien"].map((id) => starten(q(id), bilder, o));
let zuletztAuf = 0;
export function auffahren(q) {
  const b = q("#buehne");
  if (Date.now() - zuletztAuf < 1500) return;
  b.classList.remove("auf");
  void b.offsetWidth;
  b.classList.add("auf");
  film(q);
  if (ruhig() || !b.getClientRects().length) return;
  zuletztAuf = Date.now();
  ueberspringen();
  hub(q, [{ transform: `translateY(${TIEF}px)` }, { transform: "translateY(-3px)", offset: 0.86 }, { transform: "none" }], { duration: 760, easing: "cubic-bezier(.2,.7,.3,1)" });
}
export function wechseln(q, tun) {
  const b = q("#buehne");
  if (ruhig() || !b.getClientRects().length) return tun();
  ueberspringen();
  let getan = false;
  const einmal = () => getan || ((getan = true), tun());
  const [a] = hub(q, [{ transform: "none" }, { transform: `translateY(${TIEF}px)`, offset: 0.4 }, { transform: `translateY(${TIEF}px)`, offset: 0.52 }, { transform: "translateY(-3px)", offset: 0.93 }, { transform: "none" }], { duration: 980, easing: "ease-in-out" });
  const fertig = a.onfinish;
  a.onfinish = () => (fertig(), einmal());
  setTimeout(einmal, 450);
  starten(q("#mechbild"), [{ filter: "brightness(1)" }, { filter: "brightness(1.7)", offset: 0.3 }, { filter: "brightness(1)" }], { duration: 380, delay: 900 });
}
export function ausruesten(q, nr) {
  ueberspringen();
  const b = q("#buehne");
  if (ruhig() || !b.getClientRects().length) return;
  zahlPuls(q);
  const antwort = (delay) => starten(q("#mechbild"), [{ filter: "brightness(1)" }, { filter: "brightness(1.7)", offset: 0.25 }, { filter: "brightness(1)" }], { duration: 380, delay });
  const fliegt = DROHNE[nr] && !armArbeitet(nr);
  if (fliegt) andocken({ drohne: q(DROHNE[nr]), seite: nr === 2 ? -1 : 1, starten });
  antwort(fliegt ? KONTAKT : 0);
  armAuftrag(q, nr, true);
}
