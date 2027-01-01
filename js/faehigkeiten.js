export const ANZAHL = 24;
export const LETZTE = 143;
const ganz = (x, min) => Math.max(min, Math.floor(Number(x)) || 0);

const gemerkt = (r, feld) => {
  const l = Object.entries(r[feld] && typeof r[feld] === "object" ? r[feld] : {}).filter(([, v]) => Number(v) >= 0).map(([k, v]) => [k, Number(v)]);
  return l.length ? { [feld]: Object.fromEntries(l) } : {};
};

export function raketenPruefen(r) {
  if (!r || !Array.isArray(r.stufe)) return null;
  const stufe = Array.from({ length: ANZAHL }, (_, i) => (Number(r.stufe[i]) >= 0 ? Math.min(LETZTE, ganz(r.stufe[i], 0)) : -1));
  stufe[0] = Math.max(0, stufe[0]);
  return { stufe, an: [...new Set(Array.isArray(r.an) ? r.an : [])].filter((i) => stufe[i] >= 0), plaetze: ganz(r.plaetze, 0), frei: ganz("frei" in r ? r.frei : r.plaetze, 1), bonus: Math.max(1, Number(r.bonus) || 1), werkstatt: Math.min(12, ganz(r.werkstatt, 0)), ...gemerkt(r, "vorrat"), ...gemerkt(r, "bau") };
}

