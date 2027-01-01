import { KNOTEN, verdeckt, vorher } from "./forschung.js?v=218";

const ganz = (x) => Math.max(0, Math.floor(Number(x)) || 0);
export const MECH_PLAENE = 144;
export const TECH_PLAENE = 12 * KNOTEN.filter((k) => !k.ohne).length;
export const neueBauplaene = () => ({ mech: 0, tech: ["0-0"], skill: 0, nachholen: 0, tag: 0, dungeon: 0 });

export function techSuche(tech, z, za = 12) {
  const da = new Set(tech), l = [];
  KNOTEN.forEach((k, i) => {
    const v = vorher(i, za);
    if (!verdeckt(i, za) && !da.has(z + "-" + i) && (!v.length || v.some((x) => da.has(z + "-" + x)))) l.push(z + "-" + i);
  });
  return l;
}
const einer = (l, zufall) => l[Math.floor(zufall() * l.length)];

export function bauplaenePruefen(roh, mech, forschung, bosse, zufall = Math.random) {
  const b = neueBauplaene();
  if (roh && typeof roh === "object") {
    const gibt = (s) => /^(\d|1[01])-(\d|1[01])$/.test(s) && !KNOTEN[+s.split("-")[1]].ohne;
    Object.assign(b, { mech: ganz(roh.mech), skill: ganz(roh.skill), nachholen: "skill" in roh ? ganz(roh.nachholen) : bosse, tag: ganz(roh.tag), dungeon: ganz(roh.dungeon), tech: [...new Set(["0-0", ...(Array.isArray(roh.tech) ? roh.tech : []).filter(gibt)])] });
  }
  b.nachholen = Math.min(144, b.nachholen);
  b.mech = Math.min(MECH_PLAENE, roh ? b.mech : 12 * mech.evo);
  forschung.stufen.forEach((zeile, z) => zeile.forEach((n, k) => n > 0 && !b.tech.includes(z + "-" + k) && b.tech.push(z + "-" + k)));
  for (let z = 0; z < Math.min(12, forschung.frei || 0); z++) if (!b.tech.includes(z + "-8")) b.tech.push(z + "-8");
  if (!roh) b.nachholen = bosse;
  if (!roh)
    for (let i = 0; i < bosse; i++) {
      const l = Array.from({ length: forschung.za }, (_, z) => techSuche(b.tech, z, forschung.za)).flat();
      if (l.length) b.tech.push(einer(l, zufall));
    }
  return b;
}

