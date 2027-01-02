(() => {
  const PI = Math.PI, RAND = '#140d0b';
  const TEILE = {
    wimpel: { name: 'Wimpel', platz: 'antenne', ort: [191, 96] },
    huetchen: { name: 'Partyhut', platz: 'kopf', ort: [281, 97] },
    krone: { name: 'Krone', platz: 'kopf', ort: [281, 97] },
    katzenohren: { name: 'Katzenohren', platz: 'kopf', ort: [281, 98] },
    blumenkranz: { name: 'Blumenkranz', platz: 'kopf', ort: [284, 103] },
    sonnenbrille: { name: 'Herzbrille', platz: 'gesicht', ort: [309, 143] },
    schleife: { name: 'Schleife', platz: 'hals', ort: [304, 188] },
    gloeckchen: { name: 'Glöckchen', platz: 'hals', ort: [304, 187] },
    schal: { name: 'Schal', platz: 'hals', ort: [279, 203] },
    stern: { name: 'Sheriffstern', platz: 'brust', ort: [302, 225] },
    herzballon: { name: 'Herzballon', platz: 'rucksack', ort: [119, 203] },
    blume: { name: 'Blumen-Aufkleber', platz: 'kette', ort: [185, 382] },
  };

  const SITZ = {
    evo1: {},
    evo2: { dach: [277, 75], kranz: [292, 82, 60, 10, .13], brille: [324, 121], ohr: [257, 110], kinn: [318, 171], schal: [291, 188], stern: [304, 240, .9], pack: [119, 191], blume: [185, 380], horn: [187, 67], gum: [[266, 112], [262, 167]], kopfrand: [[222,150],[240,155],[258,168],[293,176],[343,176],[349,163]] },
    evo3: { dach: [278, 73], kranz: [288, 82, 60, 12, .13], brille: [323, 123, .96], ohr: [257, 112], kinn: [318, 169], schal: [291, 187], stern: [304, 240, .9], pack: [119, 191], blume: [185, 380], horn: [187, 67], gum: [[268, 112], [264, 163]], kopfrand: [[228,150],[245,159],[260,165],[290,173],[325,175],[342,166],[350,150]] },
    evo4: { dach: [275, 74], kranz: [284, 84, 62, 12, .2], brille: [322, 128, .94], ohr: [257, 112], kinn: [322, 170], schal: [291, 187], stern: [304, 240, .9], pack: [119, 191], blume: [185, 380], horn: [187, 67], gum: [[266, 112], [262, 163]], kopfrand: [[225,150],[250,160],[270,166],[305,174],[316,176],[336,176],[341,160]] },
    evo5: { dach: [272, 76], kranz: [282, 86, 62, 12, .2], brille: [319, 136, .96], ohr: [257, 116], kinn: [326, 170], schal: [291, 187], stern: [282, 222, .8], pack: [119, 190], blume: [185, 380], horn: [187, 67], gum: [[266, 114], [260, 163]], kopfrand: [[240,155],[258,163],[290,170],[315,175],[338,174],[347,160]] },
    evo6: { dach: [272, 75], kranz: [279, 77, 52, 9, .1], brille: [319, 136, .94], ohr: [257, 116], kinn: [326, 171], schal: [291, 187], stern: [282, 222, .8], pack: [119, 191], blume: [185, 380], horn: [187, 67], gum: [[266, 112], [262, 162]], kopfrand: [[225,150],[250,160],[283,171],[312,173],[316,178],[335,176],[348,165]] },
    evo7: { dach: [281, 76], kranz: [287, 84, 60, 12, .14], brille: [325, 127, .96], ohr: [257, 114], kinn: [320, 167], schal: [291, 187], stern: [304, 240, .9], pack: [119, 191], blume: [185, 380], horn: [188, 68], gum: [[272, 112], [266, 164]], kopfrand: [[235,153],[255,162],[285,170],[315,172],[335,168],[348,155]] },
    evo8: { dach: [284, 76], kranz: [291, 84, 58, 11, .15], brille: [325, 127, .96], ohr: [257, 114], kinn: [317, 167], schal: [291, 187], stern: [304, 240, .9], pack: [119, 191], blume: [185, 380], horn: [187, 67], gum: [[272, 112], [266, 164]], kopfrand: [[235,153],[260,163],[298,172],[345,165],[356,140]] },
    evo9: { dach: [279, 72], kranz: [286, 80, 58, 12, .13], brille: [321, 123, .96], ohr: [258, 112], kinn: [318, 167], schal: [291, 187], stern: [304, 240, .9], pack: [119, 191], blume: [185, 380], horn: [208, 78, 1, .12], gum: [[270, 112], [266, 166]], kopfrand: [[230,150],[255,163],[285,172],[305,176],[325,174],[345,160]] },
    evo10: { dach: [273, 75], kranz: [281, 79, 56, 10, .1], brille: [321, 134, .92], ohr: [257, 116], kinn: [322, 172], schal: [291, 189], stern: [304, 240, .9], pack: [121, 197], blume: [185, 380], horn: [187, 62], gum: [[264, 112], [260, 163]], kopfrand: [[235,155],[262,166],[290,176],[312,178],[332,177],[345,168]] },
    evo11: { dach: [273, 75], kranz: [281, 79, 56, 10, .1], brille: [321, 134, .92], ohr: [257, 116], kinn: [322, 172], schal: [291, 189], stern: [304, 240, .9], pack: [121, 197], blume: [185, 380], horn: [187, 62], gum: [[264, 112], [260, 163]], kopfrand: [[235,155],[262,166],[290,176],[312,178],[332,177],[345,168]] },
    evo12: { dach: [284, 68], kranz: [292, 78, 58, 13, .14], brille: [324, 128, .98], ohr: [264, 114], kinn: [326, 173], schal: [295, 189], stern: [312, 239, .9], pack: [126, 199], blume: [187, 378], horn: [191, 63], gum: [[276, 108], [272, 166]], kopfrand: [[230,150],[245,157],[270,166],[300,172],[315,178],[330,177],[348,160]] },
  };
  const STELLE = { wimpel: 'horn', huetchen: 'dach', krone: 'dach', katzenohren: 'dach', sonnenbrille: 'brille', schleife: 'kinn', gloeckchen: 'kinn', schal: 'schal', stern: 'stern', herzballon: 'pack', blume: 'blume' };
  const VON = { wimpel: [184.5, 88] };

  const verlauf = (g, x0, y0, x1, y1, f) => { const v = g.createLinearGradient(x0, y0, x1, y1); f.forEach((c, i) => v.addColorStop(i / (f.length - 1), c)); return v; };
  const form = (g, d, fuell, w = 2.3) => { const p = d instanceof Path2D ? d : new Path2D(d); g.lineJoin = g.lineCap = 'round'; if (w) { g.lineWidth = w; g.strokeStyle = RAND; g.stroke(p); } if (fuell) { g.fillStyle = fuell; g.fill(p); } return p; };
  const strich = (g, d, farbe, w) => { g.lineJoin = g.lineCap = 'round'; g.lineWidth = w; g.strokeStyle = farbe; g.stroke(d instanceof Path2D ? d : new Path2D(d)); };
  const kreis = (x, y, r, r2 = r, dreh = 0) => { const p = new Path2D(); p.ellipse(x, y, r, r2, dreh, 0, 2 * PI); return p; };
  const innen = (g, p, f) => { g.save(); g.clip(p); f(); g.restore(); };
  const bei = (g, x, y, w, f) => { g.save(); g.translate(x, y); g.rotate(w); f(); g.restore(); };
  const schatten = (g, x, y, rx, ry, w = 0, a = .55) => bei(g, x, y, w, () => { g.scale(rx, ry); const v = g.createRadialGradient(0, 0, 0, 0, 0, 1); v.addColorStop(0, `rgba(12,6,4,${a})`); v.addColorStop(.6, `rgba(12,6,4,${a * .7})`); v.addColorStop(1, 'rgba(12,6,4,0)'); g.fillStyle = v; g.fillRect(-1, -1, 2, 2); });
  const schraube = (g, x, y, r = 2.1) => { form(g, kreis(x, y, r), verlauf(g, x - r, y - r, x + r, y + r, ['#e8ded2', '#8b7d70', '#4b3f38']), 1.5); strich(g, `M${x - r * .55} ${y + r * .45}L${x + r * .55} ${y - r * .45}`, '#2a201b', .8); };
  const blech = (g, x, y, b, h, w) => bei(g, x, y, w, () => { const p = new Path2D(); p.roundRect(-b / 2, -h / 2, b, h, 1.3); form(g, p, verlauf(g, 0, -h / 2, 0, h / 2, ['#c9b9a8', '#8a7767', '#57463b']), 1.8); });
  const herz = (b) => { const k = b / 2; return new Path2D(`M0 ${k * .95}C${-k * .5} ${k * .5} ${-k} ${k * .15} ${-k} ${-k * .35}C${-k} ${-k * .85} ${-k * .25} ${-k} 0 ${-k * .4}C${k * .25} ${-k} ${k} ${-k * .85} ${k} ${-k * .35}C${k} ${k * .15} ${k * .5} ${k * .5} 0 ${k * .95}Z`); };
  function band(g, pkt, b, n, f) {
    const q = [], N = 40;
    for (let i = 0; i <= N; i++) { const u = i / N * (pkt.length - 1), k = Math.min(pkt.length - 2, u | 0), v = u - k, P = (j) => pkt[Math.max(0, Math.min(pkt.length - 1, j))], c = [0, 1].map((a) => { const [A, B, C, D] = [P(k - 1)[a], P(k)[a], P(k + 1)[a], P(k + 2)[a]]; return .5 * (2 * B + (C - A) * v + (2 * A - 5 * B + 4 * C - D) * v * v + (3 * B - A - 3 * C + D) * v * v * v); }); q.push(c); }
    const kante = q.map((p, i) => { const a = q[Math.max(0, i - 1)], c = q[Math.min(N, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, x = -(c[1] - a[1]) / l * b / 2, y = (c[0] - a[0]) / l * b / 2; return [[p[0] + x, p[1] + y], [p[0] - x, p[1] - y]]; });
    const weg = (i, j) => 'M' + kante.slice(i, j + 1).map((k) => k[0].join(' ')).join('L') + 'L' + kante.slice(i, j + 1).reverse().map((k) => k[1].join(' ')).join('L') + 'Z';
    const ganz = form(g, weg(0, N), f[0], 2.6);
    innen(g, ganz, () => {
      for (let s = 1; s < n; s += 2) { g.fillStyle = f[1]; g.fill(new Path2D(weg(Math.round(s * N / n), Math.round((s + 1) * N / n)))); }
      for (let i = 1; i < N; i++) { const [a, c] = kante[i], m = q[Math.min(N, i + 1)]; strich(g, `M${a.join(' ')}L${m.join(' ')}L${c.join(' ')}`, 'rgba(70,10,10,.26)', .9); }
      strich(g, 'M' + kante.map((k) => k[0].join(' ')).join('L'), 'rgba(40,0,6,.38)', b * .34);
      strich(g, 'M' + kante.map((k) => k[1].join(' ')).join('L'), 'rgba(255,255,255,.2)', b * .2);
    });
    return { ende: q[N], kante: kante[N] };
  }

  const MAL = {
    wimpel(g, z) {
      g.save(); g.translate(205, 111); g.rotate(z.antenne); g.translate(-205, -111);
      const p = (s) => [205 - .666 * s, 111 - .747 * s], A = p(13), B = p(74), L = `M${A}L${B}`;
      const o = p(72), u = p(43), sp = [o[0] - 62, o[1] + 22 + 3 * Math.sin(z.t * .21)], ob = [], un = [];
      for (let i = 0; i <= 16; i++) { const v = i / 16, w = Math.sin(v * 6.2 - z.t * .42) * 5.2 * v, e = v * .96; ob.push([o[0] + (sp[0] - o[0]) * e, o[1] + (sp[1] - o[1]) * e + w]); un.push([u[0] + (sp[0] - u[0]) * e, u[1] + (sp[1] - u[1]) * e + w]); }
      const f = form(g, 'M' + ob.join('L') + 'L' + un.reverse().join('L') + 'Z', verlauf(g, o[0], 0, sp[0], 0, ['#ff5c86', '#ee3f6f', '#c92656']), 2.6); un.reverse();
      innen(g, f, () => {
        for (let i = 0; i < 16; i++) { const s = Math.cos((i + .5) / 16 * 6.2 - z.t * .42); g.fillStyle = s > 0 ? `rgba(255,225,235,${s * .3})` : `rgba(70,0,30,${-s * .34})`; g.fill(new Path2D(`M${ob[i]}L${ob[i + 1]}L${un[i + 1]}L${un[i]}Z`)); }
        strich(g, 'M' + un.join('L'), 'rgba(80,0,30,.4)', 4);
        const m = [(ob[4][0] + un[4][0]) / 2, (ob[4][1] + un[4][1]) / 2]; bei(g, m[0] - 1, m[1], .18 + .12 * Math.cos(1.9 - z.t * .42), () => { g.fillStyle = '#fff1f4'; g.fill(herz(13)); });
      });
      strich(g, L, RAND, 6.4); strich(g, L, '#8d7b6c', 3.6); strich(g, `M${A[0] - .8} ${A[1] + .2}L${B[0] - .8} ${B[1] + .2}`, '#e5d8c8', 1.1);
      for (const s of [45, 58, 70]) { const q = p(s); blech(g, q[0], q[1], 7, 3.4, PI / 4 + .1); }
      for (const s of [16, 27]) { const q = p(s); blech(g, q[0], q[1], z.evo === 'evo1' ? 11 : 14, 5.6, -.73); schraube(g, q[0] + 3.2, q[1] - 2.9, 1.5); }
      form(g, kreis(B[0], B[1], 4), verlauf(g, B[0] - 3, B[1] - 4, B[0] + 3, B[1] + 4, ['#fff0a8', '#f0b72e', '#9c6212']), 2);
      g.restore();
    },

    huetchen(g, z) {
      const C = [281, 97], W = .1, R = 24, r = 6, sp = [275 + z.kopf * 26, 29];
      const G = z.sitz.gum && z.sitz.gum.map(z.orts), gum = G ? `M258 99C${G[0][0] + 1} ${G[0][1] - 24} ${G[0]} ${G[0][0]} ${G[0][1] + 12}C${G[0][0]} ${G[0][1] + 26} ${G[1][0] + 2} ${G[1][1] - 12} ${G[1]}` : 'M259 99C256 108 257 122 257 138C257 156 255 168 252 180';
      g.save(); g.translate(2.4, 1.4); strich(g, gum, 'rgba(12,6,4,.45)', 5); g.restore(); strich(g, gum, RAND, 5.4); strich(g, gum, '#c9304f', 3); g.save(); g.translate(-.8, 0); strich(g, gum, 'rgba(255,190,200,.55)', .9); g.restore();
      G ? blech(g, G[0][0], G[0][1] + 6, 9, 6, .05) : blech(g, 257, 131, 9, 6, .05);
      schatten(g, C[0] + 3, C[1] + 3, R + 10, r + 6, W, .7);
      const e = (u, k) => [C[0] + (sp[0] - C[0]) * u + k * R * (1 - u) * Math.cos(W), C[1] + (sp[1] - C[1]) * u + k * R * (1 - u) * Math.sin(W)];
      const bogen = (u, h) => { const [lx, ly] = e(u, -1), [rx, ry] = e(u, 1), k = 1 - u; return h ? `A${R * k} ${r * k} ${W * 57.3} 0 1 ${lx} ${ly}` : `M${lx} ${ly}A${R * k} ${r * k} ${W * 57.3} 0 0 ${rx} ${ry}`; };
      const kegel = form(g, bogen(0) + `L${sp[0] + 1.5} ${sp[1]}L${sp[0] - 1.5} ${sp[1]}Z`, '#ffe3a1', 2.6);
      innen(g, kegel, () => {
        const F = ['#f2475f', '#ffe9c4', '#ff9f2e', '#ffe9c4', '#f2475f', '#ffe9c4', '#ff9f2e'];
        F.forEach((c, i) => { const a = i / 6.6, b = Math.min(.985, (i + 1) / 6.6), [rx, ry] = e(b, 1); g.fillStyle = c; g.fill(new Path2D(bogen(a) + `L${rx} ${ry}` + `A${R * (1 - b)} ${r * (1 - b)} ${W * 57.3} 0 1 ${e(b, -1).join(' ')}Z`)); });
        g.fillStyle = verlauf(g, C[0] - R, 0, C[0] + R, 0, ['rgba(255,255,255,.05)', 'rgba(255,255,255,.42)', 'rgba(255,255,255,0)', 'rgba(60,5,20,.3)', 'rgba(50,0,15,.62)']); g.fillRect(C[0] - 40, 0, 80, 130);
      });
      const rand = bogen(0); g.save(); g.translate(0, 0); strich(g, rand, RAND, 8.4); strich(g, rand, '#e9b02f', 4.8); g.translate(0, -1.2); strich(g, rand, '#fff0a8', 1.2); g.restore();
      for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * PI; form(g, kreis(sp[0] + 6 * Math.cos(a), sp[1] - 2 + 6 * Math.sin(a), 3.6), null, 2.4); }
      for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * PI; g.fillStyle = Math.sin(a - .7) > 0 ? '#e98a9c' : '#ffc9d2'; g.fill(kreis(sp[0] + 6 * Math.cos(a), sp[1] - 2 + 6 * Math.sin(a), 3.7)); }
      g.fillStyle = '#ffdbe1'; g.fill(kreis(sp[0] - 1, sp[1] - 3.4, 5.4)); g.fillStyle = '#fff4f5'; g.fill(kreis(sp[0] - 2.6, sp[1] - 5.2, 2.4));
    },

    krone(g) {
      const C = [281, 96], W = .1, R = 29, r = 6.5, H = 10;
      const o = (a, h, k = 1) => { const x = R * k * Math.cos(a), y = r * k * Math.sin(a); return [C[0] + x * Math.cos(W) - y * Math.sin(W), C[1] + x * Math.sin(W) + y * Math.cos(W) - h]; };
      schatten(g, C[0] + 3, C[1] + 4, R + 11, r + 6, W, .75);
      const hin = []; for (let i = 0; i <= 8; i++) hin.push(o(PI + i * PI / 8, i % 2 ? 29 : 13, i % 2 ? 1.1 : 1));
      form(g, 'M' + o(PI, 0) + 'L' + hin.join('L') + 'L' + o(0, 0) + 'Z', verlauf(g, 0, 62, 0, 98, ['#b07a1c', '#7d4d10', '#4c2c0a']), 2.4);
      for (const i of [1, 3, 5, 7]) form(g, kreis(...o(PI + i * PI / 8, 30, 1.1), 2.6), '#c98f22', 1.8);
      const vor = []; for (let i = 0; i <= 8; i++) vor.push(o(PI - i * PI / 8, i % 2 ? 15 : i === 4 ? 39 : 33, i % 2 ? 1 : 1.14));
      const bog = []; for (let i = 0; i <= 16; i++) bog.push(o(i * PI / 16, 0));
      const k = form(g, 'M' + vor.join('L') + 'L' + bog.join('L') + 'Z', verlauf(g, 250, 60, 312, 104, ['#fff0a0', '#f6c437', '#e09a1f', '#a8660f']), 2.6);
      innen(g, k, () => {
        for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(110,55,0,.26)' : 'rgba(255,250,200,.22)'; g.fill(new Path2D(`M${vor[i]}L${vor[i + 1]}L${o(PI - (i + 1) * PI / 8, 0)}L${o(PI - i * PI / 8, 0)}Z`)); }
        const reif = (h) => { const q = []; for (let i = 0; i <= 16; i++) q.push(o(PI - i * PI / 16, h)); return 'M' + q.join('L'); };
        strich(g, reif(1), '#8a5310', 2.6); strich(g, reif(H + .6), '#8a5310', 1.5); strich(g, reif(H - 1), '#fff3b4', 1.3);
      });
      vor.forEach((p, i) => i % 2 || (form(g, kreis(p[0], p[1] - 1, 3.5), verlauf(g, p[0] - 3, p[1] - 4, p[0] + 3, p[1] + 3, i === 4 ? ['#ff9a9a', '#e0203c', '#7c0a1e'] : ['#fff6c4', '#f3bf33', '#96600f']), 2), g.fillStyle = 'rgba(255,255,255,.85)', g.fill(kreis(p[0] - 1.2, p[1] - 2.3, .9))));
      [[.78, '#39b6ff'], [.5, '#e0203c'], [.22, '#39b6ff']].forEach(([a, c]) => { const [x, y] = o(a * PI, 5.3), b = a === .5 ? 4.2 : 3; form(g, `M${x} ${y - 3.4}L${x + b} ${y}L${x} ${y + 3.4}L${x - b} ${y}Z`, c, 1.5); g.fillStyle = 'rgba(255,255,255,.7)'; g.fill(new Path2D(`M${x} ${y - 2.6}L${x + b * .5} ${y - .6}L${x - b * .6} ${y - .4}Z`)); });
      for (const a of [.93, .07]) { const [x, y] = o(a * PI, 0); blech(g, x + (a > .5 ? -2 : 2), y + .6, 10, 5.4, W); schraube(g, x + (a > .5 ? -3.4 : 3.4), y + .4, 1.7); }
    },

    katzenohren(g, z) {
      const zuck = Math.max(0, Math.sin(z.t * .09) - .93) * 2.2 * Math.sin(z.t * 1.5);
      const ohr = (x, y, k, w) => { schatten(g, x + 2, y + 2, 20 * k, 6, .08, .7); bei(g, x, y, w, () => { g.scale(k, k);
        const a = form(g, 'M-16 1C-17 -14 -13 -31 -7 -43C4 -35 15 -20 18 2C8 6 -8 5 -16 1Z', verlauf(g, -16, -30, 18, 0, ['#fff7f4', '#f6d9d6', '#c9979a']), 2.6 / k);
        innen(g, a, () => { g.fillStyle = 'rgba(120,60,70,.28)'; g.fill(new Path2D('M-16 1C-17 -14 -13 -31 -7 -43C-9 -28 -9 -12 -6 6Z')); });
        const b = new Path2D('M-5 0C-6 -12 -5 -24 -3 -34C4 -27 11 -15 13 0C7 3 0 3 -5 0Z'); g.fillStyle = verlauf(g, 0, -34, 0, 2, ['#ff9fb4', '#f26f90', '#b8405f']); g.fill(b); strich(g, b, 'rgba(110,25,50,.65)', 1);
        g.fillStyle = '#fff3ef'; g.fill(new Path2D('M-9 4L-6 -7L-3 1L0 -9L3 1L7 -7L9 3Z')); strich(g, 'M-12 -12L-9.5 -31', 'rgba(255,255,255,.95)', 1.6); }); };
      const bg = 'M250 97C268 96 296 98 316 101'; g.save(); g.translate(1, 3); strich(g, bg, 'rgba(12,6,4,.5)', 7); g.restore(); strich(g, bg, RAND, 8); strich(g, bg, '#d9688a', 5); strich(g, 'M250 95.8C268 94.8 296 96.8 316 99.8', '#ffc0d0', 1.4);
      ohr(313, 99, .84, .2 - zuck * .6); ohr(253, 98, 1, -.12 + zuck);
      for (const [x, y] of [[272, 97], [293, 98.5]]) schraube(g, x, y, 2);
    },

    kranzHinten(g, z) { const K = z.sitz.kranz; if (K) { for (let i = 0; i < 8; i++) { const [x, y] = ring(K, PI + (i + .5) * PI / 8); blatt(g, x + 6, y - 1, -.9 + i * .3, 9); blume(g, x, y, 6.6, i % 3, i); } return; } [[236, 90, 0], [251, 88, 1], [266, 87, 2], [281, 88, 0], [296, 91, 1], [311, 95, 2], [326, 100, 0]].forEach(([x, y, f], i) => { blatt(g, x + 6, y - 1, -.9 + i * .3, 9); blume(g, x, y, 6.6, f, i); }); },
    blumenkranz(g, z) {
      const K = z.sitz.kranz, bog = []; if (K) for (let i = 0; i <= 20; i++) bog.push(ring(K, PI - i * PI / 20).join(' '));
      const ast = K ? 'M' + bog.join('L') : 'M227 94C243 98 258 98 268 101C280 107 288 108 300 108C316 108 330 109 342 108';
      g.save(); g.translate(1, 4); strich(g, ast, 'rgba(12,6,4,.5)', 9); g.restore(); strich(g, ast, RAND, 6.4); strich(g, ast, '#4d7a2c', 3.8); strich(g, ast, '#8fbb4e', 1.2);
      const B = [[229, 94, 1, 7.5], [242, 97, 0, 8.5], [256, 98, 2, 8], [269, 101, 3, 9.5], [283, 106, 1, 8.5], [297, 108, 0, 9], [312, 107, 3, 9.5], [326, 108, 2, 8], [339, 107, 1, 7.5]];
      if (K) B.forEach((b, i) => { [b[0], b[1]] = ring(K, PI - i * PI / 8); });
      B.forEach(([x, y], i) => { blatt(g, x + 6, y + 4, .7 + i * .2, 10); blatt(g, x + 6, y - 5, -.8 - i * .1, 10); });
      B.forEach(([x, y, f, r], i) => blume(g, x, y, r, f, i * .7));
    },

    sonnenbrille(g, z) {
      const E = z.sitz.ohr ? z.orts(z.sitz.ohr) : [244, 130.3], arm = z.sitz.ohr ? `M283 139L${E[0] + 2} ${E[1] - .8}C${E[0] - 2} ${E[1] - 1.8} ${E[0] - 4} ${E[1] + .7} ${E[0] - 4} ${E[1] + 4.7}` : 'M283 139L262 133L246 129.5C242 128.5 240 131 240 135';
      g.save(); g.translate(1, 3.4); strich(g, arm, 'rgba(12,6,4,.5)', 7); g.restore(); strich(g, arm, RAND, 8); strich(g, arm, '#e23a6e', 5); g.save(); g.translate(0, -1.3); strich(g, `M281 138.6L${E[0] + 3} ${E[1] - .6}`, '#ffb3c8', 1.3); g.restore();
      schraube(g, E[0], E[1], 2);
      g.save(); g.transform(1, .05, -.16, .985, 308.5, 143);
      g.save(); g.translate(1.5, 4.5); g.globalAlpha = .5; g.fillStyle = '#05070a'; for (const s of [-1, 1]) { g.save(); g.translate(s * 15.2, 0); g.fill(herz(33)); g.restore(); } g.restore();
      strich(g, 'M-7 -5C-3 -9 3 -9 7 -5', RAND, 7); strich(g, 'M-7 -5C-3 -9 3 -9 7 -5', '#e23a6e', 4);
      for (const s of [-1, 1]) { g.save(); g.translate(s * 15.2, 0);
        form(g, herz(33), verlauf(g, -14, -14, 12, 14, ['#ff8fb0', '#ea3f74', '#a81c4c']), 2.6);
        const l = herz(23.5); g.fillStyle = verlauf(g, 0, -12, 0, 12, ['rgba(38,10,34,.93)', 'rgba(108,26,70,.86)', 'rgba(214,84,120,.72)']); g.fill(l); strich(g, l, RAND, 1.5);
        innen(g, l, () => { g.fillStyle = 'rgba(255,255,255,.34)'; g.fill(new Path2D('M-9 -12L-3 -12L-10 8L-14 4Z')); g.fillStyle = 'rgba(255,255,255,.2)'; g.fill(new Path2D('M1 -12L3.5 -12L-4 10L-6.5 9Z')); });
        strich(g, 'M-13.8 -7C-13 -11.5 -9 -13.5 -5 -11.5', 'rgba(255,235,242,.9)', 1.5); g.restore(); }
      g.restore();
      blech(g, 281.5, 138.6, 5.5, 7.5, .1); schraube(g, 281.5, 138.6, 1.6);
    },

    schleife(g, z) {
      const s = z.kopf; schatten(g, 306, 190, 34, 10, 0, .6);
      bei(g, 304, 191, .03, () => { g.scale(.86, .86);
        for (const [k, w] of [[-1, .28], [1, -.22]]) bei(g, k * 3, 3, w + s * 1.5, () => { const p = form(g, `M${-5} 0L${5} 0L${9} 30L${1} 25L${-8} 32Z`, verlauf(g, 0, 0, 0, 32, ['#9c1024', '#dc2440', '#b3162e']), 2.5); innen(g, p, () => { strich(g, 'M-1 2L-3 28', 'rgba(70,0,12,.5)', 2.4); strich(g, 'M2.5 4L5 26', 'rgba(255,170,180,.55)', 1.5); }); });
        for (const k of [-1, 1]) bei(g, 0, 0, s * .5 * k, () => { g.scale(k, 1);
          const p = form(g, 'M2 -5C12 -19 27 -22 35 -17C38 -7 38 7 34 15C25 18 12 12 2 5Z', verlauf(g, 0, -20, 6, 18, ['#ff6a7c', '#e32a45', '#a01127']), 2.6);
          innen(g, p, () => { g.fillStyle = 'rgba(88,0,16,.62)'; g.fill(new Path2D('M35 -17C31 -8 30 6 34 15C40 10 40 -10 35 -17Z')); strich(g, 'M5 -2C13 -8 20 -11 27 -11', 'rgba(90,0,14,.55)', 2.2); strich(g, 'M5 2C13 5 19 7 26 7', 'rgba(90,0,14,.55)', 2.2); strich(g, 'M11 -11C17 -16 24 -18 30 -16', 'rgba(255,225,228,.85)', 2); }); });
        const q = new Path2D(); q.roundRect(-7, -8, 14, 16, 5); form(g, q, verlauf(g, -6, -8, 6, 8, ['#ff8b98', '#d9213d', '#8e0e22']), 2.5); strich(g, 'M-2.5 -5L-3 5M2.5 -5L3 5', 'rgba(90,0,14,.5)', 1.3); strich(g, 'M-4.5 -5C-3 -6.4 0 -6.4 1 -6', 'rgba(255,235,238,.9)', 1.4);
      });
    },

    gloeckchen(g, z) {
      blech(g, 304, 186, 20, 7.5, .01); schraube(g, 297.5, 186, 1.9); schraube(g, 310.5, 186, 1.9);
      bei(g, 304, 190, z.kopf * 3.2 + .09 * Math.sin(z.t * .23), () => {
        strich(g, 'M0 0L0 9', RAND, 9); strich(g, 'M0 0L0 9', '#d0263f', 5.6); strich(g, 'M-1.5 0L-1.5 8', '#ff8a96', 1.2);
        strich(g, kreis(0, 11.5, 3.6), RAND, 5); strich(g, kreis(0, 11.5, 3.6), '#d9a02c', 2.4);
        const k = g.createRadialGradient(-6, 22, 1, 0, 28, 19); k.addColorStop(0, '#fffbd0'); k.addColorStop(.3, '#f9cc45'); k.addColorStop(.7, '#d1891b'); k.addColorStop(1, '#7c470c');
        const p = form(g, kreis(0, 29, 15.5), k, 2.7); innen(g, p, () => { strich(g, 'M-16 30C-8 34.5 8 34.5 16 30', '#7a4a10', 4.4); strich(g, 'M-16 28.8C-8 33.3 8 33.3 16 28.8', '#ffe58a', 1.5); g.fillStyle = '#1a0e08'; g.fill(new Path2D('M-1.5 36H1.5V45H-1.5Z')); g.fill(kreis(0, 37, 2.8)); });
        g.fillStyle = 'rgba(255,255,255,.85)'; g.fill(kreis(-6, 21.5, 3.4, 2, -.6)); });
    },

    schalVorn(g, z) {
      const K = z.sitz.kopfrand; if (!K) return; const q = new Path2D('M' + [[100, K[0][1]], ...K, [480, K.at(-1)[1]], [480, 436], [100, 436]].map((p) => z.orts(p).join(' ')).join('L') + 'Z'); g.clip(q); MAL.schal(g, { ...z, vorn: 1 });
    },
    schal(g, z) { if (z.sitz.kopfrand && !z.vorn) return;
      const F = ['#c92a3a', '#f6e6cc'], w = z.rumpf, a = Math.sin(z.t * .17), b = Math.sin(z.t * .17 - .9);
      schatten(g, 268, 207, 42, 11, .16, .6);
      const ende = (p, n, br) => { const e = band(g, p, br, n, F), [l, r] = e.kante; for (let i = 0; i <= 5; i++) { const x = l[0] + (r[0] - l[0]) * i / 5, y = l[1] + (r[1] - l[1]) * i / 5, d = `M${x} ${y}L${x + b * 1.3 + w * 8} ${y + 7}`; strich(g, d, RAND, 3.6); strich(g, d, i % 2 ? F[1] : F[0], 1.9); } };
      ende([[284, 203], [297, 216], [305 + a * 1.5 + w * 22, 232], [309 + b * 2.5 + w * 34, 247]], 5, 17);
      ende([[276, 204], [275, 222], [272 + a * 1.5 + w * 22, 240], [270 + b * 3 + w * 38, 260]], 7, 19);
      band(g, [z.vorn ? [253, 160] : [238, 160], z.vorn ? [246, 183] : [238, 183], [262, 197], [290, 201], [309, 196], [314, 178]], 22, 11, F);
      bei(g, 279, 203, .1, () => { const q = new Path2D(); q.roundRect(-11, -12, 22, 23, 8); form(g, q, verlauf(g, -8, -11, 8, 11, ['#e5485a', '#c12535', '#7f1220']), 2.6); innen(g, q, () => { for (let i = -2; i < 3; i++) strich(g, `M${i * 4.6} -12L${i * 4.6 + 2} 0L${i * 4.6} 12`, 'rgba(80,0,10,.38)', 1.2); }); });
    },

    stern(g) {
      g.save(); g.transform(.94, .24, -.1, .98, 302, 225); const d = (k) => { let s = 'M'; for (let i = 0; i < 10; i++) { const r = (i % 2 ? 8.8 : 19) * k, a = -PI / 2 + i * PI / 5; s += (i ? 'L' : '') + (r * Math.cos(a)) + ' ' + (r * Math.sin(a)); } return s + 'Z'; };
      g.save(); g.translate(2, 3.6); g.fillStyle = 'rgba(12,6,4,.55)'; g.fill(new Path2D(d(1.1))); g.restore();
      for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * 2 * PI / 5; form(g, kreis(19 * Math.cos(a), 19 * Math.sin(a), 3.2), '#e2a52c', 2.3); }
      form(g, d(1), '#f3bf3a', 2.6);
      for (let i = 0; i < 10; i++) { const p = (j) => { const r = j % 2 ? 8.8 : 19, a = -PI / 2 + j * PI / 5; return [r * Math.cos(a), r * Math.sin(a)]; }; g.fillStyle = ['#fff0a4', '#d3901f', '#f8cf52', '#a9690f', '#e0a12a', '#8f560c', '#c98a1c', '#e7ae32', '#ffe68a', '#f0bd3c'][i]; g.fill(new Path2D(`M0 0L${p(i)}L${p(i + 1)}Z`)); }
      for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * 2 * PI / 5; g.fillStyle = '#ffe48c'; g.fill(kreis(19 * Math.cos(a) - .6, 19 * Math.sin(a) - .8, 1.9)); }
      form(g, kreis(0, 0, 6.6), verlauf(g, -5, -5, 5, 5, ['#fff3b8', '#e8ae30', '#9a610f']), 1.8); schraube(g, 0, 0, 2.5); g.restore();
    },

    herzballon(g, z) {
      const tief = z.an.includes('wimpel');
      const X = (tief ? 62 : 92) + (tief ? 5 : 7) * Math.sin(z.t * .075) - z.rumpf * (tief ? 45 : 70), Y = (tief ? 132 : 70) + 2.5 * Math.sin(z.t * .11), n = .05 + .07 * Math.sin(z.t * .075 + .6) - z.rumpf * .6;
      const fx = X - Math.sin(n) * 30, fy = Y + 30, sch = `M119 203C${tief ? 112 : 127} ${tief ? 182 : 178} ${fx - (tief ? -6 : 5)} ${tief ? 184 : 146} ${fx} ${fy}`;
      schatten(g, 121, 203, 12, 10, 0, .6); blech(g, 119, 201, 15, 9, 0); schraube(g, 114.5, 201, 1.6); schraube(g, 123.5, 201, 1.6);
      strich(g, kreis(119, 206, 4), RAND, 4.6); strich(g, kreis(119, 206, 4), '#cdbfae', 2.1);
      strich(g, 'M119 203C113 211 113 219 116 225M119 203C125 211 126 216 125 221', RAND, 2.8); strich(g, 'M119 203C113 211 113 219 116 225M119 203C125 211 126 216 125 221', '#f3e3c4', 1.3);
      strich(g, sch, RAND, 3); strich(g, sch, '#f3e3c4', 1.4); form(g, kreis(119, 203, 2.4), '#f3e3c4', 1.6);
      bei(g, X, Y, n, () => { form(g, 'M0 26L-4.5 33C-1 32 1 32 4.5 33Z', '#b3142f', 2.3);
        const k = g.createRadialGradient(-10, -12, 2, 0, 0, 36); k.addColorStop(0, '#ff9aa4'); k.addColorStop(.35, '#f0334c'); k.addColorStop(.8, '#bf1630'); k.addColorStop(1, '#7c0a1d');
        const p = form(g, herz(56), k, 2.7); innen(g, p, () => { strich(g, 'M25 -12C26 4 12 16 0 25', 'rgba(255,150,160,.45)', 3); }); g.fillStyle = 'rgba(255,255,255,.85)'; g.fill(kreis(-15, -13, 6, 3.2, -.75)); g.fill(kreis(-20.5, -5.5, 1.7)); });
    },

    blume(g, z) {
      const x = 185, y = 382, R = 18.5, p = kreis(x, y, R);
      g.save(); g.translate(1, 1.6); g.fillStyle = 'rgba(12,6,4,.5)'; g.fill(kreis(x, y, R + 1)); g.restore();
      form(g, p, '#3d83b8', 2.2);
      innen(g, p, () => {
        strich(g, kreis(x, y, R - 1.4), '#f4ecdb', 2.8);
        for (let i = 0; i < 10; i++) bei(g, x, y, i * PI / 5, () => { const b = new Path2D('M0 -3C-5 -7 -4.6 -14.5 0 -15C4.6 -14.5 5 -7 0 -3Z'); g.fillStyle = '#fffaf0'; g.fill(b); strich(g, b, '#8d96a0', .9); });
        g.fillStyle = '#f5b82c'; g.fill(kreis(x, y, 5.4)); strich(g, kreis(x, y, 5.4), '#8f5a10', 1.1); g.fillStyle = '#ffe27a'; g.fill(kreis(x - 1.4, y - 1.6, 2));
        if (z.bild) { g.globalCompositeOperation = 'multiply'; g.globalAlpha = .3; const [a, b] = z.orts([0, 0]), [c, d] = z.orts([482, 436]); g.drawImage(z.bild, a, b, c - a, d - b); }
      });
      form(g, `M${x + 8} ${y + 17}C${x + 10} ${y + 10} ${x + 14} ${y + 7} ${x + 18} ${y + 6}C${x + 16} ${y + 12} ${x + 13} ${y + 15} ${x + 8} ${y + 17}Z`, verlauf(g, x + 9, y + 9, x + 16, y + 16, ['#fffdf4', '#b9b09f']), 1.5);
    },
  };
  const ring = ([x, y, R, r, w], a) => { const u = R * Math.cos(a), v = r * Math.sin(a); return [x + u * Math.cos(w) - v * Math.sin(w), y + u * Math.sin(w) + v * Math.cos(w)]; };
  function blatt(g, x, y, w, l) { bei(g, x, y, w, () => { form(g, `M0 0C${l * .3} ${-l * .42} ${l * .8} ${-l * .3} ${l} 0C${l * .8} ${l * .3} ${l * .3} ${l * .42} 0 0Z`, verlauf(g, 0, -3, 0, 3, ['#9ecb55', '#4e7f2b']), 1.8); strich(g, `M1 0L${l * .8} 0`, 'rgba(25,50,10,.6)', .8); }); }
  function blume(g, x, y, r, art, w) {
    const F = [['#ff86a8', '#d83f70', '#ffe07a'], ['#fffaf0', '#cfc3b4', '#f5b82c'], ['#ffd34d', '#dd8f1c', '#8a4a12'], ['#f2405f', '#a31433', '#ff9aa8']][art];
    bei(g, x, y, w, () => {
      if (art === 3) { form(g, kreis(0, 0, r), verlauf(g, -r, -r, r, r, [F[2], F[0], F[1]]), 2); for (let i = 0; i < 3; i++) { const q = new Path2D(); q.arc(0, 0, r * (.75 - i * .24), i * 2, i * 2 + 4.3); strich(g, q, i % 2 ? '#ffb3bd' : '#8e0f2b', 1.3); } return; }
      const q = new Path2D(); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; q.ellipse(Math.cos(a) * r * .58, Math.sin(a) * r * .58, r * .5, r * .42, a, 0, 2 * PI); q.closePath(); }
      form(g, q, null, 3.6); for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5, b = kreis(Math.cos(a) * r * .56, Math.sin(a) * r * .56, r * .5, r * .42, a); g.fillStyle = verlauf(g, 0, 0, Math.cos(a) * r, Math.sin(a) * r, [F[1], F[0]]); g.fill(b); strich(g, b, 'rgba(60,20,20,.3)', .7); }
      form(g, kreis(0, 0, r * .27), F[2], 1.1);
    });
  }

  const EBENE = { wanne: ['blume'], rumpf: ['stern', 'herzballon', 'schal'], hinten: ['kranzHinten'], kopf: ['schalVorn', 'blumenkranz', 'huetchen', 'krone', 'katzenohren', 'sonnenbrille', 'gloeckchen', 'schleife', 'wimpel'] };
  const AN = { kranzHinten: 'blumenkranz', schalVorn: 'schal' };
  const FED = { kopf: { x: 0, v: 0, a: 0 }, rumpf: { x: 0, v: 0, a: 0 } }; let T0 = 0;
  function schwingen(t, lage) { const dt = Math.min(6, Math.max(0, t - T0)); T0 = t; for (const k in FED) { const f = FED[k]; f.v -= (lage[k] - f.a) * .9; f.a = lage[k]; for (let r = dt; r > 1e-6; r -= .25) { const h = Math.min(.25, r); f.v += (-f.x * .16 - f.v * .16) * h; f.x = Math.max(-.2, Math.min(.2, f.x + f.v * h)); } } }
  function ebene(g, name, an, z) {
    const sitz = SITZ[z.evo]; if (!sitz) return;
    for (const n of EBENE[name]) {
      const teil = AN[n] || n; if (!an.includes(teil)) continue;
      const von = VON[teil] || TEILE[teil].ort, [x, y, k = 1, w = 0] = sitz[STELLE[teil]] || von, c = Math.cos(w), s = Math.sin(w);
      const orts = ([a, b]) => { const p = a - x, q = b - y; return [von[0] + (p * c + q * s) / k, von[1] + (q * c - p * s) / k]; };
      g.save(); g.translate(x, y); g.rotate(w); g.scale(k, k); g.translate(-von[0], -von[1]);
      MAL[n](g, { ...z, antenne: z.evo === 'evo1' ? z.antenne : 0, an, sitz, orts, kopf: FED.kopf.x, rumpf: FED.rumpf.x }); g.restore();
    }
  }
  function bild(c, id) {
    const t = document.createElement('canvas'), g = t.getContext('2d', { willReadFrequently: true }); t.width = 482; t.height = 436;
    for (const e of ['hinten', 'wanne', 'rumpf', 'kopf']) for (const n of EBENE[e]) if ((AN[n] || n) === id) { g.save(); MAL[n](g, { t: 0, antenne: 0, kopf: 0, rumpf: 0, evo: 'evo1', an: [id], sitz: {}, orts: (p) => p }); g.restore(); }
    const d = g.getImageData(0, 0, 482, 436).data; let l = 482, r = 0, o = 436, u = 0;
    for (let i = 3, n = 0; i < d.length; i += 4, n++) if (d[i] > 40) { const x = n % 482, y = n / 482 | 0; l = Math.min(l, x); r = Math.max(r, x); o = Math.min(o, y); u = Math.max(u, y); }
    const b = r - l + 1, h = u - o + 1, k = Math.min(c.width / b, c.height / h);
    c.getContext('2d').drawImage(t, l, o, b, h, (c.width - b * k) / 2, (c.height - h * k) / 2, b * k, h * k);
  }
  window.SCHMUCK = { TEILE, SITZ, ebene, schwingen, bild };
})();
