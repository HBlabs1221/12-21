
export function teileSystem(api) {
  const d = () => api.daten();
  const st = () => {
    const g = api.stand().gemeinsam;
    if (!g.teile || typeof g.teile !== "object") g.teile = {};
    const t = g.teile;
    if (!t.sterne) t.sterne = {};
    if (!t.stufe) {
      t.stufe = {};
      for (const [id, l] of Object.entries(t.anzahl || {})) {
        const q = Array.isArray(l) ? l.slice(0, 12).findLastIndex((n) => n > 0) : -1;
        if (q >= 0) t.stufe[id] = q * 12 + 11;
      }
    }
    if (!t.plan) t.plan = {};
    return t;
  };
  const alle = () => [...d().zeitmaschine.map((t, nr) => ({ ...t, nr, gruppe: "zeit" })), ...d().mining.map((t) => ({ ...t, gruppe: "mining" }))].filter((t) => !t.aus);
  const stufe = (id) => Math.min(143, Math.floor(st().stufe[id] ?? -1));
  const besteQ = (id) => Math.floor(stufe(id) / 12);
  const level = (id) => (stufe(id) < 0 ? 0 : (stufe(id) % 12) + 1);
  const sterne = (id) => Math.max(0, Math.min(5, st().sterne[id] || 0));
  const fertig = (id) => stufe(id) >= 143;
  const fehltPlan = (id) => stufe(id) < 0 || (level(id) === 12 && !fertig(id) && !st().plan[id]);
  const prozent = (id, mehr = 0) => {
    if (stufe(id) < 0) return 0;
    const p = d().teileProzent, s = Math.min(143, stufe(id) + mehr), q = Math.floor(s / 12), vor = q ? p[q - 1] : 0;
    return (vor + ((p[q] - vor) * ((s % 12) + 1)) / 12) * (1 + 0.1 * sterne(id));
  };
  const kosten = (id) => d().teileKosten[Math.floor((stufe(id) + 1) / 12)];
  const baubar = (id) => !fehltPlan(id) && !fertig(id) && api.guthaben() >= kosten(id);
  return {
    alle,
    besteQ,
    level,
    sterne,
    prozent,
    fertig,
    fehltPlan,
    kosten,
    baubar,
    bonus(wirkung) {
      let s = 0;
      for (const t of alle()) if (t.wirkung === wirkung) s += prozent(t.id) / 100;
      return s;
    },
    suche: (zeitalter) => alle().filter((t) => zeitalter >= d().teileAb[t.gruppe] && fehltPlan(t.id)).map((t) => t.id),
    alleDa: () => alle().every((t) => besteQ(t.id) >= 11),
    bauplan(id) {
      if (stufe(id) < 0) st().stufe[id] = 0;
      else st().plan[id] = true;
    },
    ausbauen(id) {
      if (fehltPlan(id) || fertig(id) || api.belegt?.("teile", id) || !api.bezahlen(kosten(id))) return false;
      if (api.starten) return api.starten("teile", id, stufe(id)), true;
      if (level(id) === 12) delete st().plan[id];
      st().stufe[id] = stufe(id) + 1;
      return true;
    },
  };
}
