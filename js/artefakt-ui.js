import { LEBEN_FLUESSIG } from "./farben.js?v=251";
import { SCHMUCK, schmuckTippen } from "./schmuck.js?v=251";
import { METALLE } from "./look.js?v=251";
import { KNOTEN } from "./forschung.js?v=251";
import { BAUTEILE, MUNITION, MUNI_UPDATES } from "./bauteile.js?v=251";
import { ERKLAERUNG, TECH, WIRKUNG } from "./erklaerung.js?v=251";
import { SAMMEL_UPDATES } from "./drohne.js?v=251";
import { ZIEL_UPDATES } from "./zieldrohne.js?v=251";
import { SCHILD_STUFEN } from "./schild.js?v=251";
import { TECH_PLAENE } from "./bauplaene.js?v=251";
import { blitzen, steht as stillt, zaehlen } from "./tipp.js?v=251";
import { stufenBild, bildHolen } from "./stufenbild.js?v=251";
import { zielRaum } from "./zielraum.js?v=251";
import { pilotBild } from "./pilot.js?v=251";
import { gleiten } from "./bedienung.js?v=251";
import { fehlen } from "./antwort.js?v=251";
import { karte as ausbauKarte, karteHtml as ausbauHtml, knopfUhr, laufText, wirkungZeigen } from "./ausbau-karte.js?v=251";
import { restKurz } from "./bauzeit.js?v=251";
import { duesen } from "./duesen.js?v=251";
import { aufstellen, auffahren, ausruesten, buehneHtml, linienZeichnen, neuOffen, platzHtml, titelVon, ueberspringen, vaterSatz, wechseln, film } from "./zentrale.js?v=251";
import { schleifenFilm } from "./anim.js?v=251";
import { gebaut as teilGebaut, karteHtml, leuchten, naechster } from "./bauteil-ansicht.js?v=251";
import { teilKlein, teilZeigen } from "./teil-bild.js?v=251";
import { armAuftrag, armTakt } from "./zentrale-arme.js?v=251";
import { holoHtml, holoTakt } from "./zentrale-holo.js?v=251";
import "./intro.js?v=251";


const wartet = (api, art, i) => api.ausbauLauf(art, i) && (api.meldung("Erst fertig warten: noch " + restKurz(api.ausbauLauf(art, i).rest)), true);

function zeigenWennGeladen(schatten, tafel, letzte) {
  const links = [...schatten.querySelectorAll("link")], zeigen = () => (tafel.hidden = false);
  links.at(letzte ? -1 : 0).addEventListener("load", zeigen);
  for (const l of links) l.addEventListener("error", () => (l.href += "&neu"), { once: true });
  setTimeout(zeigen, 4000);
}
function seiteBauen(fenster, html) {
  const karte = fenster.querySelector(".karte");
  karte.classList.add("artefakt");
  const wirt = document.createElement("div");
  karte.replaceChildren(wirt);
  wirt.dataset.effekte = window.EFFEKTE || "";
  if (window.GRAFIK?.leuchten === false) wirt.dataset.leuchten = "aus";
  wirt.classList.add("effekt-wirt");
  const schatten = wirt.attachShadow({ mode: "open" });
  schatten.innerHTML = '<link rel="stylesheet" href="css/artefakt-ui.css?v=251"><link rel="stylesheet" href="css/ausbau-karte.css?v=251"><link rel="stylesheet" href="css/karten.css?v=251"><link rel="stylesheet" href="css/holo-b.css?v=251"><link rel="stylesheet" href="css/look.css?v=251"><div class="uhtml einzeln" hidden>' + html + "</div>";
  const tafel = schatten.querySelector(".uhtml");
  zeigenWennGeladen(schatten, tafel);
  new ResizeObserver(() => requestAnimationFrame(() => {
    if (!karte.clientWidth) return;
    tafel.style.zoom = karte.clientWidth / 405;
    tafel.style.setProperty("--platz", (karte.clientHeight * 405) / karte.clientWidth + "px");
  })).observe(karte);
  return (s) => schatten.querySelector(s);
}
const txt = (e, t) => {
  if (e.textContent !== t) e.textContent = t;
};
const mal12 = (f) => Array.from({ length: 12 }, (_, i) => f(i)).join("");

const ruhig = () => window.EFFEKTE === "aus" || matchMedia("(prefers-reduced-motion: reduce)").matches;
function aufgehen(feld, von, neue) {
  if (ruhig()) return;
  const kt = feld.querySelectorAll(".kt");
  kt[von].animate([{ filter: "none" }, { filter: "brightness(1.6) drop-shadow(0 0 12px #3fe8ff)", offset: 0.3 }, { filter: "none" }], { duration: 900, easing: "ease-out" });
  for (const n of neue) {
    feld.querySelectorAll(`path[data-v="${von}"][data-n="${n}"]`).forEach((l) => l.animate([{}, { stroke: "#eaffff", offset: 0.4 }, {}], { duration: 1100, delay: 150, fill: "backwards", easing: "ease-out" }));
    kt[n].animate([{ filter: "grayscale(1) brightness(.55)", scale: 1 }, { filter: "brightness(1.35)", scale: 1.1, offset: 0.55 }, { filter: "none", scale: 1 }], { duration: 900, delay: 450, fill: "backwards", easing: "ease-in-out" });
  }
}
function funken(felder, za, wahl) {
  felder.forEach((p, z) => {
    const rohre = z !== za ? [] : [...p.querySelectorAll("path.rohr")].filter((l) => l.style.display !== "none");
    let an = rohre.filter((l) => +l.dataset.n === wahl);
    const hinein = an.length > 0;
    if (!hinein) an = rohre.filter((l) => +l.dataset.v === wahl);
    const stand = an.map((l) => l.dataset.v + ">" + l.dataset.n).join();
    if ((p.dataset.funke || "") === stand) return;
    p.dataset.funke = stand;
    p.querySelectorAll(".funke").forEach((f) => f.remove());
    for (const l of an) {
      const [x, y, knick, x2, y2] = l.getAttribute("d").match(/-?[\d.]+/g);
      const punkte = [`${x},${y}`, `${x},${knick}`, `${x2},${knick}`, `${x2},${y2}`];
      if (!hinein) punkte.reverse();
      for (const art of ["funke hof", "funke"]) {
        const f = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        f.setAttribute("points", punkte.join(" "));
        f.setAttribute("class", art);
        f.setAttribute("pathLength", "100");
        l.parentNode.nextElementSibling.append(f);
      }
    }
  });
}
export function techSeite(fenster, api) {
  const fo = api.forschung;
  const q = seiteBauen(
    fenster,
    '<section id="tech-seite"><div id="toben"><div id="tkopf"><span class="ik" style="--i:0"></span><span><b class="go zellen" id="tpunkte"></b><small>Baum fertig = nächster öffnet</small></span><span id="tstand"><b></b><small></small></span></div>' +
      '<div id="treiter" role="tablist">' + mal12((i) => `<button class="tr" role="tab" type="button" aria-label="Zeitalter ${i + 1}"><i style="background-position:${-22 * i}px 0"></i><span>${i + 1}</span></button>`) + "</div>" +
      '<div id="tfeld"><div id="tbaum">' + mal12(() => '<div class="tp"><div class="tin"><svg class="tlinien" viewBox="0 0 405 482" preserveAspectRatio="none" aria-hidden="true">' +
      KNOTEN.map((k, i) => [...k.vor, ...k.vor.flatMap((v) => KNOTEN[v].vor)].flatMap((v) => ["rand", "rohr"].map((art) => `<path class="${art}" data-v="${v}" data-n="${i}" d="M${KNOTEN[v].x} ${KNOTEN[v].y}V${KNOTEN[v].y - 48}H${k.x}V${k.y}"/>`)).join("")).join("") +
      '</svg><svg class="tlinien lauf" viewBox="0 0 405 482" preserveAspectRatio="none" aria-hidden="true"></svg>' + KNOTEN.map((k, i) => `<button class="kt" type="button" style="left:${k.x}px;top:${(k.y / 482) * 100}%"><i style="background-position:${-66 * i}px 0"></i><span>${k.name}</span><u class="pfeil" aria-hidden="true">↑</u><u class="glut"></u><b></b></button>`).join("") + "</div></div>") + "</div></div></div>" +
      ausbauHtml("t", []) + '</section>',
  );
  let za = null, wahl = 0, wischt = 0, lief = null, gerollt = "";
  const zu = (z) => !fo.offen(z) && !fo.summe(z);
  const zuText = (z) => (z < api.zeitalterNummer() ? "Erst Baum " + (fo.baum() + 1) + " ganz ausbauen" : "Kommt mit Zeitalter " + (z + 1));
  const sperre = () => (!fo.offen(za) ? "Erst Baum " + (fo.baum() + 1) + " ganz ausbauen" : !fo.hatPlan(za, wahl) ? "🔒 Bauplan fehlt" : fo.erreichbar(za, wahl) ? "" : "Erst " + fo.vor(wahl).map((v) => fo.knoten(v, za).name).join(" oder ") + " erforschen");
  const reiter = [...q("#treiter").children], felder = [...q("#tbaum").children];
  function zeichnen() {
    if (za === null) za = Math.min(fo.baum(), api.zeitalterNummer() - 1);
    const k = fo.knoten(wahl, za), st = fo.stufe(za, wahl), gz = fo.gesperrt(wahl), frei = !gz && !sperre() && st < 12;
    zaehlen(q("#tpunkte"), api.guthaben(), api.zahlRuhig);
    q("#tpunkte").style.setProperty("--muenze", api.geldBild().replace(/url\("?([^")]+)"?\)/, (_, u) => `url("${new URL(u, document.baseURI)}")`));
    txt(q("#tstand").firstChild, "Level " + fo.summe(za) + "/" + fo.summeMax());
    txt(q("#tstand").lastChild, "Baupläne " + api.bauplaene.tech() + "/" + TECH_PLAENE);
    reiter.forEach((b, i) => {
      b.setAttribute("aria-selected", i === za);
      b.classList.toggle("zu", !fo.offen(i));
      b.classList.toggle("neu", fo.moeglichIn(i) > 0);
    });
    const letzter = Math.max(fo.baum(), api.zeitalterNummer() - 1, ...reiter.map((_, i) => (fo.summe(i) ? i : 0))) + 1;
    [reiter, felder].forEach((l) => l.forEach((b, i) => (b.style.display = i > letzter ? "none" : "")));
    const weiter = fo.naechster(za);
    felder.forEach((p, z) => {
      p.classList.toggle("zu", zu(z));
      p.dataset.zu = zuText(z);
      p.querySelectorAll(".kt").forEach((b, i) => {
        const s = fo.stufe(z, i);
        b.hidden = !fo.sichtbar(z, i);
        const a = fo.knoten(i, z);
        txt(b.children[1], a.name);
        if (a.stueck) b.firstElementChild.style.background = api.raketenBild() + " center/contain no-repeat";
        else (b.firstElementChild.style.background = ""), (b.firstElementChild.style.backgroundPosition = -66 * a.bild + "px 0");
        txt(b.lastElementChild, fo.gesperrt(i) || fo.hatPlan(z, i) ? s + "/12" : "🔒 Plan");
        b.classList.toggle("leer", !s);
        b.classList.toggle("schloss", !s && (!!fo.gesperrt(i) || !fo.hatPlan(z, i) || !fo.erreichbar(z, i)));
        const geht = !api.ausbauLauf("tech") && fo.kaufbar(z, i, 1) > 0;
        b.classList.toggle("bereit", geht);
        b.classList.toggle("up", geht);
        b.classList.toggle("naechster", z === za && i === weiter);
        b.classList.toggle("wahl", z === za && i === wahl);
        b.setAttribute("aria-pressed", z === za && i === wahl);
      });
      p.querySelectorAll("path").forEach((l) => {
        const i = +l.dataset.n;
        l.style.display = fo.vor(i).includes(+l.dataset.v) && fo.sichtbar(z, +l.dataset.v) && fo.sichtbar(z, i) ? "" : "none";
        l.classList.toggle("an", fo.stufe(z, i) > 0);
      });
    });
    funken(felder, za, wahl);
    const baum = q("#tbaum"), ziel = felder[za].offsetLeft - felder[0].offsetLeft;
    if (!wischt && baum.clientWidth && Math.abs(baum.scrollLeft - ziel) > 4) baum.scrollTo({ left: ziel });
    const feld = q("#tfeld"), kn = felder[za].querySelectorAll(".kt")[wahl], stelle = feld.clientHeight ? za + "," + wahl : "";
    if (stelle && stelle !== gerollt) {
      if (kn.offsetTop + 50 > feld.scrollTop + feld.clientHeight) feld.scrollTop = kn.offsetTop + 50 - feld.clientHeight;
      else if (kn.offsetTop - 50 < feld.scrollTop) feld.scrollTop = kn.offsetTop - 50;
    }
    gerollt = stelle;
    const platz = wahl === 0 ? api.raketenPlatz() : 0, lauf = api.ausbauLauf("tech"), pr = (x) => String(+x.toFixed(1)).replace(".", ",") + " %";
    tKarte.zeigen({
      art: "tech", i: [za, wahl], lauf, geld: api.guthaben(), kacheln: [], name: k.name, zeile: "Stufe " + st + "/12", balken: st, sinn: TECH[k.name],
      wert: "+" + (k.stueck ? st : pr(k.prozent * st)), nachher: frei ? "+" + (k.stueck ? st + 1 : pr(k.prozent * (st + 1))) : "", preis: frei ? fo.kosten(za, wahl, 1) : 0, zeit: api.bauzeit(st),
      info: gz || k.text, zusatz: [!gz && k.dazu && (k.dazuJe > 0 ? "+" : "−") + pr(Math.abs(k.dazuJe * st)) + " " + k.dazu, !gz && sperre() && (fo.offen(za) && !fo.hatPlan(za, wahl) ? "Fundort: " + api.bauplaene.quellenText("tech") + "." : sperre()), platz && "Raketen-Platz: Baum " + platz],
      grund: frei ? "" : gz ? "Gesperrt" : st >= 12 ? "Fertig" : fo.offen(za) && !fo.hatPlan(za, wahl) ? "🔒 Bauplan fehlt" : "Gesperrt",
    }, api.zahl);
    if (lief && !lauf && fo.stufe(...lief.i) === lief.n) aufgehen(felder[lief.i[0]], lief.i[1], KNOTEN.map((_, i) => i).filter((i) => fo.vor(i).includes(lief.i[1]) && !fo.stufe(lief.i[0], i) && fo.sichtbar(lief.i[0], i)));
    lief = lauf;
    felder.forEach((p, z) => p.querySelectorAll(".kt").forEach((b, i) => {
      const hier = lauf?.art === "tech" && lauf.i[0] === z && lauf.i[1] === i;
      b.classList.toggle("laeuft", hier);
      if (hier) txt(b.lastElementChild, restKurz(lauf.rest));
    }));
  }
  reiter.forEach((b, i) =>
    b.addEventListener("click", () => {
      if (zu(i)) return api.meldung(zuText(i));
      za = i;
      wahl = 0;
      zeichnen();
    }),
  );
  felder.forEach((p, z) => p.querySelectorAll(".kt").forEach((b, i) => b.addEventListener("click", () => (zu(z) ? api.meldung(zuText(z)) : ((za = z), (wahl = i), zeichnen())))));
  q("#tbaum").addEventListener("scroll", () => {
    clearTimeout(wischt);
    wischt = setTimeout(() => {
      const br = felder[1].offsetLeft - felder[0].offsetLeft;
      if (!br) return (wischt = 0);
      const z = Math.max(0, Math.min(11, Math.round(q("#tbaum").scrollLeft / br)));
      if (z !== za) (za = z), (wahl = 0);
      zeichnen();
      wischt = 0;
    }, 160);
  });
  const tKarte = ausbauKarte(q("#t-ab"), {
    neu: () => zeichnen(),
    kaufen() {
      if (fo.gesperrt(wahl)) return api.meldung(fo.gesperrt(wahl));
      if (fo.stufe(za, wahl) >= 12) return api.meldung("Schon auf Stufe 12");
      if (sperre()) return api.meldung(sperre() + (fo.hatPlan(za, wahl) || !fo.offen(za) ? "" : ". Fundort: " + api.bauplaene.quellenText("tech")));
      if (wartet(api, "tech")) return;
      const n = fo.forschen(za, wahl, 1);
      if (!n) return api.meldung("Zu wenig Geld");
      api.zaehlen("forschung", n);
      api.geaendert();
    },
  });
  return zeichnen;
}


