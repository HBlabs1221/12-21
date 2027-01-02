export function kisteFallen(ort, { x, y, boden, farbe = "#ffd54a", bild, ziel }) {
  const B = 46, H = 35, aus = window.EFFEKTE === "aus", voll = !aus && window.EFFEKTE !== "sparsam";
  const o = ort.getBoundingClientRect();
  const wurzel = document.createElement("div");
  wurzel.className = "kiste-fall";
  wurzel.setAttribute("aria-hidden", "true");
  wurzel.style.setProperty("--f", farbe);
  ort.append(wurzel);
  const teil = (klasse, l, t) => {
    const e = document.createElement(klasse === "kf-kiste" ? "img" : "i");
    e.className = klasse;
    e.style.left = l + "px";
    e.style.top = t + "px";
    wurzel.append(e);
    return e;
  };
  const lauf = (e, bilder, opt) => e.animate(bilder, { fill: "both", ...opt });
  const spaeter = (e, bilder, opt) => ((e.style.opacity = 0), lauf(e, bilder, { ...opt, fill: "forwards" }));
  const kiste = teil("kf-kiste", x - B / 2, boden - H);
  kiste.src = bild;
  const fertig = () => wurzel.remove();
  if (aus) return new Promise((r) => setTimeout(() => (fertig(), r()), 900));

  const schatten = teil("kf-schatten", x - B / 2, boden - 5);
  const hoehe = Math.min(0, y - boden + H / 2), fall = 320 + Math.sqrt(-hoehe) * 14, dauer = fall + 420;
  const t = (ms) => ms / dauer;
  lauf(kiste, [
    { transform: `translateY(${hoehe}px) rotate(-14deg) scale(.5)`, easing: "cubic-bezier(.5,0,1,.6)" },
    { transform: "translateY(0) rotate(3deg) scale(1)", offset: t(fall) },
    { transform: "translateY(0) rotate(0) scale(1.22,.74)", offset: t(fall + 70), easing: "cubic-bezier(0,.6,.4,1)" },
    { transform: "translateY(-13px) rotate(-4deg) scale(.95,1.07)", offset: t(fall + 210), easing: "cubic-bezier(.6,0,1,.4)" },
    { transform: "translateY(0) rotate(0) scale(1.08,.92)", offset: t(fall + 340) },
    { transform: "translateY(0) rotate(0) scale(1)" },
  ], { duration: dauer });
  lauf(schatten, [{ opacity: 0, transform: "scale(.2)" }, { opacity: 0.6, transform: "scale(1)", offset: t(fall) }, { opacity: 0.55, transform: "scale(1)" }], { duration: dauer });

  const ring = teil("kf-ring", x - 40, boden - 12);
  spaeter(ring, [{ opacity: 0.9, transform: "scale(.2)" }, { opacity: 0, transform: "scale(1.5)" }], { duration: 480, delay: fall, easing: "ease-out" });
  const strahl = teil("kf-strahl", x - 17, boden - 104);
  spaeter(strahl, [{ opacity: 0, transform: "scaleY(.1)" }, { opacity: 0.9, transform: "scaleY(1)", offset: 0.25 }, { opacity: 0, transform: "scale(.4,1.1)" }], { duration: 900, delay: fall });
  if (voll)
    for (let i = 0; i < 6; i++) {
      const s = i < 3 ? -1 : 1, weit = s * (20 + (i % 3) * 13);
      spaeter(teil("kf-staub", x - 8 + s * 14, boden - 12), [{ opacity: 0.75, transform: "scale(.4)" }, { opacity: 0, transform: `translate(${weit}px,${-6 - (i % 3) * 5}px) scale(1.4)` }], { duration: 520, delay: fall, easing: "ease-out" });
    }

  const r = ziel?.getBoundingClientRect();
  const zx = r ? r.left - o.left + r.width / 2 : o.width - 30, zy = r ? r.top - o.top + r.height / 2 : 20;
  const dx = zx - x, dy = zy - (boden - H / 2);
  const flug = lauf(kiste, [
    { transform: "translate(0,0) scale(1)" },
    { transform: `translate(${dx * 0.35}px,${dy * 0.35 - 60}px) scale(1.1) rotate(8deg)`, offset: 0.4 },
    { transform: `translate(${dx}px,${dy}px) scale(.35) rotate(0)`, opacity: 0.4 },
  ], { duration: 620, delay: dauer + 900, easing: "cubic-bezier(.45,0,.7,1)", fill: "forwards" });
  lauf(schatten, [{ opacity: 0.55 }, { opacity: 0 }], { duration: 200, delay: dauer + 900, fill: "forwards" });
  return flug.finished.catch(() => {}).then(() => {
    fertig();
    ziel?.animate([{ transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 240, easing: "ease-out" });
  });
}

export async function kisteOeffnen(ort, { x, boden, ziel, farbe, zu, offen }) {
  const B = 64, wurzel = document.createElement("div");
  wurzel.className = "kiste-fall";
  wurzel.setAttribute("aria-hidden", "true");
  wurzel.style.setProperty("--f", farbe);
  const teil = (klasse, l, t, src) => {
    const e = document.createElement(src ? "img" : "i");
    e.className = klasse;
    e.style.cssText = `left:${l}px;top:${t}px;opacity:0`;
    if (src) e.src = src;
    wurzel.append(e);
    return e;
  };
  const lauf = (e, bilder, duration, delay = 0, easing = "linear") => e.animate(bilder, { duration, delay, easing, fill: "forwards" });
  const schein = teil("ko-licht", x - 75, boden - 87), strahlen = teil("ko-strahlen", x - 75, boden - 138);
  const kZu = teil("ko-kiste", x - B / 2, boden - (B * 448) / 512, zu), kAuf = teil("ko-kiste", x - B / 2, boden - (B * 477) / 512, offen);
  const blitz = teil("ko-licht", x - 75, boden - 105);
  await Promise.all([kZu, kAuf].map((e) => e.decode().catch(() => {})));
  ort.append(wurzel);
  const weg = () => wurzel.remove();
  if (window.EFFEKTE === "aus") {
    kAuf.style.opacity = 1;
    setTimeout(weg, 1200);
    return;
  }
  kZu.style.opacity = 1;
  lauf(kZu, [0, 2, -3, 3, -4, 4, -4, 3, 0].map((g) => ({ transform: `rotate(${g}deg)` })), 560, 150);
  lauf(kZu, [{ opacity: 1 }, { opacity: 0 }], 1, 740);
  lauf(kAuf, [{ opacity: 1, transform: "scale(.97,1.09)" }, { opacity: 1, transform: "scale(1.04,.95)" }, { opacity: 1, transform: "none" }], 320, 740, "ease-out");
  lauf(blitz, [{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "scale(1)", offset: 0.35 }, { opacity: 0, transform: "scale(1.25)" }], 430, 620);
  lauf(schein, [{ opacity: 0 }, { opacity: 0.7, offset: 0.2 }, { opacity: 0.35 }], 1900, 700);
  lauf(strahlen, [{ opacity: 0, transform: "scale(.4)" }, { opacity: 0.8, transform: "none", offset: 0.25 }, { opacity: 0.3, transform: "scale(1.08)" }], 1900, 700);
  const ax = x, ay = boden - 34, bogen = 62, bahn = [0, 0.2, 0.4, 0.6, 0.8, 1];
  let an;
  for (let i = window.EFFEKTE === "sparsam" ? 0 : 7; i >= 0; i--) {
    const g = 1 - i * 0.09;
    an = lauf(teil("ko-kugel", -13, -13), bahn.map((p) => ({ opacity: p < 1 ? g * g : 0.2, transform: `translate(${ax + (ziel.x - ax) * p}px,${ay + (ziel.y - ay) * p - Math.sin(p * Math.PI) * bogen}px) scale(${g})` })), 550, 1150 + i * 16, "ease-in-out");
    lauf(wurzel.lastChild, [{ opacity: 0.2 }, { opacity: 0 }], 80, 1700 + i * 16);
  }
  lauf(teil("ko-licht", ziel.x - 75, ziel.y - 75), [{ opacity: 0.9, transform: "scale(.4)" }, { opacity: 0, transform: "scale(1.3)" }], 480, 1690, "ease-out");
  lauf(wurzel, [{ opacity: 1 }, { opacity: 0 }], 350, 2500).finished.then(weg, weg);
  await an.finished.catch(() => {});
}