export function faehigkeitenSystem(api) {
  const d = () => api.daten();
  const f = () => api.seite().faehigkeiten;
  const offen = (liste) => liste.filter((ab) => api.level() >= ab).length;
  const plaetze = () => Math.min(d().plaetzeAngriff.length + 1, Math.max(r().frei, 1 + api.angriffPlaetze()));
  const paar = (i) => (i < 12 ? i + 12 : i - 12);
  const passivWert = (s) => (s < 0 ? 0 : d().passivStart + d().passivJeLevel * s);
  const kraft = (i, stufe, mitPassiv = true) => {
    const a = d().aktiv[i];
    return ((a.wert * (1 + (a.flaeche || 0) * 0.4)) / a.abklingen) * d().wachstum ** stufe[i] * (mitPassiv ? 1 + passivWert(stufe[i + 12]) : 1);
  };
  const beste = (stufe, n) => [...Array(12).keys()].filter((i) => stufe[i] >= 0).sort((a, b) => kraft(b, stufe) - kraft(a, stufe)).slice(0, n);

  function umrechnen(x) {
    const alt = d().alt, frei = Math.max(1, offen(alt.plaetzeBisV147)), stufe = Array(ANZAHL).fill(-1), vorlage = (e) => alt.liste.find((v) => v.id === e.id);
    const q = (e) => (Number.isFinite(e.q) ? e.q : vorlage(e).seltenheit);
    stufe[0] = 0;
    const da = (x.sammlung || []).filter(vorlage);
    for (const e of da) stufe[vorlage(e).ziel] = stufe[vorlage(e).ziel + 12] = 0;
    let schaden = 0, flaeche = 0, mehr = 0;
    for (const key of (x.ausgeruestet || []).slice(0, offen(alt.plaetzeAbLevel))) {
      const e = da.find((y) => key === y.id + "@" + q(y) || key === y.id);
      if (!e) continue;
      const v = vorlage(e), k = v.wert * (1 + (e.level - 1) * alt.levelBonus) * (1 + e.sterne * alt.sternBonus) * (1 + alt.qualitaetBonus * q(e));
      if (v.art === "schaden") schaden += k / v.abklingen;
      if (v.art === "flaeche") flaeche += k;
      if (v.art === "staerke") mehr += (k * v.dauer) / v.abklingen;
    }
    const soll = alt.kraftMal * (schaden + Math.min(1, flaeche) * 0.4) * (1 + mehr);
    const summe = (an) => an.reduce((s, i) => s + kraft(i, stufe), 0);
    let an = beste(stufe, frei);
    for (;;) {
      if (summe(an) >= soll) break;
      const l = an.flatMap((i) => [i, i + 12]).filter((i) => stufe[i] >= 0 && stufe[i] < LETZTE).sort((a, b) => stufe[a] - stufe[b]);
      if (!l.length) break;
      stufe[l[0]] += 1;
      an = beste(stufe, frei);
    }
    return { stufe, an: an.concat(an.map((i) => i + 12).filter((i) => stufe[i] >= 0)), plaetze: frei, frei, bonus: 1, werkstatt: 0 };
  }
  const r = () => f().raketen || (f().raketen = umrechnen(f()));
  const aktive = () => r().an.filter((i) => i < 12).slice(0, plaetze());
  const passive = () => r().an.filter((i) => i >= 12).slice(0, plaetze());
  const passivAn = (i) => (passive().includes(i + 12) ? passivWert(r().stufe[i + 12]) : 0);
  const voll = (i) => r().stufe[i] % 12 === 11;
  const nebenwert = (a, s) => a.von + ((a.bis - a.von) * s) / LETZTE;
  const salve = (i) => d().aktiv[i].wert * d().wachstum ** r().stufe[i] * (1 + passivAn(i));
  const levelKosten = (i) => d().kosten[Math.floor(r().stufe[i] / 12)];

  function fuellen() {
    const x = r(), n = plaetze();
    for (const i of beste(x.stufe, 12)) if (aktive().length < n && !x.an.includes(i)) x.an.push(i);
    for (const i of aktive()) if (passive().length < n && x.stufe[i + 12] >= 0 && !x.an.includes(i + 12)) x.an.push(i + 12);
    x.plaetze = n;
  }

  const vorrat = () => (r().vorrat ||= {}), bau = () => (r().bau ||= {});
  let letzte = {}, bis = {}, staerke = {}, brennt = [], zeit = 0;
  const PAUSE = 2;
  const FLUG = 3.15;
  const ABSTAND = 1.5;
  const BAU_MIN = 12;
  const BAU_WARTEN = 44;
  const JE = BAU_WARTEN / 300;
  let flug = [];
  let letzteRakete = -ABSTAND, gebaut = 0;
  const werk = () => r().werkstatt || 0;
  const plaetzeLager = () => 1 + Math.floor(werk() / 6) + (api.lagerPlus?.() || 0);
  const bauMax = () => Math.min(12, Math.max(1, api.hoechstes?.() ?? 12));
  const imBau = () => feuernd().filter((i) => lager(i) < plaetzeLager()).sort((a, b) => lager(a) - lager(b) || (bau()[b] || 0) - (bau()[a] || 0)).slice(0, bauMax());
  const fusion = (i) => (d().fusion || []).find((f) => f.paar.includes(i) && f.paar.every((k) => aktive().includes(k))) || null;
  const feuernd = () => aktive().filter((i) => (fusion(i)?.paar[0] ?? i) === i);
  const bauRoh = (i) => (fusion(i) || d().aktiv[i]).abklingen * (1 - 0.03 * werk());
  const bauzeit = () => BAU_WARTEN * (1 + 0.03 * (12 - werk()));
  const schub = (i) => (takt(i) * Math.max(bauRoh(i), BAU_MIN)) / bauRoh(i);
  const lager = (i) => Math.min(plaetzeLager(), vorrat()[i] ?? plaetzeLager());
  const takt = (i) => (api.takt ? api.takt(d().aktiv[i].wert ? "schaden" : "") : 1);
  const an = (art) => zeit < (bis[art] || 0);
  const mark = () => (an("mark") ? 1 + staerke.mark : 1);

  function bauen(dran, sekunden) {
    for (const i of dran) {
      let n = lager(i);
      bau()[i] = (bau()[i] || 0) + sekunden;
      while (n < plaetzeLager() && bau()[i] >= bauzeit(i) - 1e-9) (bau()[i] -= bauzeit(i)), n++, gebaut++;
      if (n >= plaetzeLager()) bau()[i] = 0;
      vorrat()[i] = n;
    }
  }

  function starten(i, kampf, ziele) {
    const f = fusion(i), teile = f ? f.paar : [i], a = f ? { ...f, id: d().aktiv[i].id } : d().aktiv[i];
    const mittel = (wert) => teile.reduce((x, k) => x + wert(k), 0) / teile.length;
    const s = Math.round(mittel((k) => r().stufe[k])), dauer = api.dauer ? api.dauer() : 1;
    const liste = a.schwach ? [...ziele].sort((x, y) => x.leben - y.leben) : ziele, z = liste[0];
    const schlag = (m, ziel, haupt) => flug.push({ t: zeit + (api.flug ?? FLUG), m, id: a.id, brennt: a.brennt, g: ziel, haupt });
    for (let n = f ? 2 : 1; n > 0; n--) {
      if (a.wert) {
        const staerkeSalve = f ? f.wert * d().wachstum ** s * (1 + mittel(passivAn)) : salve(i);
        const m = api.grundSchaden() * staerkeSalve * JE * schub(i) * mark() * (a.gross && (z.boss || z.zwischen || z.typ === "elite") ? 1 + a.gross : 1);
        kampf.zeigen("zauber", a.id);
        schlag(m, z, true);
        if (a.flaeche) for (const g of liste.slice(1, 1 + (a.hoechstens || Infinity))) schlag(m * a.flaeche, g);
        for (const g of liste.slice(1, 1 + (a.spruenge || 0))) schlag(m / 2, g);
      }
      for (const k of teile) {
        const art = d().aktiv[k].art, x = d().aktiv[k];
        if (art === "heil") kampf.heilen(nebenwert(x, s) * JE * (1 + passivAn(k)), "heilung", x.id);
        else if (art) {
          staerke[art] = nebenwert(x, s);
          bis[art] = zeit + (art === "stoer" ? staerke.stoer * (z.boss ? 0.5 : 1) : x.dauer * dauer);
          if (art === "frost" && f) bis.frost += nebenwert(d().aktiv[f.paar[1]], s) * (z.boss ? 0.5 : 1);
          if (art === "mark") kampf.zeigen("staerke", x.id);
        }
      }
    }
  }

  function einschlagen(kampf) {
    if (!flug.length) return;
    flug = flug.filter((f) => {
      if (f.t > zeit + 1e-9) return true;
      const da = kampf.ziele(), da1 = da.includes(f.g) ? f.g : f.haupt ? da[0] : null;
      if (!da1) return f.haupt && zeit < f.t + 3;
      if (!f.brennt) kampf.treffen(f.m, f.id, da1, "mitSchlag");
      else brennt.push({ g: da1, rest: f.brennt, jeSekunde: f.m / f.brennt });
      return false;
    });
  }

  return {
    plaetze,
    voll,
    levelKosten,
    aktive,
    raketen: r,
    suche(za) {
      const s = r().stufe;
      const platz = s.slice(0, 12).filter((x) => x >= 0).length < Math.max(za, api.hoechstes?.() || 0);
      return s.flatMap((x, i) => {
        if (x >= 0) return voll(i) && x < LETZTE ? [i] : [];
        return i < 12 ? (platz && za >= (d().aktiv[i].abZeitalter || 1) ? [i] : []) : s[i - 12] >= 0 ? [i] : [];
      });
    },
    alleDa: () => r().stufe.every((x) => x >= LETZTE),
    bauplan(i) {
      const neu = r().stufe[i] < 0;
      r().stufe[i] += 1;
      if (neu) fuellen();
    },
    schrittPlaetze: () => void (r().plaetze !== plaetze() && fuellen()),
    werte(i) {
      const s = r().stufe[i], a = d().aktiv[i % 12], q = Math.max(0, Math.floor(s / 12)), prozent = (x) => (x * 100).toFixed(1).replace(".", ",") + " %";
      const neben = { frost: (s) => prozent(nebenwert(a, s)) + " langsamer", nebel: (s) => prozent(nebenwert(a, s)) + " schwächer", stoer: (s) => nebenwert(a, s).toFixed(1).replace(".", ",") + " Sek.", heil: (s) => prozent(nebenwert(a, s) * JE * (1 + passivAn(i))) + " Leben", mark: (s) => prozent(nebenwert(a, s)) + " mehr Schaden" };
      const wirkungBei = (s) => (i >= 12 ? "+" + prozent(passivWert(s)) : [a.wert && "Schaden ×" + (a.wert * JE * d().wachstum ** s * (1 + passivAn(i)) * schub(i)).toFixed(2).replace(".", ","), a.art && neben[a.art](s)].filter(Boolean).join(", "));
      return {
        nr: i,
        sorte: i < 12 ? a.sorte || "" : "",
        fusionNr: i < 12 && fusion(i) ? d().fusion.indexOf(fusion(i)) + 1 : 0,
        fusion: i < 12 ? (d().fusion || []).filter((f) => f.paar.includes(i)).map((f) => ({ name: f.name, text: f.text, mit: d().aktiv[f.paar.find((k) => k !== i)].name, aktiv: !!fusion(i) }))[0] : null,
        id: a.id,
        bild: a.bild,
        passiv: i >= 12,
        name: i < 12 ? a.name : d().passiv[i - 12],
        text: i < 12 ? a.text : a.wert ? "Verstärkung für " + a.name + ": mehr Schaden. Wirkt nur, wenn sie angelegt ist." : "Verstärkung für " + a.name + ": mehr Reparatur. Wirkt nur, wenn sie angelegt ist.",
        wirkung: s < 0 ? "" : wirkungBei(s),
        naechste: s < 0 || s >= LETZTE ? "" : wirkungBei(s + 1),
        abklingen: i < 12 ? Math.round(bauzeit(i)) : 0,
        abZeitalter: a.abZeitalter || 1,
        gefunden: s >= 0,
        rang: q,
        seltenheit: api.seltenheiten()[q],
        level: s < 0 ? 0 : (s % 12) + 1,
        wartet: s >= 0 && s < LETZTE && voll(i),
        angelegt: (i < 12 ? aktive() : passive()).includes(i),
      };
    },
    zuwachs(i) {
      const s = r().stufe, n = i % 12;
      if (!d().aktiv[n].wert) return 0;
      const neu = [...s];
      neu[i]++;
      return kraft(n, neu) - kraft(n, s);
    },
    staerkste: () => beste(r().stufe, 12).find((i) => d().aktiv[i].wert),
    fusionen: () => (d().fusion || []).map((f, i) => ({ nr: i + 1, name: f.name, text: f.text, paar: f.paar.map((k) => d().aktiv[k].name), aktiv: f.paar.every((k) => aktive().includes(k)), ohnePlan: f.paar.filter((k) => r().stufe[k] < 0).map((k) => d().aktiv[k].name), ab: f.paar.filter((k) => !aktive().includes(k)).map((k) => d().aktiv[k].name) })),
    kampfArt: () => d().aktiv.map((_, i) => ({ mit: fusion(i)?.paar.find((k) => k !== i) ?? -1, plus: passive().includes(i + 12) })),
    levelKaufen(i, n = 1) {
      if (api.belegt?.("rakete")) return 0;
      let k = 0;
      while (k < n && r().stufe[i] >= 0 && !voll(i) && api.bezahlen(levelKosten(i))) {
        if (api.starten) return api.starten("rakete", i, r().stufe[i]), 1;
        r().stufe[i] += 1;
        k++;
      }
      return k;
    },
    ausruesten(i) {
      if (r().stufe[i] < 0) return false;
      const n = i % 12, rest = r().an.filter((x) => x % 12 !== n);
      const raketen = rest.filter((x) => x < 12);
      const weg = raketen.length >= plaetze() ? raketen[0] : -1;
      const vorher = fusion(n);
      r().an = rest.filter((x) => x % 12 !== weg).concat([n, n + 12].filter((x) => r().stufe[x] >= 0));
      const f = fusion(n);
      if (f && !vorher) globalThis.dispatchEvent?.(new CustomEvent("fusion", { detail: { nr: d().fusion.indexOf(f) + 1, paar: f.paar, name: f.name } }));
      return true;
    },
    belegung: () => [...r().an],
    belegen(liste) {
      const gut = [...new Set(liste)].filter((i) => r().stufe[i] >= 0);
      if (gut.length) r().an = gut;
      return gut.length > 0;
    },
    ablegen(i) {
      r().an = r().an.filter((x) => x !== i && x !== paar(i));
    },
    kampfStart() {
      letzte = {};
      bis = {};
      brennt = [];
      flug = [];
      zeit = 0;
      letzteRakete = -ABSTAND;
    },
    schritt(sekunden, kampf) {
      zeit += sekunden;
      for (const b of brennt) {
        kampf.treffen(b.jeSekunde * Math.min(b.rest, sekunden), "brand", b.g, "");
        b.rest -= sekunden;
      }
      brennt = brennt.filter((b) => b.rest > 1e-9 && b.g.leben > 0);
      einschlagen(kampf);
      bauen(imBau(), sekunden);
      for (const i of feuernd()) {
        const n = (vorrat()[i] = lager(i));
        if (!n || zeit - (letzte[i] ?? -PAUSE) < PAUSE - 1e-9 || zeit - letzteRakete < ABSTAND - 1e-9) continue;
        const ziele = kampf.ziele(), arten = (fusion(i)?.paar || [i]).map((k) => d().aktiv[k].art).filter(Boolean);
        if (!ziele.length) continue;
        const laeuft = arten.filter((x) => x !== "heil");
        if (laeuft.length ? laeuft.some(an) : arten.length && kampf.voll?.()) continue;
        if (d().aktiv[i].wert && ziele.reduce((s, g) => s + g.leben, 0) - flug.reduce((s, f) => s + f.m, 0) <= api.grundSchaden()) continue;
        vorrat()[i] = n - 1;
        letzte[i] = letzteRakete = zeit;
        starten(i, kampf, ziele);
      }
    },
    rest(i) {
      const n = lager(i), offen = n ? 0 : Math.max(0, bauzeit(i) - (bau()[i] || 0));
      return { sekunden: offen, anteil: offen / bauzeit(i), vorrat: n, lager: plaetzeLager() };
    },
    nachholen(sekunden) {
      const vorher = gebaut;
      for (let offen = sekunden, dran; offen > 1e-9 && (dran = imBau()).length; ) {
        const s = Math.min(offen, Math.max(0.01, Math.min(...dran.map((i) => bauzeit(i) - (bau()[i] || 0)))));
        bauen(dran, s);
        offen -= s;
      }
      return gebaut - vorher;
    },
    feuernd,
    fusion,
    gebaut: () => gebaut,
    kisten: () => ({ bau: imBau().length, max: bauMax(), fertig: feuernd().reduce((s, i) => s + lager(i), 0) }),
    naechste: () => imBau().map((i) => ({ i, sekunden: Math.max(0, bauzeit(i) - (bau()[i] || 0)), anteil: (bau()[i] || 0) / bauzeit(i) })).sort((a, b) => a.sekunden - b.sekunden)[0] || null,
    combos() {
      const l = (d().fusion || []).map((f, i) => ({ nr: i + 1, name: f.name, paar: f.paar, wert: f.wertung * d().wachstum ** Math.max(0, r().stufe[f.paar[0]]) * (1 + passivWert(Math.max(0, r().stufe[f.paar[0] + 12])) * (r().stufe[f.paar[0] + 12] >= 0)), abwehr: !!f.abwehr })).filter((f) => f.paar.every((k) => r().stufe[k] >= 0));
      const top = Math.max(...l.map((f) => f.wert));
      return l.map((f) => ({ ...f, beste: f.wert === top }));
    },
    lagerFuellen: () => void (r().vorrat = {}),
    werkstatt: () => ({ stufe: werk(), max: Math.min(12, api.hoechstes?.() ?? 12), plaetze: plaetzeLager(), kosten: werk() < 12 ? api.werkstattKosten(werk() + 1) : 0 }),
    werkstattKaufen() {
      const s = werk();
      if (s >= Math.min(12, api.hoechstes?.() ?? 12) || api.belegt?.("werkstatt") || !api.bezahlen(api.werkstattKosten(s + 1))) return false;
      api.starten ? api.starten("werkstatt", 0, s) : (r().werkstatt = s + 1);
      return true;
    },
    flaeche: () => 0,
    schadenFaktor: mark,
    schutzFaktor: () => (an("stoer") ? 0 : (an("frost") ? 1 - staerke.frost : 1) * (an("nebel") ? 1 - staerke.nebel : 1)),
  };
}