const G44 = (x, y, art = "") => `<i class="g ${art}" style="--x:${x};--y:${y}"></i>`;
const kachel = (x, y, name) => `<button class="kl" type="button">${G44(x, y)}<span>${name}</span><b></b></button>`;
const kinder = (e) => [...e.children];
const vorzeichen = (e, v) => {
  e.classList.toggle("plus", v >= 0);
  e.classList.toggle("minus", v < 0);
};
const proz = (v) => (v < 0 ? "−" : "+") + String(+Math.abs(v).toFixed(1)).replace(".", ",") + " %";

export function haushaltSeite(fenster, api) {
  const { haushalt, zahl } = api;
  const wert = (x, name) => `<div class="wt">${G44(x, 0)}<div><span class="mu">${name}</span><br><b></b></div></div>`;
  const q = seiteBauen(
    fenster,
    '<section id="geld-seite"><div class="gs an" id="haushalt"><div id="strasse"><div id="hhaus"><i class="hb"></i><span class="h">Zuhause</span></div><div id="hfirma"><i class="hb"></i><span class="h"></span></div></div>' +
      '<div class="zl" id="hjob"><i class="hb"></i><div><span class="h"></span><br><span class="mu"></span></div><b></b></div>' +
      ausbauHtml("h", []) +
      `<div id="hwerte">${wert(0, "Einnahmen")}${wert(2, "")}${wert(3, "Sparzins")}${wert(4, "Schulden")}</div>` +
      '<div class="fuss" id="hsumme"><span>Übrig pro Stunde</span><b class="go"></b></div></div></section>',
  );
  const hKarte = ausbauKarte(q("#h-ab"), {
    neu: () => zeichnen(),
    kaufen() {
      if (!api.frei("firma")) return api.meldung("Die Firma kommt mit Zeitalter " + api.abZeitalter("firma"));
      if (haushalt.firmaVoll()) return api.meldung("Höchste Stufe");
      if (wartet(api, "firma")) return;
      if (!haushalt.firmaAusbauen()) return api.meldung("Zu wenig Geld");
      api.geaendert();
    },
  });
  function zeichnen() {
    const z = api.zeitalterNummer(), j = haushalt.job(), h = api.stand(), bremse = 1 - haushalt.bremse();
    const lohn = haushalt.gehaltProMinute() * 60, ertrag = haushalt.firmaEinkommenProMinute() * 60, zins = haushalt.zinsProTag();
    const ein = (lohn + ertrag) * bremse, firmaDa = api.frei("firma"), voll = haushalt.firmaVoll();
    q("#haushalt").style.setProperty("--za", z - 1);
    txt(q("#hfirma .h"), j.firma);
    q("#hfirma").style.filter = h.firma ? "" : "grayscale(1) brightness(.45)";
    txt(q("#hjob .h"), j.job);
    txt(q("#hjob .mu"), "Dein Job in Zeitalter " + z);
    txt(q("#hjob>b"), "+" + zahl(lohn) + " / Std.");
    const jeStd = (n) => "+" + zahl(haushalt.firmaEinkommenProMinute(n) * 60) + " / Std.";
    hKarte.zeigen({
      art: "firma", i: 0, lauf: api.ausbauLauf("firma"), geld: api.guthaben(), kacheln: [], name: j.firma, sinn: "Deine Firma bringt jede Stunde Geld, auch wenn du nicht kämpfst.", zeile: "Stufe " + h.firma, balken: voll ? 12 : h.firma % 12,
      knopf: h.firma ? "" : "Gründen", preis: firmaDa && !voll ? haushalt.firmaKosten() : 0, zeit: api.bauzeit(h.firma), wert: jeStd(h.firma), nachher: firmaDa && !voll ? jeStd(h.firma + 1) : "",
      info: h.firma || !firmaDa ? "" : "Noch nicht gegründet", grund: !firmaDa ? "ab Zeitalter " + api.abZeitalter("firma") : voll ? "Fertig" : "",
    }, zahl);
    const w = kinder(q("#hwerte")).map((e) => e.querySelector("b"));
    txt(w[0], zahl(ein) + " / Std.");
    txt(q("#hwerte").children[1].querySelector(".mu"), j.rechnungen);
    txt(w[1], zahl(haushalt.rechnungProStunde()) + " / Std.");
    txt(w[2], api.frei("bank") ? String(+(zins * 100).toFixed(1)).replace(".", ",") + " % am Tag" : "ab Zeitalter " + api.abZeitalter("bank"));
    txt(w[3], h.schulden > 0 ? zahl(h.schulden) : "Keine");
    const rest = ein + haushalt.zinsenProTag() / 24 - haushalt.rechnungProStunde();
    txt(q("#hsumme b"), (rest < 0 ? "−" : "+") + zahl(Math.abs(rest)));
  }
  return zeichnen;
}

const AKTIEN = ["Feuerstein", "Mammutmilch", "Muschel & S.", "Banana Bank", "Kuhfladen", "Bronze-Bros", "Krösus Gold", "MoonCoin"];

