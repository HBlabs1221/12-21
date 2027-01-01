window.ANIM = ({ haltung: haltung0, foeW: foeW0, GD, FIM, ss }) => {
  const MITTE = {};
  const fussMitte = (f, o) => {
    const k = f.za + '|' + f.s;
    if (k in MITTE) return MITTE[k];
    if (!FIM[f.za].naturalWidth) return 0;
    const h = Math.ceil(o.h * .12), c = document.createElement('canvas');
    c.width = o.w; c.height = h;
    const g = c.getContext('2d');
    g.drawImage(FIM[f.za], o.x, o.h - h, o.w, h, 0, 0, o.w, h);
    const d = g.getImageData(0, 0, o.w, h).data;
    let sum = 0, n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 128) { sum += (i >> 2) % o.w; n++; }
    return (MITTE[k] = n ? o.ox + sum / n : 0);
  };
  const SCHLAG = { '1a': [22, 1.3], '1b': [14, 6], '1f': [22, 1.3], '1g': [14, 6], '2e': [17, 4.6], '3b': [20, 1.5], '3e': [20, 1.5], '3g': [20, 1.5], '4a': [20, 1.5], '4f': [20, 1.5], '5b': [22, 1.2], '5e': [22, 1.2], '5g': [22, 1.2], '9e': [17, 4.6], '10b': [20, 1.9], '10g': [20, 1.9] };
  const haltung = (f) => {
    const h = haltung0(f), o = GD[f.za][f.s];
    if ((f.s === 0 || f.s === 3) && !(o.L && o.L.length)) h.fuss = fussMitte(f, o);
    if (f.s === 2 && SCHLAG[f.za]) h.F = SCHLAG[f.za][0] * Math.sin(f.t * SCHLAG[f.za][1]);
    return h;
  };
  const foeW = (h, x, y) => {
    const q = foeW0(h, x, y);
    if (h.fuss === undefined) return q;
    const g = ss(-h.H * .4, -h.H * .05, y);
    if (!g) return q;
    const r = ss(-h.b * .12, h.b * .12, x - h.fuss), s = Math.sin(h.p), c = Math.cos(h.p);
    const weit = h.H * (h.s === 3 ? .05 : .075), hoch = h.H * (h.s === 3 ? .045 : .07);
    q[0] += g * h.w * weit * c * (1 - 2 * r);
    q[1] -= g * g * h.w * hoch * ((1 - r) * Math.max(0, s) + r * Math.max(0, -s));
    return q;
  };
  return { haltung, foeW };
};
