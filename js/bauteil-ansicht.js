import { BAUTEILE } from "./bauteile.js?v=250";
import { STELLEN, teilMerken } from "./zentrale-arme.js?v=250";
import { teilBild } from "./teil-bild.js?v=250";
import { ruhig } from "./tipp.js?v=250";

export const PUNKTE = [
  [0.555, 0.473],
  [0.604, 0.166],
  [0.746, 0.783],
  [0.555, 0.915],
  [0.6, 0.625],
  [0.415, 0.174],
  [0.171, 0.783],
  [0.329, 0.915],
  [0.182, 0.586],
  [0.216, 0.337],
  [0.4, 0.447],
  [0.44, 0.775],
];

export function naechster(x, y, r, weit = 60) {
  const d = PUNKTE.map(([a, b]) => Math.hypot(r.left + a * r.width - x, r.top + b * r.height - y)), n = Math.min(...d);
  return n <= weit ? d.indexOf(n) : -1;
}

export const karteHtml =
  '<div id="regal">' + BAUTEILE.map((b, i) => `<button class="pl" type="button">${teilBild(i)}<span>${b[0]}</span><em></em><small></small><b></b></button>`).join("") + "</div>" +
  '<div id="bk"><div class="bk-kopf"><b class="h" id="kname"></b><div class="bk-wert"><b id="kwert"></b><em id="kneu"></em></div></div><div class="bk-zeile"><span id="kart"></span><div class="bk-stufen" aria-hidden="true">' + "<i></i>".repeat(12) + '</div></div><span id="ksinn"></span><span id="kinfo"></span>' +
  '<div class="bk-unten"><button class="kn" id="bauen" type="button"><span>Ausbauen</span><small id="kosten"></small></button></div></div>';

export function leuchten(q, teil) {
  const m = q("#mechbild"), [x, y] = PUNKTE[teil], c = document.createElement("canvas");
  q(".bk-licht")?.remove();
  c.className = "bk-licht";
  (c.width = m.width / 2), (c.height = m.height / 2);
  c.style.setProperty("--ort", `${x * 100}% ${y * 100}%`);
  m.after(c);
  const stift = c.getContext("2d"), malen = () => {
    if (!c.isConnected) return;
    stift.clearRect(0, 0, c.width, c.height);
    stift.drawImage(m, 0, 0, c.width, c.height);
    if (!ruhig()) requestAnimationFrame(malen);
  };
  malen();
  c.animate(ruhig() ? [{ opacity: 1 }, { opacity: 1 }] : [{ opacity: 0 }, { opacity: 1, offset: 0.22 }, { opacity: 0.8, offset: 0.5 }, { opacity: 0 }], { duration: 900, fill: "both" }).onfinish = () => c.remove();
}

export const stelle = (p) => (p[0] < 0.45 ? { l: p, r: p } : { r: p, l: p });
export function gebaut(q, teil, gewinn) {
  const p = PUNKTE[teil], m = q("#mechbild");
  STELLEN[0] = stelle(p);
  teilMerken(teil);
  leuchten(q, teil);
  if (ruhig()) return;
  const kurz = (klasse, text, bilder, dauer) => {
    const e = document.createElement("i");
    e.className = klasse;
    e.textContent = text;
    (e.style.left = m.offsetLeft + p[0] * m.offsetWidth + "px"), (e.style.top = m.offsetTop + p[1] * m.offsetHeight + "px");
    q("#buehne").append(e);
    e.animate(bilder, { duration: dauer, easing: "ease-out", fill: "both" }).onfinish = () => e.remove();
  };
  kurz("bk-plus", gewinn, [{ transform: "translateY(4px)", opacity: 0 }, { transform: "translateY(-12px)", opacity: 1, offset: 0.2 }, { transform: "translateY(-26px)", opacity: 1, offset: 0.7 }, { transform: "translateY(-38px)", opacity: 0 }], 1100);
  q("#regal").children[teil].firstChild.animate([{ transform: "none" }, { transform: "translateY(-14%) scale(1.15) rotate(-6deg)", offset: 0.4 }, { transform: "translateY(3%) scale(.94)", offset: 0.75 }, { transform: "none" }], { duration: 420 });
  for (let i = 0; i < 12; i++) {
    const w = i * 2.4, v = 34 + ((i * 37) % 30), bahn = (u) => `translate(${(Math.cos(w) * v * u).toFixed(1)}px,${(Math.sin(w) * v * u + 26 * u * u).toFixed(1)}px)`;
    kurz("bk-funke", "", [0, 0.5, 1].map((u) => ({ transform: bahn(u), opacity: 1 - u * u })), 560);
  }
}