export function tradingSeite(fenster, api) {
  const { farm, zahl } = api;
  const q = seiteBauen(
    fenster,
    '<section id="geld-seite"><div class="gs an" id="trading"><div id="twerte">' + AKTIEN.map((n, i) => kachel(i, 1, n)).join("") + "</div>" +
      '<div id="tchart"><div id="tkurs"><span class="h"></span><b></b><em></em></div><i class="g" id="ttier"></i><svg viewBox="0 0 389 190" preserveAspectRatio="none" aria-hidden="true"><path class="fl"/><path class="ln"/></svg></div>' +
      `<div id="tnews">${G44(7, 0)}<span>Der Markt ist ruhig</span></div>` +
      '<div class="zl" id="tdepot"><div><span class="h"></span><br><span class="mu"></span></div><b></b></div>' +
      '<div id="tknopf"><button class="mal" type="button">×1</button><button class="mal" type="button">×12</button><button class="mal" type="button">MAX</button><button class="kn kauf" id="tkauf" type="button">Kaufen<small></small></button><button class="kn verk" id="tverk" type="button">Verkaufen<small></small></button></div></div></section>',
  );
  const MENGEN = [1, 12, Infinity], tasten = kinder(q("#twerte")), mengen = [...q("#tknopf").querySelectorAll(".mal")];
  let wahl = 0, menge = 0;
  const komma = (n) => (n < 1000 ? n.toFixed(2).replace(".", ",") : zahl(n));
  const wandel = (id) => {
    const v = farm.verlauf(id);
    return v.length > 1 ? (v[v.length - 1] / v[0] - 1) * 100 : 0;
  };
  const kaufbar = (w) => Math.min(MENGEN[menge], Math.floor(api.guthaben() / farm.preis(w.id)));
  const verkaufbar = (w) => Math.min(MENGEN[menge], farm.depot(w.id).stueck);
  function zeichnen() {
    const alle = farm.alleWerte(), w = alle[wahl], p = farm.preis(w.id), d = wandel(w.id), v = farm.verlauf(w.id), depot = farm.depot(w.id);
    tasten.forEach((b, i) => {
      const offen = farm.offen(alle[i]), x = wandel(alle[i].id);
      b.classList.toggle("leer", !offen);
      txt(b.lastElementChild, offen ? proz(x) : "ab ZA " + alle[i].ab);
      vorzeichen(b.lastElementChild, x);
      b.classList.toggle("wahl", i === wahl);
      b.setAttribute("aria-pressed", i === wahl);
    });
    txt(q("#tkurs .h"), w.name);
    txt(q("#tkurs b"), komma(p));
    txt(q("#tkurs em"), proz(d));
    vorzeichen(q("#tkurs em"), d);
    q("#ttier").style.cssText = "--x:" + (d >= 0 ? 5 : 6) + ";--y:0";
    const lo = Math.min(...v), hi = Math.max(...v);
    const l = v.map((y, i) => ((i * 389) / Math.max(1, v.length - 1)).toFixed(1) + " " + (180 - ((y - lo) / (hi - lo || 1)) * 165).toFixed(1)).join("L");
    q("#tchart").style.setProperty("--f", d >= 0 ? "#34d399" : "#f87171");
    q("#tchart .ln").setAttribute("d", l ? "M" + l : "");
    q("#tchart .fl").setAttribute("d", l ? "M" + l + "L389 190L0 190Z" : "");
    txt(q("#tdepot .h"), depot.short ? "Alte Short-Wette" : "Depot: " + zahl(depot.stueck) + " Stück");
    txt(q("#tdepot .mu"), depot.short ? "Verkaufen schließt sie" : depot.stueck ? "Gekauft für " + komma(depot.einstieg) + " je Stück" : "Noch nichts gekauft");
    txt(q("#tdepot>b"), (depot.gewinn < 0 ? "−" : depot.gewinn > 0 ? "+" : "") + zahl(Math.abs(depot.gewinn)));
    vorzeichen(q("#tdepot>b"), depot.gewinn);
    mengen.forEach((m, i) => m.setAttribute("aria-pressed", i === menge));
    const k = kaufbar(w), n = verkaufbar(w);
    txt(q("#tkauf small"), !farm.offen(w) ? "ab Zeitalter " + w.ab : k ? zahl(k) + " für " + komma(k * p) : fehlen(p, api.guthaben()));
    txt(q("#tverk small"), depot.short ? "Short schließen" : n ? zahl(n) + " für " + komma(n * p) : "Nichts da");
  }
  tasten.forEach((b, i) => b.addEventListener("click", () => ((wahl = i), zeichnen())));
  mengen.forEach((b, i) => b.addEventListener("click", () => ((menge = i), zeichnen())));
  const fertig = () => (zeichnen(), api.geaendert());
  q("#tkauf").addEventListener("click", () => {
    const w = farm.alleWerte()[wahl], n = kaufbar(w);
    if (!farm.offen(w)) return api.meldung("Kommt mit Zeitalter " + w.ab);
    if (!n || !farm.eroeffnen(w.id, "long", n * farm.preis(w.id))) return api.meldung("Zu wenig Geld");
    fertig();
  });
  q("#tverk").addEventListener("click", () => {
    const w = farm.alleWerte()[wahl], erg = farm.verkaufen(w.id, verkaufbar(w));
    if (erg === null) return api.meldung("Du hast keine Stücke");
    api.meldung("Verkauft: " + (erg < 0 ? "−" : "+") + zahl(Math.abs(erg)) + " Gewinn");
    fertig();
  });
  return (nachricht) => {
    if (nachricht) txt(q("#tnews span"), nachricht);
    zeichnen();
  };
}

function teilZustand(api, id) {
  const teile = api.teile, g = teile.besteQ(id), l = teile.level(id);
  const pr = (x) => "+" + String(Math.round(x * 10) / 10).replace(".", ",") + " %", grund = teile.fertig(id) ? "Fertig" : teile.fehltPlan(id) ? "🔒 Bauplan fehlt" : "";
  return { g, l, bereit: teile.baubar(id), prozent: pr(teile.prozent(id)),
    karte: { art: "teile", i: id, kacheln: [], zeile: g < 0 ? "Bauplan fehlt" : "Qualität " + (g + 1) + ", Level " + l + "/12", balken: l, wert: pr(teile.prozent(id)), nachher: grund ? "" : pr(teile.prozent(id, 1)), preis: grund ? 0 : teile.kosten(id), zeit: api.bauzeit(l), grund },
    name: g < 0 ? "🔒 Plan" : "Lv " + l };
}
function teilAusbauen(api, id) {
  if (api.teile.fertig(id)) return api.meldung("Schon auf höchster Stufe");
  if (api.teile.fehltPlan(id)) return api.meldung("🔒 Bauplan fehlt. Fundort: " + api.bauplaene.quellenText("teil") + ". Zeitmaschine ab Zeitalter 10, Mining ab Zeitalter 12");
  if (wartet(api, "teile", id)) return;
  if (!api.teile.ausbauen(id)) return api.meldung("Zu wenig Geld");
  api.geaendert();
}

export function miningSeite(fenster, api) {
  const { farm, teile, zahl } = api;
  const RECHNER = ["Netbook", "Laptop", "Tower-PC", "Büro-PC", "Profi-PC", "Gaming-PC", "2× Grafik", "Grafik-Rig", "Schrank", "Server", "Halle", "Miner"], RECHNER_BILD = [[0, 2], [0, 7], [1, 7], [1, 2], [2, 7], [2, 2], [3, 7], [3, 2], [4, 7], [4, 2], [5, 7], [5, 2]];
  const STROM = ["Steckdose", "Balkon", "Windrad", "Solar", "Solarpark", "Windpark", "Biogas", "Wasser", "Staudamm", "Erdwärme", "Fusion", "Kraftwerk"];
  const STROM_BILD = [[6, 2], [0, 6], [1, 6], [7, 2], [2, 6], [3, 6], [4, 6], [0, 3], [5, 6], [6, 6], [7, 6], [1, 3]], R = RECHNER.length, S = STROM.length, TEILE = ["Öko-Strom", "Rechnerteil", "Netzteil", "Kühlung", "Internet", "Regal"];
  const TEIL_ID = ["mi-oekostrom", "mi-rechnerteil", "mi-netzteil", "mi-kuehlung", "mi-internet", "mi-regal"], AUSBAU = [null, null, "netzteil", "kuehlung", "internet", "regale"];
  const q = seiteBauen(
    fenster,
    '<section id="geld-seite"><div class="gs an" id="mining"><div id="mraum"></div><div id="mzeile"><span><span class="mu">Ertrag</span> <b class="go"></b></span><span><span class="mu">Strom</span> <b></b></span><span><span class="mu">Plätze</span> <b></b></span></div>' +
      '<div class="kr" id="mrechner">' + RECHNER.map((n, i) => kachel(...RECHNER_BILD[i], n)).join("") + '</div><div class="kr vier" id="mstrom">' + STROM.map((n, i) => kachel(...STROM_BILD[i], n)).join("") + '</div><div class="kr" id="mteile">' + TEILE.map((n, i) => kachel(2 + i, 3, n)).join("") + "</div>" +
      ausbauHtml("m", []) + '</div></section>',
  );
  let wahl = 0, raum = null;
  const tasten = [...kinder(q("#mrechner")), ...kinder(q("#mstrom")), ...kinder(q("#mteile"))];
  const preisText = (x) => (x >= 100 ? zahl(x) : x.toLocaleString("de-DE", { maximumSignificantDigits: 3 }));
  function zeichnen() {
    const re = farm.rechnerListe(), strom = farm.energieListe(), kosten = farm.stromProStunde(), z = kinder(q("#mzeile")).map((e) => e.lastElementChild);
    txt(z[0], farm.allesVerteilt() ? "alle 21 Mio. ₿ voll" : api.btc(farm.btcProStunde()) + " ₿ / Std.");
    txt(z[1], farm.allesVerteilt() ? "aus" : farm.stromFehlt() ? "Geld fehlt" : kosten > 0 ? "−" + preisText(kosten) + " / Std." : "0 / Std.");
    txt(z[2], farm.anzahlRechner() + " / " + farm.plaetze());
    const jetzt = re.map((r) => r.anzahl).join();
    if (jetzt !== raum) {
      raum = jetzt;
      let platz = 0, html = "";
      for (let i = re.length - 1; i >= 0; i--)
        for (let m = 0; m < re[i].anzahl && platz < 40; m++, platz++) {
          const s = platz >> 1;
          html += `<i class="g lauf" style="--x:${RECHNER_BILD[i][0]};--y:${RECHNER_BILD[i][1]};left:${[0.207, 0.402, 0.6, 0.796][s % 4] * 405 + (platz % 2 ? 12 : -12)}px;top:${[0.387, 0.4975, 0.608, 0.719, 0.82][4 - (s >> 2)] * 225.8}px;animation-delay:-${(platz * 0.37) % 1.6}s"></i>`;
        }
      q("#mraum").innerHTML = html;
    }
    tasten.forEach((b, i) => {
      b.classList.toggle("wahl", i === wahl);
      b.setAttribute("aria-pressed", i === wahl);
    });
    kinder(q("#mrechner")).forEach((b, i) => {
      txt(b.lastElementChild, re[i].offen ? "×" + re[i].anzahl : "ZA " + re[i].ab);
      b.classList.toggle("leer", !re[i].anzahl);
    });
    kinder(q("#mstrom")).forEach((b, i) => {
      txt(b.lastElementChild, preisText(strom[i].preisJeWattStunde) + " / Wh");
      b.classList.toggle("leer", i > farm.energieStufe());
      b.style.setProperty("--q", i === farm.energieStufe() ? "#10B981" : "#2A3346");
    });
    kinder(q("#mteile")).forEach((b, i) => {
      const t = teilZustand(api, TEIL_ID[i]);
      txt(b.lastElementChild, AUSBAU[i] ? "St. " + farm.teilStufe(AUSBAU[i]) + "/" + farm.teilMax() : t.name);
      b.style.setProperty("--q", t.g < 0 ? "#3a465c" : api.farbe(t.g));
    });
    mKarte.zeigen({ lauf: null, geld: api.guthaben(), kacheln: [], ...karte() }, zahl);
  }
  function karte() {
    const alles = farm.allesVerteilt() ? "alle 21 Mio. ₿ voll" : "";
    if (wahl < R) {
      const r = farm.rechnerListe()[wahl];
      return { name: r.name, knopf: "Kaufen", zeile: "×" + r.anzahl, balken: 0, wert: "", info: "Leistung " + zahl(r.hash) + ", braucht " + String(r.watt).replace(".", ",") + " W", preis: farm.rechnerPreis(r), grund: !r.offen ? "ab Zeitalter " + r.ab : alles || (farm.anzahlRechner() >= farm.plaetze() ? "Kein Platz, erst Regale ausbauen" : "") };
    }
    if (wahl < R + S) {
      const i = wahl - R, s = farm.energieListe()[i], da = i <= farm.energieStufe();
      return { name: s.name, knopf: "Kaufen", zeile: "Stufe " + (i + 1) + "/12", balken: i + 1, wert: "", info: "Strom kostet " + preisText(s.preisJeWattStunde) + " je Wattstunde", preis: s.kauf, grund: da ? "Gekauft" : alles };
    }
    const i = wahl - R - S, t = teilZustand(api, TEIL_ID[i]), aus = AUSBAU[i], name = teile.alle().find((x) => x.id === TEIL_ID[i]).name, lauf = api.ausbauLauf("farm");
    if (!aus || (lauf?.art === "teile" ? lauf.i === TEIL_ID[i] : t.bereit)) return { ...t.karte, lauf, name, info: "Leistung" };
    const st = farm.teilStufe(aus), voll = st >= farm.teilMax();
    return { art: "farm", i: aus, lauf, name, zeile: "Stufe " + st + "/" + farm.teilMax(), balken: st, wert: "", info: farm.teileListe().find((x) => x.id === aus).text, zusatz: "Leistung " + t.prozent, preis: voll ? 0 : farm.teilKosten(aus), zeit: api.bauzeit(st), grund: voll ? "Höchste Stufe" : "" };
  }
  tasten.forEach((b, i) => b.addEventListener("click", () => ((wahl = i), zeichnen())));
  const mKarte = ausbauKarte(q("#m-ab"), {
    neu: () => zeichnen(),
    kaufen() {
      let fehler;
      if (wahl < R) fehler = farm.rechnerKaufen(farm.rechnerListe()[wahl]);
      else if (wahl < R + S) fehler = farm.energieKaufen(wahl - R);
      else {
        const i = wahl - R - S;
        if (!AUSBAU[i] || teile.baubar(TEIL_ID[i])) return teilAusbauen(api, TEIL_ID[i]);
        if (wartet(api, "farm")) return;
        fehler = farm.teilKaufen(AUSBAU[i]);
      }
      if (fehler) return api.meldung(fehler);
      api.geaendert();
    },
  });
  return zeichnen;
}


