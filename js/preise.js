import { EVENTS_FREI } from "./events.js?v=250";

const ARTEN = { boss: "Wochen-Boss", arena: "Arena", welt: "Welt-Boss besiegt" };
export const preisStufe = (platz, stufen) => (platz >= 1 && stufen.find((s) => platz <= s.bis)) || stufen.at(-1);
export function preisOffen(s, geholt, p) {
  if (!/^\d{4}-\d\d-\d\d$/.test(s?.woche)) return [];
  return Object.keys(ARTEN)
    .filter((art) => s[art] && !(geholt[art] >= s.woche))
    .map((art) => ({ art, platz: s[art].platz || 0, lohn: art === "welt" ? p.welt : preisStufe(s[art].platz, p.stufen) }));
}
export function preisSumme(offen, platz, ersatz) {
  const sum = (k) => offen.reduce((n, o) => n + (o.lohn[k] || 0), 0), schluessel = Math.min(sum("schluessel"), platz);
  return { geld: sum("geld") + (sum("schluessel") - schluessel) * ersatz, plaene: sum("plaene"), schluessel };
}
export function stufenName(i, stufen) {
  const von = (stufen[i - 1]?.bis || 0) + 1, { bis } = stufen[i];
  return i === stufen.length - 1 ? "Jeder, der mitmacht" : von === bis ? bis + ". Platz" : `Platz ${von} bis ${bis}`;
}

export function preisSeite(box, marke, api) {
  let stand = null;
  const { el } = api;
  const mengen = (lohn) => {
    const m = el("span", "preis-mengen");
    for (const [bild, text, name] of api.bilder(lohn)) {
      const b = el("i");
      b.style.backgroundImage = bild;
      b.setAttribute("role", "img");
      b.setAttribute("aria-label", name);
      m.append(b, el("b", "", text));
    }
    return m;
  };
  const zeile = (text, lohn) => {
    const z = el("div", "preis-zeile");
    z.append(el("span", "", text), mengen(lohn));
    return z;
  };
  function zeigen() {
    const offen = api.dabei() ? preisOffen(stand, api.geholt(), api.preise()) : [];
    marke.classList.toggle("fertig", !!offen.length);
    box.hidden = !offen.length;
    if (!offen.length) return box.replaceChildren();
    const k = Object.assign(el("button", "", "Abholen"), { type: "button" });
    k.addEventListener("click", () => {
      const jetzt = preisOffen(stand, api.geholt(), api.preise());
      for (const o of jetzt) api.geholt()[o.art] = stand.woche;
      if (jetzt.length) api.geben(jetzt);
      zeigen();
    });
    box.replaceChildren(el("b", "", "Deine Preise der letzten Woche"), ...offen.map((o) => zeile(ARTEN[o.art] + (o.platz ? ": Platz " + o.platz : ""), o.lohn)), k);
  }
  return {
    frei: EVENTS_FREI.preise,
    async laden() {
      if (!EVENTS_FREI.preise || !api.dabei()) return zeigen();
      const s = await api.rufen("preise_stand", {}).catch(() => null);
      if (s?.woche) stand = s;
      zeigen();
    },
    tafel(regel) {
      if (!EVENTS_FREI.preise) return [];
      const t = el("details", "preis-tafel"), { stufen, welt } = api.preise();
      t.append(el("summary", "", "Preise am Montag"), ...stufen.map((s, i) => zeile(stufenName(i, stufen), s)), ...(regel === "boss" ? [zeile(ARTEN.welt, welt)] : []),
        el("small", "", regel === "boss" ? "Mitmachen heißt: mindestens 1 Kampf gegen den Wochen-Boss." : "Mitmachen heißt: mindestens 3 Arena-Kämpfe in der Woche."),
        el("small", "", "Der Preis wartet eine Woche hier auf dich. Das Geld richtet sich nach dem, was du selbst verdienst."));
      return [t];
    },
  };
}
