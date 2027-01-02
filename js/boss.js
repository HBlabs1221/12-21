import { BOSS_DATENSCHUTZ, spielerListe } from "./events.js?v=250";
import { nameGesperrt } from "./rangliste.js?v=250";
import { duellSeite } from "./duell.js?v=250";
import { preisSeite } from "./preise.js?v=250";

export const DAUER = 60, VERSUCHE = 2;
export const BOSSE = { tag: "Tages-Boss", woche: "Wochen-Boss" };
export const BOSS_FIGUR = { tag: "skorpion", woche: "titan" };
export const BOSS_NAME = { tag: "Skorpion", woche: "Titan" };
const tagKennung = (d) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
export const wochenKennung = (d) => tagKennung(new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)));

export function bossStand(fach, art, jetzt) {
  const heute = new Date(jetzt), tag = tagKennung(heute), zeitraum = art === "tag" ? tag : wochenKennung(heute), a = fach[art] || {};
  const alt = a.zeitraum === zeitraum;
  return { zeitraum, tag, versuche: a.tag === tag ? Math.max(0, Math.floor(a.versuche) || 0) : 0, bester: alt && a.bester > 0 ? a.bester : 0 };
}
export function versuchStarten(fach, art, jetzt) {
  const s = bossStand(fach, art, jetzt);
  if (s.versuche >= VERSUCHE) return false;
  fach[art] = { ...s, versuche: s.versuche + 1 };
  return true;
}
export function versuchBeenden(fach, art, jetzt, schaden) {
  const s = bossStand(fach, art, jetzt);
  fach[art] = { ...s, bester: Math.max(s.bester, schaden) };
  return schaden > s.bester;
}