export function zeitreiseSeite(fenster, api) {
  const { teile } = api, ids = teile.alle().filter((t) => t.gruppe === "zeit");
  const q = seiteBauen(
    fenster,
    '<section id="zeit-seite"><div id="zkopf"><span class="h go"></span><b id="zpunkte" class="go" title="Neue Perma-Punkte"></b><span id="zperma"></span></div><div id="zbuehne"><i id="zmaschine"></i><i id="zwirbel"></i><span class="h" id="zstand"></span></div>' +
      '<div class="kr" id="zteile">' + ids.map((t) => `<button class="kl" type="button">${G44(t.nr % 8, t.nr < 8 ? 4 : 5)}<span>${t.name}</span><em></em><small>${t.kurz || t.text}</small><b></b></button>`).join("") + "</div>" +
      ausbauHtml("zm", []) +
      '<div id="zsprung"><div><span>Alles bleibt</span><span id="zgegner"></span><span>Start in Zeitalter 1</span></div><button class="kn lk-haupt" id="zstart" type="button">Zeitreise<small></small></button></div></section>',
  );
  let wahl = 0, film;
  const karten = kinder(q("#zteile"));
  function zeichnen() {
    const da = ids.filter((t) => teile.besteQ(t.id) >= 0).length, auf = api.zeitreiseFrei();
    txt(q("#zkopf .h"), "Zeitreisen: " + api.zeitreisen() + (api.zeitreisen() ? ", Level " + api.reise().level + " (Ertrag +" + Math.round((api.reise().ertrag - 1) * 100) + " %)" : ""));
    txt(q("#zperma"), api.permaPunkte() + " Perma-Punkte");
    q("#zmaschine").style.setProperty("--m", da === ids.length ? 2 : da ? 1 : 0);
    q("#zwirbel").classList.toggle("an", da === ids.length);
    if (da === ids.length && !film && !stillt("werkstatt")) {
      const m = q("#zmaschine");
      film = schleifenFilm("bilder/video/zeitmaschine.mp4", () => m.classList.remove("film"));
      film.onplaying = () => m.classList.add("film");
      m.append(film);
    }
    txt(q("#zstand"), da === ids.length ? "Zeitmaschine läuft" : da + "/" + ids.length + " Teile");
    karten.forEach((b, i) => {
      const t = teilZustand(api, ids[i].id);
      txt(b.lastElementChild, t.name);
      txt(b.children[2], t.prozent);
      b.classList.toggle("leer", t.g < 0);
      b.classList.toggle("up", !!t.bereit && !api.ausbauLauf("teile", ids[i].id));
      b.style.setProperty("--q", t.g < 0 ? "#3a465c" : api.farbe(t.g));
      b.classList.toggle("wahl", wahl === i);
      b.setAttribute("aria-pressed", wahl === i);
    });
    const t = teilZustand(api, ids[wahl].id);
    zmKarte.zeigen({ ...t.karte, lauf: api.ausbauLauf("teile", ids[wahl].id), geld: api.guthaben(), name: ids[wahl].name, info: ids[wahl].text }, api.zahl);
    txt(q("#zpunkte"), "+" + api.neuePunkte());
    txt(q("#zgegner"), api.gegnerFaktor() > 1 ? "Gegner ×" + api.gegnerFaktor().toFixed(2).replace(".", ",") : "Gegner gleich stark");
    q("#zstart").classList.toggle("zu", !auf);
    txt(q("#zstart small"), auf ? "starten" : "nach Boss 12");
  }
  karten.forEach((b, i) => b.addEventListener("click", () => ((wahl = i), zeichnen())));
  const zmKarte = ausbauKarte(q("#zm-ab"), { neu: () => zeichnen(), kaufen: () => teilAusbauen(api, ids[wahl].id) });
  q("#zstart").addEventListener("click", () => (api.zeitreiseFrei() ? api.zeitreise() : api.meldung("Die Zeitreise öffnet sich nach dem Boss von Zeitalter 12")));
  return zeichnen;
}


const LOOK = [["rahmen", "Rahmen"], ["metall", "Metall"], ["schrift", "Schrift"], ["schildFarbe", "Schild"]];
const SCHLOSS = '<button class="lk-feld lk-zu" type="button" aria-label="Gesperrt">🔒</button>';

