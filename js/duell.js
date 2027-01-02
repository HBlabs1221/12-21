import { spielerListe, EVENTS_FREI } from "./events.js?v=250";
import { nameGesperrt } from "./rangliste.js?v=250";
import { fahneBild } from "./fahne.js?v=250";

export const KAEMPFE = 5;
export const ARENA_DATENSCHUTZ = "Datenschutz: Bist du in der Rangliste, kannst du in der Arena antreten und wirst anderen als Gegner gezeigt. Mitspieler sehen dabei Name, Avatar, Titel, Fahne, Power, die Evo deines Mechs und deine Arena-Punkte. Die Evo lesen wir aus deiner Online-Sicherung. Montags merken wir uns deinen Platz für die Preise. Wir löschen die Arena-Werte nach 5 Wochen oder sofort mit deinem Ranglisten-Eintrag.";
export const liga = (p) => (p >= 250 ? "Gold" : p >= 100 ? "Silber" : "Bronze");

export function kampfVerlauf(sieg, zufall = Math.random) {
  const rest = 15 + zufall() * 45, runden = 5, schritte = [[100, 100]];
  for (let i = 1; i <= runden; i++) {
    const verlierer = i === runden ? 0 : 100 - (100 * i) / runden + (zufall() - 0.5) * 12, gewinner = 100 - ((100 - rest) * i) / runden;
    schritte.push(sieg ? [gewinner, verlierer] : [verlierer, gewinner]);
  }
  return schritte;
}

export function duellSeite(box, api) {
  const { el } = api;
  let stand = null, anfrage = 0, liste = false, laeuft = false;
  const name = (z) => (nameGesperrt(z.name) ? "Spieler" : String(z.name));
  const p = (text, klasse = "") => el("p", klasse, text);
  const knopf = (text, tun) => {
    const k = Object.assign(el("button", "", text), { type: "button" });
    k.addEventListener("click", tun);
    return k;
  };
  const mech = (evo, klasse = "") => Object.assign(el("img", "duell-mech " + klasse), { src: "bilder/album/mech-" + Math.min(12, Math.max(1, Math.floor(evo) || 1)) + ".webp", alt: "" });
  async function laden() {
    const meine = ++anfrage;
    stand = null;
    zeigen();
    if (!api.dabei()) return;
    const s = await api.rufen("arena_stand", {}).catch(() => null);
    if (meine !== anfrage) return;
    stand = s && !s.fehler ? s : { fehler: s?.fehler || "netz" };
    zeigen();
  }
  function zeigen(meldung = "") {
    if (laeuft) return;
    const ds = el("small", "", ARENA_DATENSCHUTZ);
    if (!api.dabei()) return box.replaceChildren(p("Die Arena ist für alle, die in der Rangliste mitmachen."), knopf("Zur Rangliste", api.rangliste), ds);
    if (!stand) return box.replaceChildren(p("Lade …"));
    if (stand.fehler) return box.replaceChildren(p(stand.fehler === "nicht_dabei" ? "Dein Ranglisten-Eintrag ist noch nicht angekommen. Bitte gleich nochmal." : "Keine Verbindung. Bitte später nochmal."), knopf("Nochmal", laden));
    const frei = Math.max(0, KAEMPFE - stand.kaempfe);
    const kopf = el("div", "duell-kopf");
    kopf.append(el("b", "", "Liga " + liga(stand.punkte)), el("span", "", "Punkte: " + stand.punkte), el("span", "", stand.platz ? "Dein Platz: " + stand.platz : "Noch kein Kampf"));
    const teile = [kopf, ...(meldung ? [p(meldung)] : []), p("Noch " + frei + " von " + KAEMPFE + " Kämpfen heute")];
    if (liste) {
      teile.push(stand.top.length ? spielerListe(stand.top, api) : p("Noch niemand hat gekämpft. Sei der Erste!"));
      if (stand.vorher.length) teile.push(p("Letzte Woche: " + stand.vorher.map((v, i) => i + 1 + ". " + name(v)).join(" · ")));
      teile.push(...(api.tafel?.() || []), ds);
    } else if (!stand.gegner.length) teile.push(p("Gerade gibt es keine Gegner. Schau später nochmal vorbei."));
    else stand.gegner.forEach((g, i) => {
      const karte = el("div", "duell-karte"), text = el("div", "duell-text"), wer = el("b", "rang-name", name(g)), src = fahneBild(g.fahne);
      if (src) wer.prepend(Object.assign(el("img", "rang-fahne"), { src, alt: "" }));
      text.append(wer, el("span", "", "⚔ " + api.zahl(g.power)), el("span", "", "Siegchance: " + Math.round(100 * g.chance) + " %"));
      const k = knopf("Angreifen", () => angreifen(i + 1, g));
      k.disabled = !frei;
      karte.append(mech(g.evo), text, k);
      teile.push(karte);
    });
    box.replaceChildren(...teile, knopf(liste ? "Gegner ansehen" : "Bestenliste", () => ((liste = !liste), zeigen())));
  }
  async function angreifen(nr, g) {
    if (laeuft) return;
    laeuft = true;
    const evo = stand.evo, meine = ++anfrage;
    box.querySelectorAll("button").forEach((b) => (b.disabled = true));
    const r = await api.rufen("arena_kampf", { p_nr: nr }).catch(() => null);
    if (typeof r?.sieg !== "boolean") {
      laeuft = false;
      return meine === anfrage && laden();
    }
    const feld = el("div", "duell-feld"), seiten = [[api.name(), evo, ""], [name(g), g.evo, "rechts"]].map(([wer, e, klasse]) => {
      const s = el("div", "duell-seite"), balken = el("div", "duell-balken"), bild = mech(e, klasse);
      s.append(el("b", "rang-name", wer), balken, bild);
      feld.append(s);
      return { balken, bild };
    });
    const ergebnis = p("Kampf läuft …", "duell-ergebnis");
    ergebnis.setAttribute("role", "status");
    box.replaceChildren(feld, ergebnis);
    let vorher = null;
    for (const werte of kampfVerlauf(r.sieg)) {
      seiten.forEach((s, i) => {
        s.balken.style.setProperty("--f", werte[i] + "%");
        s.bild.classList.toggle("getroffen", !!vorher && werte[i] < vorher[i]);
      });
      vorher = werte;
      await new Promise((ok) => setTimeout(ok, 550));
      seiten.forEach((s) => s.bild.classList.remove("getroffen"));
      if (!box.isConnected || box.closest("[hidden]")) break;
    }
    seiten[r.sieg ? 1 : 0].bild.classList.add("besiegt");
    ergebnis.textContent = (r.sieg ? "Sieg! " : "Niederlage. ") + (r.punkte > 0 ? "+" : r.punkte < 0 ? "−" : "") + Math.abs(r.punkte) + " Punkte";
    ergebnis.classList.add(r.sieg ? "sieg" : "nieder");
    laeuft = false;
    box.append(knopf("Weiter", laden));
  }
  return { frei: EVENTS_FREI.arena, laden };
}
