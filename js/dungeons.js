
export function dungeonSystem(api) {
  const d = () => api.daten();
  const s = () => api.seite().dungeons;

  const faktor = (stufe) => Math.pow(d().stufenFaktor, stufe - 1);
  const stufe = (zId) => s().stufe[zId] || 1;

  function schaffbar(zId, st) {
    const basis = api.gegnerBasis(zId);
    const leben = basis.leben * d().gegner.lebenFaktor * faktor(st);
    const schaden = basis.schaden * d().gegner.schadenFaktor * faktor(st);
    const spieler = api.spieler();
    const runden = Math.ceil(leben / spieler.schaden);
    return (runden - 1) * schaden < spieler.leben;
  }

  const menge = (st) => (3 + (st % d().meilensteinAlle === 0 ? d().meilensteinTeile : 0)) * (api.bauplanMal?.() ?? 1) + api.teilGlueck();
  const sicher = (x) => Math.floor(x + 1e-9);
  const lohn = (st) => sicher(menge(st));
  function belohnen(zId, st) {
    const x = menge(st), n = sicher(x);
    return { teile: n + (Math.random() < x - n ? 1 : 0) };
  }

  const gratis = () => api.gratis();
  const schluessel = () => gratis().frei + s().schluessel;
  const verbrauchen = () => (gratis().frei > 0 ? (gratis().frei -= 1) : (s().schluessel -= 1));

  function kampfWerte(zId) {
    const basis = api.gegnerBasis(zId), f = faktor(stufe(zId)), k = d().kampf || {};
    const i = d().sets?.findIndex((x) => x.zeitalter === zId), mal = (x) => (Array.isArray(x) ? x[i] : x) || 1;
    return {
      leben: basis.leben * d().gegner.lebenFaktor * f * mal(k.lebenMal),
      schaden: basis.schaden * d().gegner.schadenFaktor * f * mal(k.schadenMal),
    };
  }
  function sieg(zId) {
    if (schluessel() <= 0) return null;
    const st = stufe(zId);
    verbrauchen();
    s().stufe[zId] = st + 1;
    return { sieg: true, stufe: st, ...belohnen(zId, st) };
  }

  return {
    stufe,
    lohn,
    kampfWerte,
    sieg,
    schluessel,
    schluesselPlatz: () => Math.max(0, d().schluesselMax + (api.schluesselPlus ? api.schluesselPlus() : 0) - s().schluessel),
    schluesselGeben(n) {
      s().schluessel = Math.min(d().schluesselMax + (api.schluesselPlus ? api.schluesselPlus() : 0), s().schluessel + n);
    },
    kaempfen(zId) {
      if (schluessel() <= 0) return { text: "Kein Schlüssel. Um 0:00 Uhr gibt es 3 neue." };
      const st = stufe(zId);
      if (schaffbar(zId, st)) {
        return sieg(zId);
      }
      return { text: "Stufe " + st + " war zu stark. Der Schlüssel bleibt dir. " + (st > 1 ? "Stufe " + (st - 1) + " geht mit Auto." : "Rüste erst auf.") };
    },
    autoClear(zId) {
      const st = stufe(zId) - 1;
      if (st < 1 || schluessel() <= 0) return null;
      verbrauchen();
      return { sieg: true, auto: true, stufe: st, ...belohnen(zId, st) };
    },
  };
}