export function mechSeite(fenster, api) {
  const { bauteile: bt, drohne: dr, zahl } = api;
  const dez = (v) => (v < 0 ? "−" : "+") + String(Math.round(Math.abs(v) * 100) / 100).replace(".", ",") + " %";
  const p = (v) => String(Math.round(v * 1000) / 10).replace(".", ",") + " %";
  const q = seiteBauen(
    fenster,
    '<link rel="stylesheet" href="css/zentrale.css?v=251"><link rel="stylesheet" href="css/zentrale-effekte.css?v=251"><link rel="stylesheet" href="css/zentrale-holo.css?v=251"><link rel="stylesheet" href="css/bauteil-ansicht.css?v=251"><link rel="stylesheet" href="css/teil-bild.css?v=251"><section id="ausruestung-bereich"><div id="werte-zeile"><span><span class="go">DPS</span> <b id="dps"></b></span><span><span class="go">Kampfkraft</span> <b id="kk2"></b></span><button id="wertknopf" type="button" data-nr="4"><b>Alle Werte ›</b><small></small></button></div>' +
      '<div id="buehne"><canvas id="mechbild" width="810" height="692" role="img" aria-label="Dein Mech"></canvas><i id="vschatten" aria-hidden="true"></i><img id="pultbild" alt=""><img id="vater" alt=""><img id="vatertipp" alt=""><img id="vatertipp2" alt="">' + buehneHtml + holoHtml + '<div id="mszene" hidden></div></div>' + platzHtml() +
      '<div id="auswahl" hidden><div id="wahlkopf"><b class="h" id="wahltitel"></b><button id="wahlzu" type="button" aria-label="Auswahl schließen">✕</button></div><p id="vatersatz" hidden></p>' +
      '<div class="seite" id="bauteile">' + karteHtml +
      '<div id="evo"><b class="go" id="evotext"></b><div class="bal"><i id="evobalken"></i></div><span id="evozahl"></span></div></div>' +
      '<div class="seite" id="munition">' + '<div id="mwahl">' + MUNITION.map((m, i) => `<button type="button" aria-label="${m.name}"><i style="background:url(bilder/ui/muni-12.webp) ${(100 * i) / 11}% center/1200% auto no-repeat"></i><b></b></button>`).join("") + "</div>" +
      ausbauHtml("mun", MUNI_UPDATES.map(([name, bild]) => ({ name, bild: `url(bilder/gemini/upgrade-symbole/${bild}.webp) center/contain no-repeat` }))) +
      '<button id="mbild" type="button" style="width:100%;margin-top:6px;padding:8px;border-radius:8px;border:1px solid #2b6c8f;background:#0d2236;color:inherit;font:inherit"></button></div>' +
      '<div class="seite" id="drohne">' + ausbauHtml("d", SAMMEL_UPDATES.map(([name, bild]) => ({ name, bild: `url(bilder/gemini/upgrade-symbole/${bild}.webp) center/contain no-repeat` })), "dr") + "</div>" +
      '<div class="seite" id="aussehen"><video id="mechdreh" muted playsinline preload="none" aria-hidden="true"></video><p class="lk-info">Wähle, wie dein Mech aussieht. Menüs und Knöpfe bekommen seine Farbe. Deine Werte bleiben gleich.</p><h4 class="h">Mech</h4><div id="skins" class="lk-reihe">' + Array.from({ length: 12 }, (_, i) => `<button class="lk-feld" type="button" hidden><img alt=""><b>Evo ${i + 1}</b></button>`).join("") + SCHLOSS + "</div>" +
      '<h4 class="h">Schmuck</h4><p class="lk-info">Kostenlos und nur im Kampf zu sehen. Höchstens 2 Teile: Ein drittes ersetzt das ältere. Nochmal antippen legt ein Teil ab.</p><div id="schmuck" class="lk-reihe" role="group">' + SCHMUCK.map(([, name]) => `<button class="lk-feld" type="button"><canvas width="120" height="96" aria-hidden="true"></canvas><b>${name}</b></button>`).join("") + "</div>" +
      LOOK.map(([art, name]) => `<h4 class="h">${name}</h4><div class="lk-reihe" role="group" data-art="${art}"><button class="lk-feld lk-mech" type="button">${art === "metall" ? "Kein Metall" : "Wie mein Mech"}</button>` + Array.from({ length: 12 }, (_, i) => `<button class="lk-feld lk-farbe${art === "metall" ? " lk-metall" : ""}" type="button" hidden><i>${art === "schrift" ? "12:21" : art === "metall" ? METALLE[i] : ""}</i></button>`).join("") + SCHLOSS + "</div>").join("") + "</div>" +
      '<div class="seite" id="werte"><dl></dl><p id="wsinn" aria-live="polite">Tippe einen Wert an, dann steht hier, was er macht.</p></div>' +
      '<div class="seite" id="ziel">' + ausbauHtml("z", ZIEL_UPDATES.map((u, i) => ({ name: u[0], bild: "url(bilder/drohne/ziel-" + (u[2] || String(i + 1).padStart(2, "0")) + ".webp) center/contain no-repeat" }))) +
      '<div class="h" style="padding:6px 8px">Ziel-Drohne: markiert Gegner, der Mech greift sie an. Geld und Baupläne bringt die Sammel-Drohne</div></div>' +
      '<div class="seite" id="schild">' + ausbauHtml("s", Array.from({ length: SCHILD_STUFEN }, (_, i) => ({ name: "Stufe " + (i + 1), bild: "url(bilder/gemini/upgrade-symbole/schutzschild.webp) center/contain no-repeat" }))) + '<p>Fängt Treffer ab, bevor der Mech Leben verliert. Lädt sich nach 2 Sekunden ohne Treffer wieder auf.</p><div id="schips"></div></div>' +
      '<div class="seite" id="waffe"><slot name="waffe"></slot></div>' +
      '<div class="seite" id="raketen"><p id="rzu">Raketen sind noch gesperrt.</p><slot name="raketen"></slot></div></div></section>',
  );
  const alle = (w) => [...q(".uhtml").querySelectorAll(w)];
  for (const [name, elemente] of Object.entries(api.fremd)) for (const e of elemente) (e.slot = name), q(".uhtml").getRootNode().host.append(e);
  const teile = alle(".pl"), reiter = Array.from({ length: 9 }, (_, i) => q(`[data-nr="${i}"]`)), seiten = alle(".seite"), munis = alle("#mun-ab .ab-k"), mtypen = alle("#mwahl button"), drohnen = alle(".dr"), skins = alle("#skins .lk-feld:not(.lk-zu)"), schmuck = alle("#schmuck .lk-feld"), looks = alle("[data-art]").map((d) => ({ art: d.dataset.art, name: d.previousElementSibling.textContent, felder: [...d.querySelectorAll(".lk-feld:not(.lk-zu)")] })), schloesser = alle(".lk-zu");
  let tab = -1, wahl = 0, gezeigt = -1, malt = false, mWahl = bt.muniOffen() - 1, mUp = 0, zWahl = 0, dWahl = 0;
  const gesucht = (evo) => "Nächster Bauplan: " + api.bauplaene.fundort(bt.nummer(wahl, evo));
  const muniZu = () => (mWahl >= bt.evo() ? "Kommt mit Evo " + (mWahl + 1) : "Bauplan: Zeitalter " + mWahl + ", Level 90");
  const fehlt = () => !bt.hatPlan(wahl);
  let gemalt = 0, steht = 0, holoWerte = [];
  function malen(jetzt = performance.now()) {
    if (fenster.hidden || document.hidden) {
      const v = q("#mechdreh");
      v.pause();
      if (fenster.hidden && v.currentTime) v.currentTime = 0;
      return void (malt = false);
    }
    malt = true;
    stillt("werkstatt") ? setTimeout(requestAnimationFrame, 250, malen) : requestAnimationFrame(malen);
    if (jetzt - gemalt < (window.EFFEKTE === "voll" ? 15 : 30)) return;
    gemalt = jetzt;
    if (steht !== api.ansicht()) aufstellen(q, (steht = api.ansicht()));
    api.malen(q("#mechbild"));
    armTakt(q, jetzt);
    holoTakt(q, { ansicht: steht, platz: tab, werte: holoWerte, jetzt });
  }
  function dreh(evo) {
    const v = q("#mechdreh"), datei = { 1: "bilder/video/mech-evo1-wartung.mp4", 2: "bilder/video/mech-evo2-wartung.mp4", 3: "bilder/video/mech-evo3-wartung.mp4", 4: "bilder/video/mech-evo4-wartung.mp4", 5: "bilder/video/mech-evo5-wartung.mp4", 6: "bilder/video/mech-evo6-wartung.mp4", 7: "bilder/video/mech-evo7-wartung.mp4", 8: "bilder/video/mech-evo8-wartung.mp4", 9: "bilder/video/mech-evo9-wartung.mp4", 10: "bilder/video/mech-evo10-wartung.mp4", 11: "bilder/video/mech-evo11-wartung.mp4", 12: "bilder/video/mech-evo12-wartung.mp4" }[evo];
    if (fenster.hidden || tab !== 3 || !datei || stillt("werkstatt")) return v.pause(), v.classList.remove("an");
    if (v.dataset.datei !== datei) {
      v.muted = true;
      if (!v.dataset.datei) {
        v.addEventListener("playing", () => v.classList.add("an"));
        document.addEventListener("pointerup", () => { if (!fenster.hidden) dreh(api.ansicht()); });
      }
      v.classList.remove("an");
      v.src = v.dataset.datei = datei;
    }
    if (v.paused && !v.ended) v.play().catch(() => {});
  }
  function zeichnen() {
    if (!malt) malen();
    const w = api.werte(), e = bt.evo(), l = bt.level(wahl), plan = bt.plan(wahl, 1), name = BAUTEILE[wahl];
    dreh(api.ansicht());
    const HALLE = "bilder/ui/werkstatt.webp", ws = stufenBild(HALLE, e), bu = q("#buehne");
    if (ws !== (bu.dataset.bild || HALLE)) {
      const zeigen = (p) => {
        if (p !== (bu.dataset.bild || HALLE)) return;
        bu.classList.toggle("stufe", p !== HALLE);
        p === HALLE ? bu.style.removeProperty("--werkstatt") : bu.style.setProperty("--werkstatt", 'url("' + new URL(p, document.baseURI) + '")');
      };
      const direkt = !bu.dataset.bild || !bu.offsetParent || ws === HALLE;
      bu.dataset.bild = ws;
      direkt ? zeigen(ws) : bildHolen(ws, zeigen);
    }
    const PULT = "bilder/zentrale/pult.webp", ps = stufenBild(PULT, e), pb = q("#pultbild");
    if (ps !== pb.dataset.bild) {
      const erstes = !pb.dataset.bild;
      pb.dataset.bild = ps;
      erstes ? (pb.src = ps) : bildHolen(ps, (p) => p === pb.dataset.bild && (pb.src = p));
    }
    q("#pult").hidden = ps !== PULT;
    const figur = pilotBild("bilder/zentrale/vater.webp").slice(0, -5);
    [["#vater", ""], ["#vatertipp", "-tipp"], ["#vatertipp2", "-tipp-2"]].forEach(([wo, art]) => {
      const b = q(wo), datei = figur + art + ".webp";
      if (b.getAttribute("src") !== datei) b.src = datei;
    });
    zaehlen(q("#dps"), w.dps, zahl);
    zaehlen(q("#kk2"), w.kraft, zahl);
    platzStand(w, e);
    seiten.forEach((s, i) => s.classList.toggle("an", i === tab));
    teile.forEach((b, i) => {
      txt(b.lastElementChild, bt.hatPlan(i) ? "Lv " + bt.level(i) : "🔒");
      txt(b.children[2], dez(bt.wert(i)));
      teilZeigen(b.firstChild, i, bt.level(i), !bt.hatPlan(i));
      b.style.setProperty("--q", api.farbe(bt.level(i) - 1));
      b.classList.toggle("ohne", !bt.hatPlan(i));
      b.classList.toggle("fertig", bt.level(i) >= 12);
      const bau = bt.plan(i, 1);
      b.classList.toggle("up", !api.ausbauLauf("teil") && bau.length > 0 && api.guthaben() >= bt.kosten(bau[0][1]));
      b.classList.toggle("wahl", i === wahl);
      b.setAttribute("aria-pressed", i === wahl);
    });
    const sperre = !bt.hatPlan(wahl), bis = Math.min(12, l + 1), bk = q("#bk");
    bk.style.setProperty("--q", api.farbe(l - 1));
    bk.classList.toggle("ohne", sperre);
    txt(q("#kname"), name[0]);
    wirkungZeigen(q(".bk-zeile"), name[1], l);
    txt(q("#ksinn"), WIRKUNG[name[1]]);
    zaehlen(q("#kwert"), bt.wert(wahl), dez, gezeigt !== wahl);
    gezeigt = wahl;
    txt(q("#kneu"), sperre || l >= 12 ? "" : "› " + dez(bt.wert(wahl, bis)));
    [...q(".bk-stufen").children].forEach((s, i) => (s.className = i < l ? "an" : i < bis && !sperre ? "neu" : ""));
    txt(q("#kinfo"), sperre ? gesucht(e) : l < 12 ? "" : e >= 12 ? "Fertig" : bt.hatPlan(wahl, e + 1) ? `Bauplan Evo ${e + 1} da` : gesucht(e + 1));
    const tUhr = plan.length ? laufText(api.ausbauLauf("teil"), "teil", wahl) : null, tArm = !!plan.length && api.guthaben() < bt.preis(plan);
    txt(q("#kosten"), tUhr?.hier ? tUhr.text : plan.length ? zahl(bt.preis(plan)) + " · " + (tUhr ? tUhr.text : tArm ? fehlen(bt.preis(plan), api.guthaben()) : "Bauzeit " + restKurz(api.bauzeit(l - 1))) : fehlt() ? "🔒 Bauplan fehlt" : "Fertig");
    knopfUhr(q("#bauen"), tUhr);
    q("#bauen").classList.toggle("zu", !plan.length);
    q("#bauen").classList.toggle("arm", tArm || !!tUhr);
    txt(q("#evotext"), "Evo " + e);
    q("#evobalken").style.width = (bt.summe() - 12) / 1.32 + "%";
    txt(q("#evozahl"), e < 12 ? teile.filter((_, i) => bt.level(i) >= 12).length + "/12 Teile für Evo " + (e + 1) : "Höchste Evo");
    const offen = bt.muniOffen();
    const mGeld = api.guthaben(), zu = mWahl >= offen, mu = bt.muniStand(mWahl), ml = mu.lv[mUp], mGeht = !zu && ml < 12;
    const schadenUp = mUp >= 8, mText = bt.munition(mWahl).text, dreiStellen = (v) => "+" + String(+v.toFixed(3)).replace(".", ",") + " %";
    mtypen.forEach((k, i) => {
      k.classList.toggle("zu", i >= offen);
      k.setAttribute("aria-pressed", i === mWahl);
      txt(k.lastChild, i < offen ? "Evo " + bt.muniStand(i).evo : "🔒");
    });
    mKarte.zeigen({
      art: "muni", i: [mWahl, mUp], lauf: api.ausbauLauf("muni"), geld: mGeld, wahl: mUp,
      kacheln: mu.lv.map((l, k) => ({ text: zu ? "" : "Lv " + l, zu, fertig: l >= 12, up: !zu && l < 12 && mGeld >= bt.muniPreis(mWahl, k) })),
      evo: zu ? null : { nr: mu.evo, lv: mu.lv }, name: MUNI_UPDATES[mUp][0], zeile: bt.munition(mWahl).name + " · Evo " + mu.evo + " · Level " + (zu ? 0 : ml) + "/12", balken: zu ? 0 : ml, preis: mGeht ? bt.muniPreis(mWahl, mUp) : 0, zeit: api.bauzeit(zu ? 0 : ml),
      wert: schadenUp ? dreiStellen(bt.muniProzent(mWahl)) : "", nachher: schadenUp && mGeht ? dreiStellen(bt.muniProzent(mWahl, mUp)) : "",
      info: zu ? muniZu() : schadenUp ? "Mehr Schaden. " + mText : [mText, mGeht && bt.muniText(mWahl, mUp) !== mText && bt.muniText(mWahl, mUp)],
      zusatz: !zu && mWahl < offen - 1 && "Wirkt zu 30 %",
      grund: zu ? "🔒 Gesperrt" : mu.fertig || ml >= 12 ? "Fertig" : "",
    }, api.zahl);
    const bild = api.muniBild() || bt.evo();
    txt(q("#mbild"), zu ? "Aussehen: erst freischalten" : bild === mWahl + 1 ? "✓ Schüsse sehen so aus" : "Dieses Aussehen benutzen");
    const geld = api.guthaben();
    const dEvo = dr.evo(), dSt = dr.stufe(dWahl), dGeht = !!dr.kaufbar(dWahl);
    const prozent = (f, i) => (dGeht && dez(100 * f(i)) !== dez(100 * f()) ? dez(100 * f()) + " › " + dez(100 * f(i)) : dez(100 * f()));
    const gruppe = Math.floor(dWahl / 4), wirk = [dr.geld, dr.beute, dr.bauplaene][gruppe];
    dKarte.zeigen({
      art: "drohne", i: dWahl, lauf: api.ausbauLauf("drohne"), geld, wahl: dWahl,
      kacheln: drohnen.map((_, i) => ({ text: "Lv " + dr.stufe(i), fertig: dr.stufe(i) >= 12, up: !!dr.kaufbar(i) && geld >= dr.preisBei(i) })),
      evo: { nr: dEvo, lv: drohnen.map((_, i) => dr.stufe(i)), ohnePlan: dr.ohnePlan() }, name: SAMMEL_UPDATES[dWahl][0], zeile: "Evo " + dEvo + " · Level " + dSt + "/12", balken: dSt, preis: dGeht ? dr.preisBei(dWahl) : 0, zeit: api.bauzeit(dSt),
      wert: dez(100 * wirk()), nachher: dGeht ? dez(100 * wirk(dWahl)) : "",
      info: ["Geld " + prozent(dr.geld, dWahl), "Beute " + prozent(dr.beute, dWahl), (api.bauplaene.welt() ? "Baupläne " : "Baupläne aus Dungeons ") + prozent(dr.bauplaene, dWahl)][gruppe],
      zusatz: dr.ohnePlan() ? "Für Evo " + (dEvo + 1) + " brauchst du den Bauplan vom Boss von Zeitalter " + dEvo + "." : "",
      grund: dGeht ? "" : dr.voll() && !dr.fertig() ? "🔒 Bauplan fehlt" : dSt >= 12 ? "Fertig" : "🔒 Bauplan fehlt",
    }, zahl);
    const sk = api.skin() || bt.evo();
    skins.forEach((b, i) => {
      b.hidden = i >= bt.evo();
      if (!b.hidden && !b.firstChild.src) b.firstChild.src = `bilder/album/mech-${i + 1}.webp`;
      b.classList.toggle("wahl", i + 1 === sk);
      b.setAttribute("aria-pressed", i + 1 === sk);
    });
    schmuck.forEach((b, i) => {
      const id = SCHMUCK[i][0], an = api.schmuck().includes(id);
      b.classList.toggle("wahl", an);
      b.setAttribute("aria-pressed", an);
      if (tab === 3 && !b.dataset.da && api.schmuckMalen(b.firstChild, id)) b.dataset.da = 1;
    });
    for (const { art, name, felder } of looks) {
      const w = api.lookWahl(art);
      felder.forEach((b, i) => {
        b.hidden = i > bt.evo();
        b.classList.toggle("wahl", i === w);
        b.setAttribute("aria-pressed", i === w);
        if (!i || b.hidden || b.ariaLabel) return;
        b.ariaLabel = name + ": " + (art === "metall" ? METALLE[i - 1] : "Evo " + i);
        b.style.setProperty("--f", api.lookFarbe(art, i)), art === "metall" && (b.dataset.name = METALLE[i - 1]), art === "metall" && b.style.setProperty("--kachel", `url(${new URL("bilder/look/metall/" + (i + 12) + "/kachel.webp", document.baseURI)})`);
      });
    }
    schloesser.forEach((b) => (b.hidden = bt.evo() >= 12));
    const zd = api.zielDrohne, zGrund = (i) => (zd.gesperrt(i) ? "Erst Schutzschild kaufen" : zd.stufe(i) >= 12 ? "Fertig" : "");
    const zSt = zd.stufe(zWahl), zGeht = !zGrund(zWahl);
    zKarte.zeigen({
      art: "ziel", i: zWahl, lauf: api.ausbauLauf("ziel"), geld, wahl: zWahl,
      kacheln: ZIEL_UPDATES.map((_, i) => ({ text: "Lv " + zd.stufe(i), zu: zd.gesperrt(i), fertig: zd.stufe(i) >= 12, weg: !zd.sichtbar(i), up: !zGrund(i) && geld >= zd.preis(i) })),
      evo: { nr: zd.evo(), lv: ZIEL_UPDATES.map((_, i) => i).filter((i) => !zd.gesperrt(i)).map((i) => zd.stufe(i)) }, name: ZIEL_UPDATES[zWahl][0], zeile: "Evo " + zd.evo() + " · Level " + zSt + "/12", balken: zSt, preis: zGeht ? zd.preis(zWahl) : 0, zeit: api.bauzeit(zSt),
      wert: "", info: [zd.wert(zWahl) > 0 && ZIEL_UPDATES[zWahl][1](zd.wert(zWahl)), zGeht && ZIEL_UPDATES[zWahl][1](zd.wert(zWahl, 1))],
      grund: zGrund(zWahl),
    }, zahl);
    const sd = api.schild, sn = sd.stufe(), sGrenze = sd.grenze();
    const haelt = (n) => zahl(api.schildLeben(sd.anteil(n)));
    sKarte.zeigen({
      art: "schild", i: 0, lauf: api.ausbauLauf("schild"), geld, wahl: Math.max(0, sn - 1),
      kacheln: Array.from({ length: SCHILD_STUFEN }, (_, i) => ({ text: p(sd.anteil(i + 1)), zu: i >= sn, fertig: i < sn, up: i === sn && sd.baubar() })),
      name: "Schutzschild", sinn: "", was: "Hält aus", stufe: sn, preis: sGrenze ? sd.preis() : 0, zeit: api.bauzeit(sn),
      wert: sn ? p(sd.anteil()) : "0 %", nachher: sGrenze ? p(sd.anteil(sn + 1)) : "",
      info: !sd.hatPlan() ? "Bauplan: Boss von Zeitalter 1" : "Leben im Schild: " + (sn ? haelt(sn) : "0") + (sGrenze ? " › " + haelt(sn + 1) : ""),
      grund: sd.fertig() ? "Fertig" : !sd.hatPlan() ? "🔒 Bauplan fehlt" : sGrenze ? "" : "ab Zeitalter " + sd.ab(),
    }, zahl);
    const up = (liste) => liste.some((b) => b.classList.contains("up")), rak = api.raketen();
    const muniKauf = !api.ausbauLauf("muni") && Array.from({ length: bt.muniOffen() }, (_, i) => bt.muniStand(i).lv.some((l, k) => l < 12 && api.guthaben() >= bt.muniPreis(i, k))).some(Boolean);
    const neu = [up(teile), muniKauf, up(drohnen), false, false, !api.ausbauLauf("ziel") && api.zielDrohne.baubar(api.guthaben()), !api.ausbauLauf("schild") && sd.baubar(), api.waffe().bezahlbar, rak.frei || (!api.ausbauLauf("rakete") && !!rak.ziel && api.guthaben() >= rak.ziel.preis)];
    reiter.forEach((t, i) => t.classList.toggle("neu", neu[i]));
    szene();
    q("#rzu").hidden = rak.offen;
    const sw = sd.werte();
    txt(q("#schips"), sn ? "Von leer bis voll in " + String(Math.round(sw.laden * 10) / 10).replace(".", ",") + " s" : "");
    if (tab !== 4) return;
    const zeilen = [...api.kernwerte(), ["Munition", bt.munition().name + " Lv " + bt.muniLevel(offen - 1) + ": " + bt.munition().text]];
    const html = zeilen.map((z) => `<div role="button" tabindex="0"><dt>${z[0]}</dt><dd>${z[1]}</dd></div>`).join("");
    if (q("#werte dl").dataset.t !== html) q("#werte dl").innerHTML = q("#werte dl").dataset.t = html;
  }
  function platzStand(w, e) {
    const nr = dr.nr(), rak = api.raketen(), zd = api.zielDrohne.ausbau(), sd = api.schild, off = bt.muniOffen();
    const klein = ["Evo " + e, bt.munition().name + " " + bt.muniLevel(off - 1) + "/12", "Evo " + dr.evo(), "Aussehen", "", zd ? "Evo " + api.zielDrohne.evo() : "noch keine", sd.stufe() ? "Stufe " + sd.stufe() : sd.hatPlan() ? (sd.baubar() ? "Jetzt bauen" : sd.offen() ? "Kostet " + api.zahl(sd.preis()) : "ab Zeitalter " + sd.ab()) : "🔒 Noch gesperrt. Bauplan: Boss in Zeitalter 1", "Stufe " + api.waffe().stufe, rak.offen ? (rak.anzahl ? rak.anzahl + " angelegt" : "Nichts angelegt. Tippe, um zu wählen.") : "🔒 Noch gesperrt"];
    const muni = `url(bilder/ui/muni-12.webp) ${-42 * (off - 1)}px center/504px 21px no-repeat`;
    const bild = [teilKlein(wahl, bt.level(wahl), 28), muni, `url(bilder/sammler/${nr + 1}.webp) 0 center/300% auto no-repeat`, `url(bilder/album/mech-${api.skin() || e}.webp) center/contain no-repeat`, "", "url(bilder/drohne/ziel-01.webp) center/contain no-repeat", "url(bilder/gemini/upgrade-symbole/schutzschild.webp) center/contain no-repeat", "url(bilder/gemini/upgrade-symbole/keule.webp) center/contain no-repeat", rak.bild ? rak.bild + " center/contain no-repeat" : ""];
    reiter.forEach((t, i) => {
      txt(t.lastElementChild, klein[i]);
      const b = t.querySelector(".pb");
      if (b && b.dataset.b !== bild[i]) b.style.background = b.dataset.b = bild[i];
    });
    for (const [id, da, url, art, evo] of [["#zd-beute", dr.level() || nr, `bilder/sammler/${nr + 1}.webp`, "beute", nr + 1], ["#zd-kampf", zd, "buehne/s/zieldrohne/" + String(zd).padStart(2, "0") + ".webp", "kampf", zd]]) {
      const d = q(id);
      d.hidden = !da;
      if (da && d.dataset.b !== url) (d.style.backgroundImage = `url(${(d.dataset.b = url)})`), (d.innerHTML = duesen(art, evo));
    }
    holoWerte = [{ nr: 7, name: "DPS", wert: zahl(w.dps) }, sd.stufe() && { nr: 6, name: "Schild", wert: zahl(api.schildLeben(sd.anteil())) }, (dr.level() || nr) && { nr: 2, name: "Drohne", wert: dr.level() + "/12" }, zd && { nr: 5, name: "Ziel-Drohne", wert: zd + "/12" }].filter(Boolean);
    const zu = [!rak.offen && 8, !sd.hatPlan() && !sd.stufe() && 6].filter(Boolean);
    reiter.forEach((t, i) => t.classList.toggle("zu", zu.includes(i)));
    for (const i of neuOffen([6, 8].filter((x) => !zu.includes(x)))) reiter[i].classList.add("aufgegangen");
  }
  const namensKopf = (e, titel) => {
    const name = api.mechName(), text = name + "|" + titel;
    if (e.dataset.kopf === text) return;
    e.dataset.kopf = text;
    const n = document.createElement("em"), t = document.createElement("span");
    n.textContent = name;
    t.textContent = titel;
    e.replaceChildren(n, t);
  };
  function oeffnen(nr) {
    tab = nr;
    q("#auswahl").hidden = nr < 0;
    q("#ausruestung-bereich").classList.toggle("offen", nr >= 0);
    q("#ausruestung-bereich").classList.toggle("teileplan", nr === 0);
    q("#ausruestung-bereich").classList.toggle("raketen", nr === 8);
    q("#ausruestung-bereich").classList.toggle("muni", nr === 1);
    q("#ausruestung-bereich").classList.toggle("knapp", [1, 2, 5, 6, 7].includes(nr));
    if (nr <= 0) film(q);
    namensKopf(q("#zname"), "Kommandozentrale");
    if (nr >= 0) namensKopf(q("#wahltitel"), titelVon(nr));
    const satz = nr < 2 ||
       reiter[nr].classList.contains("zu") ? "" : vaterSatz(nr);
    q("#vatersatz").hidden = !satz;
    txt(q("#vatersatz"), satz);
    api.oeffnet(nr);
    const erstes = (liste) => liste.findIndex((b) => b.classList.contains("up"));
    if (nr === 0 && erstes(teile) >= 0) wahl = erstes(teile);
    if (nr === 1 && erstes(munis) >= 0) mUp = erstes(munis);
    if (nr < 0) dreh(0);
    zeichnen();
    szene();
    linienZeichnen(q);
    for (const g of alle("#zlinien g")) g.classList.toggle("an", g.dataset.l === String(nr));
    if (nr >= 0) q("#auswahl").scrollTop = 0;
    const rollt = q("#ausruestung-bereich");
    rollt.scrollTop = nr < 0 ? 0 : q("#auswahl").offsetTop + 46 + (q("#mtabs")?.offsetHeight || 0) - rollt.clientHeight;
    armAuftrag(q, nr >= 0 && reiter[nr].classList.contains("zu") ? -1 : nr);
  }
  reiter.forEach((b, i) => b.addEventListener("click", () => oeffnen(i)));
  for (const art of ["click", "keydown"]) q("#werte dl").addEventListener(art, (e) => {
    const z = e.target.closest("div");
    if (z && (art === "click" || e.key === "Enter" || e.key === " ")) e.preventDefault(), txt(q("#wsinn"), WIRKUNG[z.firstChild.textContent] || ERKLAERUNG[z.firstChild.textContent] || "");
  });
  const MENUE = [[0, "Bauteile"], [1, "Munition"], [8, "Raketen"], [6, "Schild"], [2, "Sammeln", "Sammel-Drohne"], [5, "Ziel", "Ziel-Drohne"], [7, "Werte", "Waffe und Werte"]], mtabs = document.createElement("nav");
  mtabs.id = "mtabs";
  mtabs.append(...MENUE.map(([nr, name, lang]) => {
    const b = Object.assign(document.createElement("button"), { type: "button", ariaLabel: lang || name, onclick: () => oeffnen(nr) });
    b.append(Object.assign(document.createElement("i"), { className: "mt" + nr }), Object.assign(document.createElement("span"), { textContent: name }));
    return b;
  }));
  q("#auswahl").prepend(mtabs);
  const zraum = Object.assign(document.createElement("canvas"), { id: "zraum", role: "img", ariaLabel: "Testraum: die Ziel-Drohne zielt auf Zielscheiben" });
  function schildLaufen(c) {
    let zuletzt = performance.now();
    const bild = (jetzt) => {
      if (!c.isConnected || tab !== 6) return;
      const ruhig = stillt("werkstatt");
      ruhig ? setTimeout(requestAnimationFrame, 500, bild) : requestAnimationFrame(bild);
      if (jetzt - zuletzt < 33 || !c.offsetParent) return;
      api.schildMalen(c, ruhig ? 0 : Math.min(3, ((jetzt - zuletzt) / 1000) * 14));
      zuletzt = jetzt;
    };
    requestAnimationFrame(bild);
  }
  function szene() {
    const s = q("#mszene"), da = tab === 2 || tab === 5 || (tab === 6 && !!api.schild.stufe());
    s.hidden = !da;
    q("#buehne").classList.toggle("weg", tab === 8);
    mtabs.hidden = !MENUE.some(([nr]) => nr === tab);
    [...mtabs.children].forEach((b, i) => {
      const nr = MENUE[i][0], platz = reiter[nr], bild = platz.querySelector(".pb")?.dataset.b || "";
      b.setAttribute("aria-pressed", nr === tab);
      b.disabled = platz.classList.contains("zu");
      b.classList.toggle("neu", platz.classList.contains("neu"));
      if (b.dataset.b !== bild) b.firstChild.style.background = b.dataset.b = bild;
    });
    if (!da) return void (s.dataset.t = "");
    if (s.dataset.t !== String(tab)) {
      s.dataset.t = tab;
      s.innerHTML = tab === 2 ? '<i class="boden"></i><i class="sstrahl"></i><i class="smuenze"></i><i class="smuenze"></i><i class="smuenze"></i><i class="sdrohne"></i><b class="wert"></b>' : tab === 5 ? '<b class="wert"></b>' : '<canvas width="810" height="705"></canvas><b class="wert"></b>';
      if (tab === 5) s.prepend(zraum);
      if (tab === 6) schildLaufen(s.querySelector("canvas"));
    }
    const wert = s.querySelector(".wert");
    if (tab === 2) {
      const nr = dr.nr();
      const sd = s.querySelector(".sdrohne");
      sd.style.backgroundImage = `url(bilder/sammler/${nr + 1}.webp)`;
      if (sd.dataset.nr !== String(nr)) (sd.dataset.nr = nr), (sd.innerHTML = duesen("beute", nr + 1));
      txt(wert, "Evo " + dr.evo() + " · " + api.qualitaet(nr));
    }
    if (tab === 5) txt(wert, "Evo " + api.zielDrohne.evo());
    if (tab === 6) {
      txt(wert, "Stufe " + api.schild.stufe() + "/" + SCHILD_STUFEN);
    }
  }
  q("#wahlzu").addEventListener("click", () => oeffnen(-1));
  q("#buehne").addEventListener("click", (e) => {
    if (tab !== 0 || ueberspringen()) return;
    const n = naechster(e.clientX, e.clientY, q("#mechbild").getBoundingClientRect());
    if (n >= 0) teile[n].click();
  });
  q("#buehne").addEventListener("click", (e) => tab !== 0 && !e.target.closest("[data-nr]") && !ueberspringen() && tab >= 0 && oeffnen(-1));
  let da = false;
  new ResizeObserver(() => requestAnimationFrame(() => {
    linienZeichnen(q);
    const jetzt = !!q("#buehne").offsetWidth;
    if (jetzt && !da) auffahren(q);
    da = jetzt;
  })).observe(q("#buehne"));
  zielRaum(zraum, () => Math.max(1, api.zielDrohne.ausbau()));
  const besetzt = (art) => wartet(api, art);
  const gestartet = (n, feld, platz) => {
    if (!n) return api.meldung("Zu wenig Geld. Besiegte Gegner bringen Beute");
    api.zaehlen("mech", 1);
    blitzen(feld);
    ausruesten(q, platz);
    api.geaendert();
  };
  const dKarte = ausbauKarte(q("#d-ab"), {
    neu: () => zeichnen(),
    waehlen: (i) => (dWahl = i),
    kaufen() {
      if (besetzt("drohne")) return;
      if (dr.fertig() || dr.stufe(dWahl) >= 12) return api.meldung("Schon auf höchster Stufe");
      if (!dr.kaufbar(dWahl)) return api.meldung("Der Bauplan der nächsten Drohne kommt vom Boss von Zeitalter " + dr.evo());
      gestartet(dr.bauen(dWahl), q("#d-ab").firstChild.children[dWahl], 2);
    },
  });
  const zKarte = ausbauKarte(q("#z-ab"), {
    neu: () => zeichnen(),
    waehlen: (i) => (zWahl = i),
    kaufen() {
      const zd = api.zielDrohne;
      if (besetzt("ziel")) return;
      if (zd.stufe(zWahl) >= 12) return api.meldung("Schon auf höchster Stufe");
      if (zd.gesperrt(zWahl)) return api.meldung("Erst Schutzschild kaufen");
      gestartet(zd.kaufen(zWahl), q("#z-ab").firstChild.children[zWahl], 5);
    },
  });
  const sKarte = ausbauKarte(q("#s-ab"), {
    neu: () => zeichnen(),
    kaufen() {
      const sd = api.schild;
      if (besetzt("schild")) return;
      if (sd.fertig()) return api.meldung("Schon auf höchster Stufe");
      if (!sd.hatPlan()) return api.meldung("Den Bauplan gibt der Boss von Zeitalter 1");
      if (!sd.offen()) return api.meldung("Die nächste Stufe gibt es ab Zeitalter " + sd.ab());
      gestartet(sd.kaufen(), q("#s-ab").firstChild.children[sd.stufe()], 6);
    },
  });
  teile.forEach((b, i) =>
    b.addEventListener("click", () => {
      wahl = i;
      zeichnen();
      leuchten(q, i);
    }),
  );
  skins.forEach((b, i) => b.addEventListener("click", () => wechseln(q, () => (api.skinSetzen(i + 1), zeichnen()))));
  schmuck.forEach((b, i) => b.addEventListener("click", () => (api.schmuckSetzen(schmuckTippen(api.schmuck(), SCHMUCK[i][0])), zeichnen())));
  for (const { art, felder } of looks) felder.forEach((b, i) => b.addEventListener("click", () => (api.lookSetzen(art, i), zeichnen())));
  schloesser.forEach((b) => b.addEventListener("click", () => api.meldung("Noch gesperrt.")));
  q("#mbild").addEventListener("click", () => {
    if (mWahl >= bt.muniOffen()) return api.meldung(muniZu());
    api.muniBildSetzen(mWahl + 1 === bt.evo() ? 0 : mWahl + 1);
    zeichnen();
  });
  mtypen.forEach((k, i) => k.addEventListener("click", () => ((mWahl = i), zeichnen())));
  const mKarte = ausbauKarte(q("#mun-ab"), {
    neu: () => zeichnen(),
    waehlen: (k) => (mUp = k),
    kaufen() {
      if (mWahl >= bt.muniOffen()) return api.meldung(muniZu());
      if (bt.muniStand(mWahl).lv[mUp] >= 12) return api.meldung("Schon auf Level 12");
      if (besetzt("muni")) return;
      gestartet(bt.muniBauen(mWahl, mUp), munis[mUp], 1);
    },
  });
  q("#bauen").addEventListener("click", () => {
    if (!bt.plan(wahl, 1).length) return api.meldung(fehlt() ? "🔒 Bauplan fehlt. Fundort: " + api.bauplaene.fundort(bt.nummer(wahl)) : "Schon auf Level 12");
    if (besetzt("teil")) return;
    gestartet(bt.bauen(wahl, 1).gebaut, teile[wahl], 0);
    zeichnen();
  });
  const teilFertig = (i, plus) => {
    if (!plus) mWahl = bt.muniOffen() - 1;
    if (fenster.hidden) return;
    if (!plus) return wechseln(q, zeichnen);
    teilGebaut(q, i, dez(plus));
    zeichnen();
  };
  return Object.assign(zeichnen, { teilFertig, ausruesten: (nr) => ausruesten(q, nr), oeffnen, suche: q, wegZum: (nr) => (tab === nr ? null : tab < 0 ? reiter[nr] : q("#wahlzu")) });
}


