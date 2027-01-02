(function () {
  const TAU = Math.PI * 2, E = [], IM = {};
  for (const k of ["e1","e3","e4","e7","e8","e10","e11","p6","d-w1","d-k1","d-k4","m1-i","m2-i","m4-i","m5-i","m6-i","m7-i","m8-i","m12-i"]) (IM[k] = new Image()).src = "s/" + k + ".webp";
  const ok = (i) => i && (i.width || i.naturalWidth) && (i.complete ?? true);
  const ART = ["spreng","panzer","brand","splitter","such","blitz","frost","stoer","nebel","heil","mark","riss"];
  const KOMBI = { "0,2": "napalm", "1,11": "bunker", "3,5": "gewitter", "6,7": "emp", "8,9": "schirm", "4,10": "ziel" };
  const DAUER = { spreng: 30, panzer: 34, brand: 60, splitter: 28, such: 20, blitz: 30, frost: 46, stoer: 36, nebel: 60, heil: 40, mark: 58, riss: 34, napalm: 62, bunker: 46, gewitter: 38, emp: 48, schirm: 62, ziel: 58 };
  const klemm = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), zu = (s, i) => { const v = Math.sin(s + i * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const cache = {};
  function bild(k, farbe, weich) {
    const im = IM[k], key = k + farbe + weich;
    if (cache[key] || !ok(im)) return cache[key] || (farbe || weich ? null : im);
    if (!farbe && !weich) return im;
    const c = document.createElement("canvas"), w = (c.width = im.naturalWidth), h = (c.height = im.naturalHeight), g = c.getContext("2d");
    g.drawImage(im, 0, 0);
    if (farbe) { g.globalCompositeOperation = "source-atop"; g.globalAlpha = 0.62; g.fillStyle = farbe; g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
    if (weich) {
      g.globalCompositeOperation = "destination-in";
      let l = g.createLinearGradient(0, h * 0.68, 0, h * 0.92); l.addColorStop(0, "#000"); l.addColorStop(1, "transparent"); g.fillStyle = l; g.fillRect(0, 0, w, h);
      l = g.createLinearGradient(0, 0, w, 0); l.addColorStop(0.08, "transparent"); l.addColorStop(0.28, "#000"); l.addColorStop(0.72, "#000"); l.addColorStop(0.92, "transparent"); g.fillStyle = l; g.fillRect(0, 0, w, h);
    }
    return (cache[key] = c);
  }
  let c = null;
  function mal(k, x, y, b, o = {}) {
    const im = bild(k, o.farbe || "", o.weich || 0), a = o.a ?? 1;
    if (!ok(im) || a <= 0.01 || b <= 1) return;
    const h = (b * im.height) / im.width * (o.sy ?? 1);
    c.save(); c.translate(x, y); if (o.r) c.rotate(o.r); if (o.flip) c.scale(-1, 1); c.globalAlpha = klemm(a);
    c.drawImage(im, -b / 2, o.unten ? -h * 0.85 : -h / 2, b, h);
    if (o.hell) { c.globalCompositeOperation = "lighter"; c.globalAlpha = klemm(a * o.hell); c.drawImage(im, -b / 2, o.unten ? -h * 0.85 : -h / 2, b, h); }
    c.restore();
  }
  function knall(k, x, y, b, t, dauer = 10, o = {}) {
    if (t < 0 || t >= dauer) return;
    const auf = t < 2 ? 0.55 + 0.3 * t : 1.15 - 0.15 * klemm((t - 2) / 2) + 0.012 * t;
    mal(k, x, y, b * auf, { hell: 0.35 * (1 - t / dauer), ...o, a: (o.a ?? 1) * klemm((dauer - t) / (dauer * 0.4)) });
  }
  function rauch(x, y, b, t, dauer, farbe, i = 0) {
    if (t < 0 || t >= dauer) return;
    const u = t / dauer;
    mal(i % 2 ? "d-w1" : "d-w1", x + (i % 3 - 1) * 14 * u, y - 110 * u, b * (0.45 + 0.75 * u), { a: 0.9 * klemm(t / 2) * (1 - u), r: (i % 2 ? 1 : -1) * u * 0.7, farbe, flip: i % 2 });
  }
  function brocken(x, y, b, t, farbe) {
    if (t < 0 || t >= 16) return;
    mal(t < 8 ? "d-k4" : "d-k1", x, y + 1.1 * t * t, b * (0.35 + t / 11), { a: klemm((16 - t) / 6), r: t * 0.06, farbe });
  }
  function flamme(p, b, t, ende, i) {
    const a = klemm(t / 4) * klemm((ende - t) / 10), w = 1 + 0.12 * Math.sin(t * 1.7 + i * 2);
    mal("e10", p[0] + Math.sin(t * 0.9 + i) * 3, p[1] + b * 0.14, b * w, { a, unten: 1, sy: 1.25 + 0.25 * Math.sin(t * 2.3 + i), weich: 1, flip: Math.floor(t / 3 + i) % 2, hell: 0.25 });
    rauch(p[0], p[1] - b * 0.35, b * 0.55, (t + i * 5) % 18, 18, "#3a322c", i);
  }
  function strom(e, t, n, b, farbe) {
    const k = Math.floor(t / 2);
    for (let i = 0; i < n; i++) { const p = e.P(k * 3 + i * 2), q = zu(e.s, k * 7 + i);
      mal("m7-i", p[0] + (q - 0.5) * 50, p[1] + (zu(e.s, k + i * 5) - 0.5) * 50, b * (0.7 + 0.6 * q), { r: q * TAU, farbe, hell: 0.6 }); }
  }
  function eis(e, t, ende, g) {
    const R = [-0.5, 0.35, -0.15, 0.7, -0.85];
    for (let i = 0; i < 5; i++) { const p = e.P(i), v = t - i * 2;
      if (v < 0) continue;
      if (t < ende - 6) { const w = klemm(v / 5); mal("e7", p[0], p[1] + 12 * g, (i ? 105 : 160) * g * (0.5 + 0.5 * w), { unten: 1, r: R[i], sy: 0.35 + 0.75 * w, hell: 0.12 + 0.3 * klemm(1 - v / 8) }); }
      else { knall("m4-i", p[0], p[1], 110 * g, t - ende + 6, 6, { farbe: "#aee6ff" }); brocken(p[0], p[1], 120 * g, t - ende + 6, "#c8f0ff"); }
    }
  }

  const MAL = {
    spreng(e, t, g, x, y) {
      knall("e4", x, y, 300 * g, t, 13);
      [4, 8, 12].forEach((v, i) => { const p = e.P(i); knall("m1-i", p[0], p[1], 170 * g, t - v, 10, { r: i }); rauch(p[0], p[1], 120 * g, t - v - 2, 18, "", i); });
      brocken(x, y, 200 * g, t, "#6b6258");
    },
    panzer(e, t, g, x, y) {
      if (t < 13) { mal("p6", x - 70 * g + 5 * g * t + (t % 2) * 4, y + (t % 2 ? 3 : -3), 230 * g, { r: 0.08 * (t % 2 ? 1 : -1) });
        knall("m5-i", x + 10 * g, y, 110 * g, t % 4, 5, { r: t }); }
      knall("m1-i", x, y, 260 * g, t - 13, 10); knall("e1", x + 10 * g, y, 290 * g, t - 14, 16);
      brocken(x + 30 * g, y, 230 * g, t - 14); rauch(x, y, 190 * g, t - 17, 17, "#4a443e", 1);
    },
    brand(e, t, g, x, y) {
      knall("m1-i", x, y, 210 * g, t, 9);
      for (let i = 0; i < 4; i++) flamme(i ? e.P(i) : [x, y], (i ? 120 : 170) * g, t - i * 3, DAUER.brand - i * 3, i);
    },
    splitter(e, t, g) {
      for (let i = 0; i < 7; i++) { const p = e.P(i), v = t - i * 2.4;
        knall("m6-i", p[0], p[1], 165 * g, v, 9, { r: i * 1.3 }); brocken(p[0], p[1], 100 * g, v - 1, "#8a8f96"); }
    },
    such(e, t, g, x, y) {
      [[0, 0, 0], [3, -34, 22], [6, 28, -18]].forEach(([v, dx, dy], i) => knall("m2-i", x + dx * g, y + dy * g, (230 - i * 30) * g, t - v, 11, { r: i * 2 }));
      rauch(x, y, 100 * g, t - 5, 14, "", 0);
    },
    blitz(e, t, g, x, y) {
      knall("e8", x, y, 210 * g, t, 10);
      for (let i = 1; i < 4; i++) { const p = e.P(i * 2), v = t - i * 5; knall("m7-i", p[0], p[1], 200 * g, v, 11, { r: i, hell: 0.7 }); knall("e8", p[0], p[1], 110 * g, v, 7); }
      if (t > 16 && t < 28) strom(e, t, 2, 100 * g, "");
    },
    frost(e, t, g, x, y) { knall("m4-i", x, y, 280 * g, t, 9, { farbe: "#aee6ff" }); eis(e, t, DAUER.frost, g); },
    stoer(e, t, g, x, y) {
      knall("e3", x, y, 300 * g, t, 12, { hell: 0.5 });
      if (t > 5 && t < DAUER.stoer) strom(e, t, t < 24 ? 3 : 2, 130 * g, "");
    },
    nebel(e, t, g, x, y) {
      knall("d-w1", x, y, 220 * g, t, 9, { farbe: "#7fae3c" });
      for (let i = 0; i < 6; i++) { const p = e.P(i), v = t - i * 2, a = 0.72 * klemm(v / 6) * klemm((DAUER.nebel - t) / 12);
        mal("d-w1", p[0] + Math.sin(t * 0.13 + i * 2) * 22 * g, p[1] + Math.cos(t * 0.1 + i) * 14 * g, (130 + (i % 3) * 30) * g * (1 + 0.08 * Math.sin(t * 0.21 + i)), { a, r: Math.sin(t * 0.05 + i) * 0.5, flip: i % 2, farbe: i % 2 ? "#6f9a34" : "#93a67a" }); }
    },
    heil(e, t, g, x, y) {
      const [mx, my] = e.mech, a = klemm(t / 4) * klemm((DAUER.heil - t) / 10), G = 1.8;
      mal("e11", mx, e.boden, G * 260 * (0.8 + 0.2 * klemm(t / 6)), { a: a * 0.9, unten: 1, farbe: "#35e04a", hell: 0.6 });
      for (let i = 0; i < 9; i++) { const u = ((t + i * 4.4) % 20) / 20;
        mal("m4-i", mx + (zu(e.s, i) - 0.5) * 200 * G, e.boden - 30 - u * 250 * G, 46 * G * Math.sin(u * Math.PI), { a, farbe: "#6dff7a", hell: 0.5 }); }
      knall("m4-i", mx, my, G * 260, t, 9, { farbe: "#35e04a" });
    },
    mark(e, t, g, x, y) {
      const p = e.P(0), a = klemm((DAUER.mark - t) / 10), auf = klemm(t / 7);
      mal("m4-i", p[0], p[1], (360 - 200 * auf + 14 * Math.sin(t * 0.7)) * g, { a, r: t * 0.07, farbe: "#ff2d2d", hell: 0.5 });
      mal("m4-i", p[0], p[1], (80 + 16 * Math.sin(t * 0.7 + 1)) * g, { a, r: -t * 0.12, farbe: "#ff2d2d", hell: 0.7 });
      knall("m2-i", x, y, 120 * g, t, 8);
    },
    riss(e, t, g, x, y) {
      knall("m8-i", x, y, 270 * g, t, 10, { r: 0.6, hell: 0.6 }); knall("m8-i", x, y, 270 * g, t - 4, 10, { r: -1.9, flip: 1, hell: 0.6 });
      if (t >= 7 && t < 18) { const u = (t - 7) / 11; mal("e8", x, y, 300 * g * (1 - 0.75 * u), { a: klemm(u * 4), r: u * 5, farbe: "#8a2be2", hell: 0.4 }); }
      knall("m12-i", x, y, 340 * g, t - 18, 13, { farbe: "#b14dff", hell: 0.6 }); knall("e1", x, y, 260 * g, t - 19, 14);
    },
    napalm(e, t, g, x, y) {
      MAL.spreng(e, t, g, x, y);
      for (let i = 0; i < 6; i++) flamme(e.P(i + 1), (i < 2 ? 170 : 130) * g, t - 5 - i * 2, DAUER.napalm - 5 - i * 2, i);
    },
    bunker(e, t, g, x, y) {
      MAL.panzer(e, t, g * 1.2, x, y);
      knall("e6", x, y, 300 * g, t - 24, 14); knall("m12-i", x, y, 380 * g, t - 22, 14); brocken(x - 40 * g, y, 280 * g, t - 23);
      rauch(x, y, 260 * g, t - 27, 19, "#3a342e", 2);
    },
    gewitter(e, t, g, x, y) {
      MAL.splitter(e, t, g);
      knall("e8", x, y, 260 * g, t, 12);
      if (t > 4 && t < 34) strom(e, t, 3, 150 * g, "");
    },
    emp(e, t, g, x, y) { knall("e3", x, y, 340 * g, t, 13, { hell: 0.5 }); eis(e, t, DAUER.emp, g); if (t > 4 && t < 30) strom(e, t, 2, 130 * g, ""); },
    schirm(e, t, g, x, y) {
      MAL.nebel(e, t, g, x, y);
      const [mx, my] = e.mech, a = klemm(t / 6) * klemm((DAUER.schirm - t) / 12);
      mal("e3", mx, my, 640 + 10 * Math.sin(t * 0.4), { a: a * 0.5, farbe: "#35e04a", hell: 0.25 });
      MAL.heil(e, t, g, x, y);
    },
    ziel(e, t, g, x, y) {
      MAL.mark(e, t, g, x, y);
      for (let i = 1; i < 4; i++) { const p = e.P(i), v = t - i * 5; knall("m2-i", p[0], p[1], 140 * g, v, 9, { r: i }); rauch(p[0], p[1], 90 * g, v - 2, 13, "", i); }
    },
  };
  IM.e6 = new Image(); IM.e6.src = "s/e6.webp";

  window.RFX = {
    treffer(r, mit, ziel) {
      if (window.EFFEKTE === "aus" || !r.f || !(r.n >= 0)) return false;
      const typ = mit >= 0 ? KOMBI[[r.n, mit].sort((a, b) => a - b).join()] : ART[r.n];
      if (!typ) return false;
      const da = E.findIndex((e) => e.typ === typ && e.f === r.f);
      if (da >= 0) { if (E[da].t0 === null || E.jetzt - E[da].t0 < 14) return true; E.splice(da, 1); }
      if (E.length > 7) E.shift();
      E.push({ typ, f: r.f, t0: null, s: Math.random() * 99, ...ziel });
      return true;
    },
    malen(cx, tm) {
      c = cx; E.jetzt = tm;
      for (let n = E.length - 1; n >= 0; n--) {
        const e = E[n]; e.t0 ??= tm;
        const t = tm - e.t0;
        if (t >= DAUER[e.typ] || e.f.hp <= 0) { E.splice(n, 1); continue; }
        const [x, y] = e.X();
        MAL[e.typ](e, t, e.f.boss ? 2.4 : 1.2, x, y);
      }
    },
    ART, KOMBI,
  };
})();
