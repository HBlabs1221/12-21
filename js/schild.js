export const SCHILD_STUFEN = 12;
export const schildPruefen = (roh) => Math.min(SCHILD_STUFEN, Math.max(0, Math.floor(Number(roh)) || 0));

export function schildSystem(api) {
  const n = () => api.stufe(), d = () => api.daten();
  const ab = () => d().abZeitalter[n()];
  const system = {
    stufe: n,
    fertig: () => n() >= SCHILD_STUFEN,
    hatPlan: () => api.hoechstes() >= d().abZeitalter[0],
    ab,
    abStufe: (i) => d().abZeitalter[i],
    preis: (mehr = 0) => d().preise[n() + mehr] || 0,
    grenze: () => (system.hatPlan() ? d().abZeitalter.slice(n(), SCHILD_STUFEN).filter((z) => api.hoechstes() >= z).length : 0),
    anteil: (stufe = n()) => (stufe > 0 ? d().anteile[stufe - 1] : 0),
    offen: () => !system.fertig() && api.hoechstes() >= ab(),
    baubar: () => system.offen() && api.guthaben() >= system.preis(),
    kaufen(menge = 1) {
      if (api.belegt?.() || !system.offen()) return false;
      let k = 0;
      while (k < Math.min(menge, system.grenze()) && api.bezahlen(system.preis(k))) k++;
      if (!k) return false;
      api.starten ? api.starten(0, k, n()) : api.setzen(n() + k);
      return true;
    },
    werte: () => ({ stufe: n(), anteil: system.anteil(), warten: d().wartenSekunden, laden: d().ladenSekunden * (1 - (api.schneller?.() || 0)) }),
  };
  return system;
}