export function kampfAnzeige(szene, api) {
  const { bauteile: bt, zahl } = api;
  const wirt = document.createElement("div");
  wirt.id = "anzeige";
  szene.append(wirt);
  const schatten = wirt.attachShadow({ mode: "open" });
  schatten.innerHTML =
    '<link rel="stylesheet" href="css/artefakt-ui.css?v=251"><link rel="stylesheet" href="css/karten.css?v=251"><link rel="stylesheet" href="css/holo-b.css?v=251"><link rel="stylesheet" href="css/mech-anzeige.css?v=251"><link rel="stylesheet" href="css/look.css?v=251"><div class="uhtml kampf" hidden><div id="spiel">' +
    '<button id="ziele-knopf" type="button" aria-label="Ziele"><span><span id="zielwort">Gegner</span> <b class="go" id="zielzahl"></b></span><span id="zielrechts"></span><div class="bal"><i id="zielbalken"></i></div></button>' +
    '<div id="stufe"><span class="h" id="stufe-text"></span><div class="bal"><i id="wellenbalken"></i></div></div>' +
    '<button id="tempo" class="h" type="button"></button>' +
    '<div id="boss-knopf" hidden><div><span id="bossname"></span><span id="bosszahl"></span></div><div class="bal"><u id="bossrest"></u><i id="bossbalken"></i></div><div class="bal" id="wutleiste"><i id="wutbalken"></i></div><div id="wuttext"></div></div>' +
    '<button id="herausfordern" class="h" type="button" hidden>Boss herausfordern</button>' +
    '<button id="weiter" class="h" type="button" hidden>Level bleibt stehen<br><b>Antippen: weiter</b></button>' +
    '<div id="verlust" aria-hidden="true"></div>' +
    '<div id="ma"><b id="ma-evo"><span>Evo </span><em></em></b><div id="ma-zahl"><span>Leben </span><b></b></div><div id="ma-z" aria-hidden="true"></div>' +
    '<div id="ma-muni"><span></span><i class="mz"></i></div><div class="ma-t"><span>Schild </span><em></em></div><div class="ma-b s"><u></u><i></i></div><div class="ma-b l"><u></u><i></i></div><div class="ma-b e"><i></i></div><div id="ma-seg" aria-hidden="true">' + "<s></s>".repeat(12) + "</div></div></div></div>";
  let lebenVorher = 1, lebenMarke = 1, muniVorher = 0, evoVorher = 0, verlust = 0, verlustBis = 0;
  const q = (s) => schatten.querySelector(s), tafel = q(".uhtml");
  zeigenWennGeladen(schatten, tafel, true);
  new ResizeObserver(() => requestAnimationFrame(() => {
    const f = Math.min(szene.clientWidth / 405, Math.max(0.9, szene.clientHeight / 330));
    if (!szene.clientWidth) return;
    q("#spiel").style.width = szene.clientWidth / f + "px";
    const hoch = szene.clientHeight / f + 90;
    tafel.style.zoom = f;
    tafel.style.height = q("#spiel").style.height = hoch + "px";
    q("#spiel").style.setProperty("--tipp", Math.max(44, 44 / f) + "px");
  })).observe(szene);
  q("#ziele-knopf").addEventListener("click", api.ziele);
  q("#herausfordern").addEventListener("click", api.boss);
  q("#weiter").addEventListener("click", api.levelWeiter);
  q("#tempo").addEventListener("click", api.tempoWechseln);
  let gezeigt = "", farbe = "", uhr = 0, schildVorher = 0;
  const vorrat = {}, zahlen = {};
  const zaehl = (n, soll, takt) => {
    const alt = zahlen[n], neu = alt === undefined || !takt ? soll : alt + (soll - alt) * takt;
    return Math.ceil((zahlen[n] = Math.abs(soll - neu) < Math.max(0.5, soll * 0.002) ? soll : neu));
  };
  let stufeGezeigt = 0, stufeAb = 0;
  const stufeSpaet = (n) => {
    if (n === stufeGezeigt) return (stufeAb = 0), n;
    stufeAb ||= performance.now() + 900;
    if (n < stufeGezeigt || !stufeGezeigt || performance.now() >= stufeAb) (stufeGezeigt = n), (stufeAb = 0);
    return stufeGezeigt;
  };
  return (z) => {
    const ko = z.kosmos, m = z.spielerLeben / z.maxLeben, evo = bt.evo();
    txt(q("#zielzahl"), ko ? "Bestes " + ko.beste : z.lebend + "/" + z.gesamt);
    q("#zielwort").hidden = !!ko;
    txt(q("#zielrechts"), api.frei("dungeons") ? "Schlüssel " + api.schluessel() : "Ziele");
    q("#zielrechts").classList.toggle("neu", api.zieleNeu());
    txt(q("#tempo"), api.tempo() + "×");
    q("#tempo").setAttribute("aria-label", "Kampf-Tempo " + api.tempo() + "-fach, antippen zum Wechseln");
    q("#zielbalken").style.width = api.fortschritt() * 100 + "%";
    txt(q("#stufe-text"), z.dungeon ? (z.dungeon.waechter ? "Dungeon · Wächter" : "Kammer " + z.dungeon.kammer + "/3") : z.boss ? "Boss · " + Math.ceil(z.bossRest) + " Sek." : ko ? "Stockwerk " + ko.welle : "Level " + stufeSpaet(z.stufe) + "/100" + (z.elite ? " · Elite" : ""));
    q("#stufe-text").classList.toggle("lang", q("#stufe-text").textContent.length > 14);
    q("#wellenbalken").style.width = (z.boss ? (100 * z.bossRest) / 30 : Math.min(100, ko ? ((ko.welle - 1) % 10) * 10 + 10 : z.stufe)) + "%";
    const g = z.gegner.find((x) => (x.boss || x.zwischen) && x.leben > 0);
    q("#boss-knopf").hidden = !g;
    q("#herausfordern").hidden = !z.bossWartet || !!document.getElementById("dungeon-leiste");
    txt(q("#herausfordern"), "Boss herausfordern" + (z.bossSchwach ? "\nnoch zu schwach" : ""));
    q("#weiter").hidden = !z.haelt || z.bossWartet || !!document.getElementById("dungeon-leiste");
    if (g) {
      const p = Math.min(100, Math.ceil((100 * g.leben) / g.maxLeben - 1e-9));
      txt(q("#bossname"), api.eventName?.() || (g.boss ? "Boss Zeitalter " + api.zeitalterNummer() : g.dungeon ? g.name : "Anführer"));
      txt(q("#bosszahl"), p + " %");
      q("#bossbalken").style.width = q("#bossrest").style.width = p + "%";
      q("#wutleiste").hidden = !g.boss;
      q("#wutbalken").style.width = z.bossWut * 100 + "%";
      const naht = g.boss && z.bossWut > 0.75;
      q("#wuttext").hidden = !g.boss;
      txt(q("#wuttext"), naht ? "Schwerer Treffer kommt!" : "Wut: Ist sie voll, schlägt er doppelt zu");
      q("#boss-knopf").classList.toggle("naht", naht);
    }
    const ma = q("#ma"), ue = api.ueberladung();
    txt(q("#ma-evo em"), String(evo));
    const nun = performance.now(), still = window.EFFEKTE === "aus", takt = still ? 0 : 1 - Math.exp(-Math.min(500, nun - uhr) / 160);
    uhr = nun;
    ma.classList.toggle("still", still);
    txt(q("#ma-zahl b"), zaehl("leben", Math.max(0, Math.min(100, m * 100)), takt) + " %");
    const lz = api.lebenFarben();
    ma.style.setProperty("--lz-s", lz.schrift);
    if (lz.fluessig === LEBEN_FLUESSIG[0][1]) ma.style.removeProperty("--lf");
    else ma.style.setProperty("--lf", lz.fluessig);
    const ton = api.schildTon();
    if (ton !== farbe) ma.style.setProperty("--sf", (farbe = ton));
    ma.style.setProperty("--ton", Math.round(m > 0.6 ? 150 : m > 0.3 ? 32 + ((m - 0.3) / 0.3) * 118 : Math.max(0, (m - 0.1) / 0.2) * 32));
    ma.style.setProperty("--m", m);
    ma.style.setProperty("--s", z.schild ? z.schild.voll : 0);
    ma.style.setProperty("--e", ue ? ue.voll : 0);
    ma.classList.toggle("not", m < 0.25);
    ma.classList.toggle("heiss", !!ue?.heiss);
    for (const e of [".ma-b.s", ".ma-t"]) q(e).hidden = !z.schild;
    q(".ma-b.e").hidden = !ue;
    if (z.schild) txt(q(".ma-t em"), zaehl("schild", z.schild.voll * 100, takt) + " %");
    const anstoss = (k, l = ma) => { l.classList.remove(k); void l.offsetWidth; l.classList.add(k); };
    const teil = (k, x, y, dx, dy) => {
      const p = document.createElement("span");
      p.className = k;
      p.style.cssText = `left:${x}px;top:${y}px;--dx:${dx}px;--dy:${dy}px`;
      ma.append(p);
      setTimeout(() => p.remove(), 650);
    };
    lebenMarke = Math.max(lebenMarke, m);
    if (m > lebenVorher + 0.04) anstoss("heilt");
    else if (m < lebenMarke - 0.02) {
      lebenMarke = m;
      anstoss("treffer");
      const b = q(".ma-b.l"), x = b.offsetLeft + b.offsetWidth * (1 - m), y = b.offsetTop + b.offsetHeight;
      if (!still) for (let i = 0; i < 10; i++) teil("ma-funke", x, y, (Math.random() - 0.5) * 70, 6 + Math.random() * 26);
    }
    if (z.schild && !z.schild.voll && schildVorher > 0) anstoss("bruch");
    schildVorher = z.schild ? z.schild.voll : 0;
    const jetzt = performance.now(), weg = z.boss ? lebenVorher - m : 0;
    if (jetzt > verlustBis || !z.boss) verlust = 0;
    if (weg > 0) (verlust += weg), (verlustBis = jetzt + 700);
    txt(q("#verlust"), verlust >= 0.01 ? "−" + Math.round(verlust * 100) + " % Leben" : "");
    q("#verlust").classList.toggle("schwer", verlust >= 0.15);
    if (evoVorher && evo > evoVorher) anstoss("heilt");
    lebenVorher = m;
    evoVorher = evo;
    const voll = Array.from({ length: 12 }, (_, i) => bt.level(i)).filter((l) => l >= 12).length;
    q("#ma-seg").childNodes.forEach((e, i) => { e.className = evo >= 12 || i < voll ? "voll" : i === voll ? "naechst" : ""; });
    txt(q("#ma-muni span"), z.nachladen > 0 ? "…" : String(z.muni));
    if (z.muni < muniVorher && !still) {
      const a = q("#ma-muni");
      anstoss("schuss", a);
      teil("ma-huelse", a.offsetLeft + a.offsetWidth, a.offsetTop + 4, 14 + Math.random() * 12, 0);
    }
    muniVorher = z.muni;
    q("#ma-muni i").style.backgroundPositionX = -22 * (bt.muniOffen() - 1) + "px";
    const skills = api.skills(), k = skills.map((s) => s.key).join(), zeichen = q("#ma-z");
    if (k !== gezeigt) {
      gezeigt = k;
      zeichen.replaceChildren(...skills.map((s) => {
        const e = document.createElement("i");
        e.innerHTML = "<u></u><u></u>";
        e.onanimationend = () => e.classList.remove("los");
        for (const u of e.children) u.style.backgroundImage = s.bild;
        return e;
      }));
    }
    skills.forEach(({ key, rest }, i) => {
      const e = zeichen.children[i];
      e.style.setProperty("--r", rest.anteil);
      const v = rest.vorrat - rest.anteil;
      if (v < vorrat[key]) anstoss("los", e);
      vorrat[key] = v;
    });
  };
}