export function arenaSeite(api) {
  const $ = (id) => document.getElementById(id);
  const fenster = $("arena-fenster");
  let art = "tag", stand = null, anfrage = 0, listeOffen = false, gezaehlt = false;
  const fach = () => api.fach();
  const online = api.online?.frei ? api.online : null;
  const preise = preisSeite($("arena-preise"), $("kampf-event"), { ...api.preis, el: api.el, rufen: api.rufen, dabei: api.dabei });
  const duell = duellSeite($("duell"), { ...api, tafel: () => preise.tafel("arena") });
  if (preise.frei) {
    const holen = () => document.hidden || preise.laden();
    setTimeout(holen, 14000);
    setInterval(holen, 60 * 60 * 1000);
  }
  fenster.querySelector("[data-boss=duell]").hidden = !duell.frei;
  async function laden() {
    const meine = ++anfrage;
    stand = null;
    fenster.classList.toggle("duell", art === "duell");
    $("duell").hidden = art !== "duell";
    if (art === "duell") {
      $("arena-titel").textContent = "Arena";
      $("arena-hinten").src = "bilder/boss-event/arena-tag.webp";
      $("arena-hinten").alt = "";
      for (const b of fenster.querySelectorAll("[data-boss]")) b.setAttribute("aria-pressed", b.dataset.boss === art);
      return duell.laden();
    }
    if (!online || !api.dabei()) return zeigen();
    zeigen();
    const s = await online.stand(art).catch(() => null);
    if (meine !== anfrage) return;
    stand = s || { fehler: true };
    if (s) {
      const hier = bossStand(fach(), art, api.jetzt());
      fach()[art] = { ...hier, versuche: s.versuche, bester: Math.max(hier.bester, s.bester) };
    }
    zeigen();
  }
  const zeile = (text) => api.el("p", "", text);
  function listeZeigen() {
    const platz = $("arena-platz");
    platz.classList.toggle("offen", listeOffen);
    $("arena-liste").textContent = listeOffen ? "Boss ansehen" : "Bestenliste";
    if (!listeOffen) return platz.replaceChildren();
    if (!api.dabei()) {
      const k = Object.assign(api.el("button", "", "Zur Rangliste"), { type: "button" });
      k.addEventListener("click", api.rangliste);
      return platz.replaceChildren(zeile("Die Bestenliste ist für alle, die in der Rangliste mitmachen."), k, api.el("small", "", BOSS_DATENSCHUTZ));
    }
    if (!stand) return platz.replaceChildren(zeile("Lade …"));
    if (stand.fehler) return platz.replaceChildren(zeile("Keine Verbindung. Bitte später nochmal."));
    platz.replaceChildren(
      ...(stand.klassen > 1 ? [zeile("Gruppe " + (stand.klasse || 1) + " von " + stand.klassen + ", eingeteilt nach Power")] : []),
      stand.top.length ? spielerListe(stand.top, api) : zeile("Noch niemand hat gekämpft. Sei der Erste!"),
      ...(stand.platz > 100 ? [zeile("Dein Platz: " + stand.platz + " von " + stand.anzahl)] : []),
      ...(stand.vorher.length ? [zeile((art === "tag" ? "Gestern: " : "Letzte Woche: ") + stand.vorher.map((v, i) => i + 1 + ". " + (nameGesperrt(v.name) ? "Spieler" : v.name)).join(" · "))] : []),
      ...(art === "woche" ? preise.tafel("boss") : []),
      api.el("small", "", BOSS_DATENSCHUTZ),
    );
  }
  function weltZeigen() {
    const w = stand?.welt, box = $("arena-welt");
    box.hidden = !w;
    if (!w) return;
    const rest = Math.max(0, w.leben - w.punkte), balken = api.el("div", "welt-balken");
    balken.style.setProperty("--f", (100 * rest) / w.leben + "%");
    balken.append(api.el("b", "", rest ? api.zahl(rest) + " / " + api.zahl(w.leben) : "Besiegt!"));
    box.replaceChildren(api.el("b", "", "Welt-Boss: alle gegen den Titan"), balken, zeile(w.helfer === 1 ? "1 Spieler hilft mit · dein Beitrag: " + w.meine : w.helfer + " Spieler helfen mit · dein Beitrag: " + w.meine));
  }
  const zeigen = () => {
    const s = bossStand(fach(), art, api.jetzt()), frei = VERSUCHE - s.versuche;
    $("arena-titel").textContent = BOSSE[art];
    $("arena-name").translate = art !== "woche";
    $("arena-name").textContent = BOSS_NAME[art];
    $("arena-hinten").src = "bilder/boss-event/wahl-" + art + ".webp";
    $("arena-hinten").alt = BOSS_NAME[art];
    $("arena-hinten").style.objectPosition = art === "woche" ? "40%" : "";
    for (const b of fenster.querySelectorAll("[data-boss]")) b.setAttribute("aria-pressed", b.dataset.boss === art);
    $("arena-best").textContent = s.bester ? (art === "tag" ? "Bestwert heute: " : "Bestwert der Woche: ") + api.zahl(s.bester) : "Noch kein Bestwert";
    $("arena-rest").textContent = "Noch " + frei + " von " + VERSUCHE + " Versuchen heute";
    $("arena-start").disabled = frei <= 0;
    $("arena-start").textContent = frei > 0 ? "Kampf starten" : "Morgen wieder";
    $("arena-liste").hidden = !online;
    if (stand?.platz) $("arena-best").textContent += " · Dein Platz: " + stand.platz;
    listeZeigen();
    weltZeigen();
  };
  const fertig = (a) => (schaden) => {
    fenster.hidden = false;
    const rekord = schaden !== null && versuchBeenden(fach(), a, api.jetzt(), schaden);
    api.sichern();
    zeigen();
    const ergebnis = schaden === null ? "" : (rekord ? "Neuer Bestwert: " : "Dein Schaden: ") + api.zahl(schaden);
    if (ergebnis) $("arena-best").textContent = ergebnis;
    if (!online || !api.dabei()) return;
    const senden = schaden !== null && gezaehlt ? online.ende(a, schaden) : Promise.resolve(null);
    const warGezaehlt = gezaehlt;
    gezaehlt = false;
    senden.then(async (r) => {
      await laden();
      if (schaden === null || a !== art) return;
      const fehler = !warGezaehlt || r?.fehler;
      $("arena-best").textContent = [ergebnis, fehler ? "zählt nur auf diesem Gerät" : stand?.platz && "Dein Platz: " + stand.platz, r?.punkte && "Welt-Boss −" + r.punkte].filter(Boolean).join(" · ");
    });
  };
  let startet = false;
  $("arena-start").addEventListener("click", async () => {
    if (startet || bossStand(fach(), art, api.jetzt()).versuche >= VERSUCHE) return;
    const a = art;
    gezaehlt = false;
    if (online && api.dabei() && api.bereit()) {
      startet = true;
      $("arena-start").disabled = true;
      const r = await online.start(a);
      startet = false;
      gezaehlt = r === "ok";
      if (r === "keine_versuche") return laden();
      if (fenster.hidden || a !== art) return zeigen();
    }
    if (!api.kampf(a, fertig(a))) return zeigen();
    versuchStarten(fach(), a, api.jetzt());
    api.sichern();
    fenster.hidden = true;
  });
  $("arena-zu").addEventListener("click", () => (fenster.hidden = true));
  for (const b of fenster.querySelectorAll("[data-boss]")) b.addEventListener("click", () => startet || ((art = b.dataset.boss), laden()));
  $("arena-liste").addEventListener("click", () => ((listeOffen = !listeOffen), zeigen()));
  return {
    oeffnen() {
      fenster.hidden = false;
      preise.laden();
      laden();
    },
  };
}
