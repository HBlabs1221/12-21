import { tagNummer } from "./forschung.js?v=224";

const ganz = (x) => Math.max(0, Math.floor(Number(x)) || 0);
export const TRUHE_AB = 10;
export const taeglichPruefen = (roh) => {
  const t = roh || {}, b = t.blitz || {};
  return {
    tag: ganz(t.tag),
    frei: ganz(t.frei),
    aufgaben: (Array.isArray(t.aufgaben) ? t.aufgaben : []).filter((a) => a && typeof a.id === "string" && a.ziel > 0).slice(0, 12).map((a) => ({ id: a.id, ziel: ganz(a.ziel), n: Math.max(0, Number(a.n) || 0) })),
    truhe: !!t.truhe,
    drohne: Math.min(1800, Math.max(0, Number(t.drohne) || 0)),
    blitz: { fach: ganz(b.fach), start: ganz(b.start), n: ganz(b.n) },
  };
};

export function aufgabenWaehlen(liste, geht) {
  const da = liste.filter((a) => !a.ersatz && (!a.wenn || geht(a.wenn)));
  return [...da, ...liste.filter((a) => a.ersatz)].slice(0, 12).map((a) => ({ id: a.id, ziel: a.ziel, n: 0 }));
}

export const eliteWert = (typ, vorBoss) => (typ === "elite" ? 1 : vorBoss ? 1 / 8 : 0);

export const blitzFach = (ms) => tagNummer(ms) * 2 + (new Date(ms).getHours() >= 12 ? 1 : 0);

export function eventSekunden(von, bis) {
  let summe = 0;
  const t = new Date(von);
  t.setHours(12, 21, 0, 0);
  for (; t.getTime() < bis; t.setDate(t.getDate() + 1)) summe += Math.max(0, Math.min(bis, t.getTime() + 720000) - Math.max(von, t.getTime()));
  return summe / 1000;
}
export const eventRest = (ms) => {
  const t = new Date(ms).setHours(12, 21, 0, 0);
  return ms >= t && ms < t + 720000 ? (t + 720000 - ms) / 1000 : 0;
};

export function taeglichSystem(api) {
  const d = () => api.daten();
  const t = () => api.stand();
  const blitzRest = (jetzt) => {
    const b = t().blitz, vorbei = jetzt - b.start;
    return b.start && vorbei >= 0 && vorbei < d().blitz.minuten * 60000 ? d().blitz.minuten * 60 - vorbei / 1000 : 0;
  };
  const fertig = () => t().aufgaben.filter((a) => a.n >= a.ziel).length;
  return {
    schritt(jetzt) {
      const heute = tagNummer(jetzt);
      if (heute <= t().tag) return false;
      Object.assign(t(), { tag: heute, frei: d().schluessel, truhe: false, aufgaben: aufgabenWaehlen(d().aufgaben, api.geht) });
      return true;
    },
    zaehlen(art, n, jetzt) {
      for (const a of t().aufgaben) if (d().aufgaben.find((x) => x.id === a.id)?.art === art) a.n = Math.min(a.ziel, a.n + n);
      const b = t().blitz;
      if (art !== "gegner" || !blitzRest(jetzt)) return "";
      b.n += n;
      if (b.n < d().blitz.ziel) return "";
      Object.assign(b, { fach: Math.max(b.fach, blitzFach(b.start)), start: 0, n: 0 });
      return "blitz";
    },
    aufgaben: () => t().aufgaben.map((a) => ({ ...a, ...d().aufgaben.find((x) => x.id === a.id), ziel: a.ziel })),
    fertig,
    truheBereit: () => t().aufgaben.length > 0 && fertig() >= Math.min(TRUHE_AB, t().aufgaben.length) && !t().truhe,
    truheGeholt: () => t().truhe,
    truheHolen: () => (t().truhe = true),
    drohneSchritt(sekunden, darf) {
      const [min, max] = d().drohne.minuten;
      const neu = () => (min + Math.random() * (max - min)) * 60;
      t().drohne = Math.max(1, (t().drohne || neu()) - sekunden);
      if (t().drohne > 1 || !darf) return false;
      t().drohne = neu();
      return true;
    },
    drohneLohn() {
      const e = d().drohne;
      return { geld: (e.mal[0] + Math.random() * (e.mal[1] - e.mal[0])) * e.minutenJeMal, schluessel: Math.random() < e.schluessel ? 1 : 0, plaene: Math.random() < e.bauplan ? 1 : 0 };
    },
    blitzRest,
    blitzBereit: (jetzt) => !blitzRest(jetzt) && blitzFach(jetzt) > t().blitz.fach,
    blitzStand: () => t().blitz.n,
    blitzStarten: (jetzt) => Object.assign(t().blitz, { start: jetzt, n: 0 }),
  };
}
