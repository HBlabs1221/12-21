export const KONTAKT = 540;
const DAUER = 900;

const neu = (wo, klasse, x, y) => {
  const e = document.createElement("i");
  e.className = klasse + " weg";
  e.style.left = x + "px";
  e.style.top = y + "px";
  wo.append(e);
  return e;
};

export function flugbahn(seite, u) {
  const k = KONTAKT / DAUER;
  if (u >= 1) return { x: 0, y: 0, w: 0 };
  if (u < k) {
    const r = (1 - u / k) ** 2.2;
    return { x: seite * 215 * r, y: -80 * r + 26 * Math.sin(Math.PI * r), w: seite * (-13 * Math.sin((Math.PI * r) / 2) + 9 * Math.sin(Math.PI * Math.min(1, r * 4))) };
  }
  const v = (u - k) / (1 - k), a = (1 - v) ** 2 * Math.sin(v * Math.PI * 3);
  return { x: -seite * 3 * a, y: 5 * a, w: -seite * 5 * a };
}

export function andocken({ drohne, seite, starten }) {
  const bilder = Array.from({ length: 25 }, (_, i) => {
    const { x, y, w } = flugbahn(seite, i / 24);
    return { transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${w.toFixed(1)}deg)` };
  });
  starten(drohne, bilder, { duration: DAUER });
  const b = drohne.parentNode, x = drohne.offsetLeft + drohne.offsetWidth / 2, y = drohne.offsetTop + drohne.offsetHeight / 2;
  const richtung = `rotate(${seite < 0 ? 24 : 156}deg)`, spaeter = { duration: 300, delay: KONTAKT - 40, easing: "ease-out" };
  starten(neu(b, "ze-strahl", x, y), [{ opacity: 0, transform: [richtung, "scaleX(.1)"].join(" ") }, { opacity: 1, transform: richtung, offset: 0.3 }, { opacity: 0, transform: richtung }], spaeter);
  starten(neu(b, "ze-schein", x, y), [{ opacity: 0, transform: "scale(.4)" }, { opacity: 0.8, transform: "none", offset: 0.3 }, { opacity: 0, transform: "scale(1.25)" }], spaeter);
}

export function einrasten({ buehne, mech, x, y, starten }) {
  const voll = window.EFFEKTE === "voll", anzahl = voll ? 18 : 10;
  for (let i = 0; i < anzahl; i++) {
    const w = i * 2.4 + 0.5, v = 58 + ((i * 37) % 46), vx = Math.cos(w) * v, vy = Math.sin(w) * v - 26;
    const flug = [0, 0.3, 0.55, 0.8, 1].map((u) => {
      const fall = 74 * u * u, neigung = Math.atan2(vy + 148 * u, vx);
      return { opacity: u < 1 ? 1 : 0, transform: `translate(${(vx * u).toFixed(1)}px,${(vy * u + fall).toFixed(1)}px) rotate(${neigung.toFixed(2)}rad) scaleX(${(1 - 0.5 * u).toFixed(2)})` };
    });
    starten(neu(buehne, "ze-funke", x, y), flug, { duration: 350 + ((i * 53) % 100), easing: "cubic-bezier(.3,.6,.7,1)" });
  }
  starten(neu(buehne, "ze-blitz", x, y), [{ opacity: 1, transform: "scale(.3)" }, { opacity: 0.9, transform: "none", offset: 0.25 }, { opacity: 0, transform: "scale(.7)" }], { duration: 240 });
  const ring = (delay, gross) => starten(neu(buehne, "ze-ring", x, y), [{ opacity: 0.95, transform: "scale(.15)" }, { opacity: 0.7, transform: `scale(${gross * 0.75})`, offset: 0.5 }, { opacity: 0, transform: `scale(${gross})` }], { duration: 450 - delay, delay, easing: "cubic-bezier(.2,.6,.5,1)" });
  ring(0, 1.15);
  if (voll) ring(80, 0.75);
  starten(mech, [{ filter: "brightness(1)" }, { filter: "brightness(1.6)", offset: 0.16 }, { filter: "brightness(1.1)", offset: 0.42 }, { filter: "brightness(1.22)", offset: 0.6 }, { filter: "brightness(1)" }], { duration: 450 });
}
