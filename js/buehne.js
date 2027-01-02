import { steht } from "./tipp.js?v=250";
import { kreuzerNah } from "./kampf.js?v=250";
import { zahl } from "./format.js?v=250";
import { grossVorladen } from "./gross.js?v=250";

let rahmen = null, letzte = 0, voraus = 0, begonnen = false, startFertig;
export const nachStart = new Promise((ok) => (startFertig = ok));
let ruhigFertig;
export const nachGegnern = new Promise((ok) => (ruhigFertig = ok));
const vorher = new WeakMap();
export const buehnenFenster = () => {
  try {
    const w = rahmen?.contentWindow;
    void w?.BUEHNE;
    return w || undefined;
  } catch {}
};
const B = () => buehnenFenster()?.BUEHNE;
const gescheitert = () => {
  const w = buehnenFenster();
  return !w || (!w.BUEHNE && w.document?.readyState === "complete" && w.location.href !== "about:blank");
};

export function buehneStarten(szene, fertig) {
  const laden = () => {
    rahmen?.remove();
    rahmen = document.createElement("iframe");
    rahmen.id = "buehne";
    rahmen.title = "Kampf";
    rahmen.tabIndex = -1;
    rahmen.setAttribute("aria-hidden", "true");
    rahmen.src = "buehne/index.html?v=250";
    rahmen.addEventListener("load", () => {
      const w = buehnenFenster();
      if (!w?.BUEHNE) return;
      w.ZAHL = zahl;
      fertig(w);
    });
    szene.prepend(rahmen);
  };
  laden();
  setInterval(() => !document.hidden && gescheitert() && laden(), 5000).unref?.();
  szene.classList.add("laedt");
  Promise.race([nachStart, new Promise((ok) => setTimeout(ok, 8000))]).then(() => szene.classList.remove("laedt"));
}

export const heilStufe = (zeitreisen, befreit) => {
  const run = zeitreisen + 1;
  return run >= 15 ? (befreit ? 5 : 4) : run >= 7 ? 3 : run >= 3 ? 2 : 1;
};
export const tagesZeit = (stufe, boss) => (boss ? 4 : stufe < 25 ? 0 : stufe < 50 ? 1 : stufe < 75 ? 2 : 3);

export function kulisseLaden(za, heil, gegner) {
  const n = String(za).padStart(2, "0");
  const q = heil ? [`img/z${n}-s${heil}-loop.webp?v=14`, `tz/m${n}-${heil}-loop.webp?v=14`] : [];
  if (gegner) q.push(`img/gegner3-z${n}.webp`, ...["a", "b", "e", "f", "g"].map((x) => `img/gegner3-z${za}${x}.webp`));
  return Promise.all(q.map((x) => new Promise((ok) => {
    const i = new Image();
    i.onload = i.onerror = ok;
    i.src = "buehne/" + x;
  })));
}

export const kreuzerHinten = (z, o) => !z.boss && !o.dungeon && !z.kosmos && kreuzerNah(z.stufe) && (z.stufe % 10 > 0 || z.gegner.some((g) => g.kreuzer && g.leben > 0));
export function buehneZeigen(z, o) {
  const b = B();
  if (!b) return;
  const w = buehnenFenster();
  if (z.stufe >= 90 && !z.kosmos && voraus !== o.za) {
    voraus = o.za;
    kulisseLaden((o.za % 12) + 1, heilStufe(o.zeitreisen + (o.za === 12 ? 1 : 0), false), true);
    grossVorladen(o.za, o.evo);
  }
  w.NURMENUE = window.VERDECKT = o.verdeckt;
  w.TEMPO = o.spielTempo;
  w.RAKNAME = o.raketen;
  w.RAKART = o.raketenArt;
  w.OHNEZAHLEN = o.ohneZahlen;
  w.GELDORT ||= () => {
    const r = document.querySelector("#chip-geld .stein").getBoundingClientRect(), f = rahmen.getBoundingClientRect();
    return r.width ? [r.x + r.width / 2 - f.x, r.y + r.height / 2 - f.y] : null;
  };
  w.GELDDA ||= () => document.querySelector("#chip-geld .stein").animate([{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], 180);
  w.EFFEKTE = steht("kampf") ? "aus" : window.EFFEKTE;
  w.HINTERGRUND = steht("hintergrund") ? "aus" : window.EFFEKTE;
  w.WETTER_STUFE = window.WETTER_STUFE;
  const krit = new Set(z.effekte.filter((e) => e.was === "krit").map((e) => e.g));
  const tot = z.effekte.some((e) => e.art === "heldTod");
  if (!document.hidden && !o.verdeckt) {
    for (const g of new Set([...z.effekte.map((e) => e.g).filter(Boolean), ...z.gegner])) {
      const weniger = (vorher.get(g) ?? g.maxLeben) - g.leben;
      if (weniger > 0.001) b.schaden(g, weniger, krit.has(g));
      vorher.set(g, g.leben);
    }
    if (tot) b.tod();
    else if (o.schaden > 0.001 && performance.now() - letzte > 350) {
      letzte = performance.now();
      b.treffer(o.schaden, o.schaden > z.maxLeben * 0.1);
    }
    for (const n of new Set(z.effekte.filter((e) => e.art === "zauber" || e.art === "heldZauber").map((e) => o.raketen.indexOf(e.id || e.was)))) if (n >= 0) b.salve(n);
  }
  b.stand({
    za: o.dungeon ? o.dungeon.nummer : o.za,
    waehrung: o.za,
    eventBoss: o.eventBoss,
    evo: o.evo,
    schildFarbe: o.schildFarbe,
    schmuck: o.schmuck,
    licht: o.licht,
    heil: heilStufe(o.zeitreisen, o.befreit),
    zeit: tagesZeit(z.stufe, z.boss),
    turm: !!z.kosmos,
    boss: z.boss,
    wut: z.bossWut,
    gegner: z.gegner,
    muniBild: o.muniBild || 0,
    ereignis: z.ereignis,
    ziel: z.ziel,
    leben: z.spielerLeben / z.maxLeben,
    tod: z.tod,
    schild: z.schild && z.schild.voll,
    tempo: o.tempo,
    laden: z.nachladen > 0,
    ladung: z.nachladen,
    faehrt: z.heldLaeuft,
    vollgas: z.vollgas,
    anfahrtArt: z.anfahrtArt,
    vorschiff: kreuzerHinten(z, o),
    marken: o.marken || [],
    zieldrohne: o.zieldrohne || 0,
    zielkampf: o.zielkampf,
    raketen: o.mitRaketen,
    dungeon: o.dungeon,
  });
  if (begonnen || !w.Image) return;
  begonnen = true;
  const heil = heilStufe(o.zeitreisen, o.befreit), welt = new w.Image();
  const bis = Date.now() + 60000, mechDa = () => (w.BUEHNE.fertig(o.evo) || Date.now() > bis ? startFertig() : setTimeout(mechDa, 100));
  welt.onload = welt.onerror = mechDa;
  setTimeout(startFertig, 60000);
  welt.src = `img/z${String(o.za).padStart(2, "0")}-s${heil}-loop.webp?v=14`;
  nachStart.then(() => {
    kulisseLaden(o.za, heil, true).then(ruhigFertig);
    setTimeout(ruhigFertig, 20000);
  });
}