export function bauplanSystem(api) {
  const zufall = api.zufall || Math.random;
  const b = () => api.stand(), d = () => api.daten();
  const jeZa = () => d().mechLevel.length + d().mechBoss;
  const weltZu = () => d().weltNurBisDungeons === true && !!api.dungeonsOffen?.();
  const an = (quelle) => d().quellen?.[quelle] !== false && !((quelle === "gegner" || quelle === "offline") && weltZu());
  const welt = () => an("gegner") || an("offline");
  const grenze = () => Math.round(d().dungeonJeTag * mal());
  const mal = () => (welt() ? 1 : api.bauplanMal?.() ?? 1);
  const leer = () => ({ neu: [], skills: [], teile: [], geld: 0 });
  const suche = () => (api.baum() < Math.min(12, api.zeitalter()) ? techSuche(b().tech, api.baum(), api.zeitalter()) : []);
  function neu(r, art) {
    const k = art === "tech" ? [] : api.skills.suche(api.zeitalter()), l = art === "skill" ? [] : suche();
    if (k.length && (!l.length || zufall() < 0.5)) {
      const i = einer(k, zufall);
      api.skills.bauplan(i);
      r.skills.push(i);
      return true;
    }
    if (!l.length) return false;
    const s = einer(l, zufall);
    b().tech.push(s);
    r.neu.push(s.split("-").map(Number));
    return true;
  }
  function teil(r) {
    const l = api.teile ? api.teile.suche(api.zeitalter()) : [];
    if (!l.length) return false;
    const id = einer(l, zufall);
    api.teile.bauplan(id);
    r.teile.push(id);
    return true;
  }
  const teilZuerst = (r) => zufall() < d().teileAnteil * (1 + (api.teile ? api.teile.bonus("teileDrop") : 0)) && teil(r);
  const weltFund = (r) => teilZuerst(r) || fund(r);
  const dungeonFund = (r) => (welt() ? neu(r) : teilZuerst(r) || neu(r) || teil(r));
  const findbar = () => suche().length || api.skills.suche(api.zeitalter()).length || (!welt() && api.teile?.suche(api.zeitalter()).length);
  const nichts = () => an("dungeon") && !findbar();
  const alles = () => b().tech.length >= TECH_PLAENE && !!api.skills.alleDa?.() && !!api.teile?.alleDa();
  const doppelt = (r) => ((r.doppelt = true), nurGeld(r));
  function nurGeld(r) {
    const n = Math.max(1, api.geldJeMinute() * d().doppeltMinuten);
    api.geldGeben(n);
    r.geld += n;
  }
  const fund = (r) => (zufall() < d().fehlendAnteil && neu(r)) || doppelt(r);
  const mehrere = (n, was) => {
    const r = leer();
    for (let i = 0; i < n; i++) was(r);
    return r;
  };
  const weltWurf = (quelle, sekunden, mal) => mehrere(an(quelle) ? wurf((d().jeStunde * mal * sekunden) / 3600) : 0, weltFund);
  const wurf = (x) => Math.floor(x) + (zufall() < x % 1 ? 1 : 0);
  return {
    mech: () => b().mech,
    tech: () => b().tech.length,
    hatTech: (z, k) => b().tech.includes(z + "-" + k),
    mechSchritt(za, weit) {
      const soll = Math.min(MECH_PLAENE, d().mechStart + (za - 1) * jeZa() + d().mechLevel.filter((l) => weit > l).length);
      const neue = [];
      while (b().mech < soll) neue.push(b().mech++);
      return neue;
    },
    skillSchritt(za, weit) {
      const soll = Math.min(12, za - 1) * d().skillLevel.length + (za > 12 ? 0 : d().skillLevel.filter((l) => weit > l).length);
      const n = (an("level") ? Math.max(0, soll - b().skill) : 0) + b().nachholen;
      if (an("level")) b().skill = Math.max(b().skill, soll);
      b().nachholen = 0;
      return mehrere(n, (r) => neu(r, "skill") || doppelt(r));
    },
    munition: () => Math.min(12, Math.max(1, Math.floor((b().mech - d().mechStart + d().mechBoss) / jeZa()) + 1)),
    drohnen: () => Math.min(12, Math.max(1, Math.floor((b().mech - d().mechStart) / jeZa()) + 1)),
    teilBoss: () => mehrere(an("boss") ? 1 : 0, teil),
    quelle: an,
    welt,
    quellenText(art) {
      const l = [
        an("gegner") && "Gegner",
        an("offline") && !an("gegner") && "Offline-Zeit",
        an("level") && art === "skill" && "neue Level",
        an("boss") && "Bosse",
        an("dungeon") && (art !== "teil" || !welt()) && (api.dungeonsOffen?.() === false ? "Dungeons ab Zeitalter 3" : "Dungeons"),
        an("belohnung") && art !== "teil" && "Tages-Belohnungen",
      ].filter(Boolean);
      return l.length > 1 ? l.slice(0, -1).join(", ") + " und " + l.at(-1) : l[0] || "zurzeit keiner";
    },
    fundort(nr) {
      const n = nr - d().mechStart, za = Math.floor(n / jeZa()) + 1, level = d().mechLevel[n % jeZa()];
      return level ? "Zeitalter " + za + ", Level " + level : "Boss von Zeitalter " + za;
    },
    sieg: (sekunden, mal) => weltWurf("gegner", Math.min(d().hoechstSekunden, sekunden), mal),
    offline: (sekunden, mal) => weltWurf("offline", sekunden, mal),
    belohnung: (n) => mehrere(n, fund),
    boss: (n) => mehrere(an("boss") ? n : 0, (r) => ["tech", "skill"].forEach((art) => neu(r, art) || doppelt(r))),
    dungeonAlles: alles,
    dungeonLeer: nichts,
    dungeonVoll: (heute) => nichts() || (heute <= b().tag && b().dungeon >= grenze() + d().dungeonGeldJeTag),
    dungeonNurGeld: (heute) => !an("dungeon") || (heute <= b().tag && b().dungeon >= grenze()) || !findbar(),
    dungeonMal: mal,
    dungeonGrenze: grenze,
    dungeonRest: (heute) => Math.max(0, grenze() - (heute > b().tag ? 0 : b().dungeon)),
    dungeon(n, heute) {
      if (heute > b().tag) Object.assign(b(), { tag: heute, dungeon: 0 });
      const beute = an("dungeon") ? dungeonFund : nurGeld;
      return mehrere(n, (r) => {
        if (b().dungeon < grenze()) return void (beute(r) !== false && b().dungeon++);
        if (b().dungeon++ < grenze() + d().dungeonGeldJeTag) (r.voll = an("dungeon")), nurGeld(r);
      });
    },
  };
}
