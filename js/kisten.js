import { karte, karteHtml } from "./ausbau-karte.js?v=251";
import { restKurz } from "./bauzeit.js?v=251";
import { steht } from "./tipp.js?v=251";

export const PLAETZE = 12, WIRKT_SEK = 600, GLUECK_MAX = 144;
export const kisteBild = (q) => "bilder/kisten/kiste-" + (q + 1) + ".webp";
export const kisteOffenBild = (q) => "bilder/kisten/offen-" + (q + 1) + ".webp";
export const OEFFNEN_MIN = [1, 2, 5, 10, 20, 30, 60, 120, 180, 240, 360, 480];
const START = [40, 27, 15, 8, 5, 2.5, 1.3, 0.7, 0.3, 0.14, 0.05, 0.01], ENDE = [6, 9, 12, 14, 15, 13, 11, 9, 6, 3.3, 1.4, 0.3];
export const WIRKUNGEN = [
  { id: "schaden", name: "Schaden", farbe: "#ff3b30", werte: [5, 8, 12, 16, 20, 25, 30, 40, 50, 60, 75, 100] },
  { id: "feuerrate", name: "Feuerrate", farbe: "#ff8a1f", werte: [4, 6, 9, 12, 15, 18, 22, 28, 34, 40, 50, 60] },
  { id: "krit", name: "Krit-Chance", farbe: "#ffe629", werte: [2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 22, 30] },
  { id: "kritSchaden", name: "Krit-Schaden", farbe: "#ff7f9e", werte: [10, 15, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200] },
  { id: "leben", name: "Leben", farbe: "#1fb84a", werte: [5, 8, 12, 16, 20, 25, 30, 40, 50, 60, 75, 100] },
  { id: "ruestung", name: "Rüstung", farbe: "#6f9fc8", werte: [3, 4, 6, 8, 10, 12, 15, 18, 21, 25, 30, 40] },
  { id: "reparatur", name: "Reparatur", farbe: "#a6ff6b", werte: [0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2] },
  { id: "raketen", name: "Raketen-Schaden", farbe: "#ff3fc8", werte: [8, 12, 18, 25, 30, 40, 50, 60, 75, 90, 110, 150] },
  { id: "boss", name: "Boss-Schaden", farbe: "#9b5cff", werte: [6, 10, 14, 18, 24, 30, 36, 45, 55, 70, 85, 120] },
  { id: "geld", name: "Geld", farbe: "#ffb52e", werte: [10, 20, 30, 40, 50, 60, 75, 100, 125, 150, 200, 300] },
  { id: "bauplaene", name: "Baupläne", farbe: "#2fe0d0", werte: [10, 15, 20, 30, 40, 50, 60, 75, 90, 110, 140, 200] },
  { id: "nachladen", name: "Nachladen", farbe: "#ffffff", minus: true, werte: [5, 8, 12, 16, 20, 25, 30, 40, 50, 60, 70, 80] },
];
const prozent = (x) => String(+x.toFixed(2)).replace(".", ",") + " %";
export const wirkungText = ({ w, q }) => (WIRKUNGEN[w].minus ? "−" : "+") + prozent(WIRKUNGEN[w].werte[q]);

export const chancen = (glueck) => START.map((a, i) => a + ((ENDE[i] - a) * glueck) / GLUECK_MAX);
export function seltenheitZiehen(glueck, z) {
  let rest = z * 100;
  const i = chancen(glueck).findIndex((p) => (rest -= p) < 0);
  return i < 0 ? 0 : i;
}
export const evoLevel = (glueck) => ((evo) => ({ evo, lv: glueck - (evo - 1) * 12 }))(Math.min(12, Math.floor(glueck / 12) + 1));
export const glueckPreis = (kosten, glueck) => (({ evo, lv }) => Math.max(1, Math.round((kosten[evo - 1] * 2 * (lv + 1)) / 6.5)))(evoLevel(glueck));

export function kistenPruefen(roh) {
  const k = roh && typeof roh === "object" ? roh : {}, platz = (x) => Number.isInteger(x) && x >= 0 && x < 12;
  const gut = (x) => x && platz(x.q) && platz(x.w);
  let an = false;
  const liste = (Array.isArray(k.liste) ? k.liste : []).filter(gut).slice(0, PLAETZE).map((x) => {
    const ganz = OEFFNEN_MIN[x.q] * 60, rest = Number.isFinite(x.rest) ? Math.min(ganz, Math.max(0, x.rest)) : ganz, laeuft = !an && !!x.an && rest > 0;
    an ||= laeuft;
    return { q: x.q, w: x.w, rest, an: laeuft };
  });
  const wirkt = gut(k.wirkt) && k.wirkt.rest > 0 ? { q: k.wirkt.q, w: k.wirkt.w, rest: Math.min(WIRKT_SEK, Number(k.wirkt.rest)) } : null;
  return { liste, wirkt, glueck: Math.min(GLUECK_MAX, Math.max(0, Math.floor(Number(k.glueck)) || 0)), goldAb: Math.max(0, Number(k.goldAb) || 0) };
}

export function kistenSystem(api) {
  const s = api.stand;
  return {
    liste: () => s().liste,
    wirkt: () => s().wirkt,
    glueck: () => s().glueck,
    laeuft: () => s().liste.find((k) => k.an),
    fertige: () => s().liste.filter((k) => !k.rest).length,
    finden(z1 = Math.random(), z2 = Math.random()) {
      if (s().liste.length >= PLAETZE) return null;
      const q = seltenheitZiehen(s().glueck, z1), k = { q, w: Math.min(11, Math.floor(z2 * 12)), rest: OEFFNEN_MIN[q] * 60, an: false };
      s().liste.push(k);
      return k;
    },
    starten(i) {
      const k = s().liste[i];
      return !!k && k.rest > 0 && !this.laeuft() && (k.an = true);
    },
    oeffnen(i) {
      const k = s().liste[i];
      if (!k || k.rest || s().wirkt) return null;
      s().liste.splice(i, 1);
      return (s().wirkt = { q: k.q, w: k.w, rest: WIRKT_SEK });
    },
    schritt(sekunden) {
      const k = this.laeuft();
      if (!k || (k.rest = Math.max(0, k.rest - sekunden))) return null;
      k.an = false;
      return k;
    },
    wirkSchritt(sekunden) {
      const x = s().wirkt;
      if (!x || (x.rest -= sekunden) > 0) return null;
      s().wirkt = null;
      return x;
    },
    wert: (id) => (s().wirkt && WIRKUNGEN[s().wirkt.w].id === id ? WIRKUNGEN[s().wirkt.w].werte[s().wirkt.q] / 100 : 0),
    preis: () => glueckPreis(api.kosten(), s().glueck),
    kaufen() {
      if (s().glueck >= GLUECK_MAX || api.belegt("kiste") || !api.bezahlen(this.preis())) return false;
      api.starten("kiste", 0, evoLevel(s().glueck).lv);
      return true;
    },
  };
}

export function kampfMit(w, wert) {
  const roh = w.krit + w.kritMehr + wert("krit"), mehr = Math.max(0, roh - 1);
  return { ...w, krit: Math.min(1, roh), kritMehr: mehr, kritSchaden: w.kritSchaden - w.kritMehr + mehr + wert("kritSchaden"), regeneration: w.regeneration + wert("reparatur"), nachladen: w.nachladen * (1 - wert("nachladen")) };
}

export function kistenSeite(box, api) {
  const { kisten } = api, sel = api.seltenheiten();
  box.innerHTML =
    '<div id="kisten-bank"><video id="kisten-video" muted playsinline loop preload="none" poster="bilder/menue/werkbank.webp"></video><canvas id="kisten-naht" width="640" height="360"></canvas></div><p id="kisten-satz" role="status"></p>' +
    `<div id="kisten-plaetze">${'<button type="button"><i></i><b></b><small></small></button>'.repeat(PLAETZE)}</div>` +
    `<div class="uhtml">${karteHtml("kiste", [])}</div>` +
    '<details id="kisten-zahlen"><summary>Chancen und Stärken</summary><table><thead><tr><th>Kiste</th><th>Chance</th><th>Öffnen</th></tr></thead><tbody></tbody></table><table><thead><tr><th>Wirkung</th><th>Primitiv</th><th>Genesis</th></tr></thead><tbody></tbody></table></details>';
  const $ = (q) => box.querySelector(q), film = $("#kisten-video"), naht = $("#kisten-naht"), plaetze = [...$("#kisten-plaetze").children];
  const txt = (e, t) => e.textContent !== t && (e.textContent = t);
  const zeile = (farbe, ...t) => {
    const r = document.createElement("tr");
    r.append(...t.map((x) => Object.assign(document.createElement("td"), { textContent: x })));
    r.style.setProperty("--q", farbe);
    return r;
  };
  const [chance, staerke] = box.querySelectorAll("tbody");
  chance.append(...sel.map((x, q) => zeile(x.farbe, x.name, "", restKurz(OEFFNEN_MIN[q] * 60))));
  staerke.append(...WIRKUNGEN.map((x, w) => zeile(x.farbe, x.name, wirkungText({ w, q: 0 }), wirkungText({ w, q: 11 }))));
  const tippen = (i) => {
    const k = kisten.liste()[i], da = kisten.laeuft(), x = kisten.wirkt();
    if (!k) return api.meldung("Leerer Platz. Kisten bringt der goldene Gegner im Kampf");
    if (k.rest) {
      if (da) return api.meldung(da === k ? "Kiste öffnet sich: noch " + restKurz(k.rest) : "Immer nur eine Kiste gleichzeitig: noch " + restKurz(da.rest));
      kisten.starten(i);
    } else if (x) return api.meldung("Es wirkt schon eine Kiste: noch " + restKurz(x.rest));
    else api.geoeffnet(kisten.oeffnen(i));
    api.sichern();
    zeichnen();
  };
  plaetze.forEach((b, i) => b.addEventListener("click", () => tippen(i)));
  const ausbau = karte($("#kiste-ab"), {
    neu: () => zeichnen(),
    kaufen() {
      const l = api.lauf();
      if (l) return api.meldung("Erst fertig warten: noch " + restKurz(l.rest));
      if (kisten.glueck() >= GLUECK_MAX) return api.meldung("Schon auf höchster Stufe");
      if (!kisten.kaufen()) return api.meldung("Zu wenig Geld. Besiegte Gegner bringen Beute");
      api.sichern();
    },
  });
  function filmAn() {
    const arbeit = !!kisten.liste().length;
    film.poster = arbeit ? "bilder/menue/werkbank.webp" : "bilder/menue/werkbank-leer.jpg";
    if (!box.offsetParent || steht("werkstatt")) return film.pause();
    const datei = "bilder/video/raketen-" + (arbeit ? "kiste-3" : "leerlauf") + ".mp4";
    if (film.getAttribute("src") !== datei) {
      if (film.readyState > 1) {
        naht.getContext("2d").drawImage(film, 0, 0, 640, 360);
        naht.animate([{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 1000, fill: "forwards" });
      }
      film.src = datei;
    }
    if (film.paused) film.play().catch(() => {});
  }
  box.addEventListener("pointerup", () => film.paused && filmAn());
  new IntersectionObserver(filmAn).observe(box);
  function zeichnen() {
    const liste = kisten.liste(), x = kisten.wirkt(), g = kisten.glueck(), { evo, lv } = evoLevel(g), voll = g >= GLUECK_MAX;
    txt($("#kisten-satz"), x ? WIRKUNGEN[x.w].name + " " + wirkungText(x) + " · noch " + restKurz(x.rest) : liste.length ? "Kiste antippen: erst läuft die Zeit, dann öffnen" : "Der goldene Gegner im Kampf bringt Kisten");
    $("#kisten-satz").style.setProperty("--w", x ? WIRKUNGEN[x.w].farbe : "#4a535e");
    plaetze.forEach((b, i) => {
      const k = liste[i], fertig = !!k && !k.rest;
      b.className = k ? (fertig ? "fertig" : k.an ? "an" : "") : "leer";
      b.style.setProperty("--q", k ? sel[k.q].farbe : "#3a4660");
      b.style.setProperty("--f", k && k.an ? 100 * (1 - k.rest / (OEFFNEN_MIN[k.q] * 60)) + "%" : "0%");
      b.firstChild.style.backgroundImage = k ? "url(" + kisteBild(k.q) + ")" : "";
      txt(b.children[1], k ? sel[k.q].name : "Leer");
      txt(b.lastChild, k ? (fertig ? WIRKUNGEN[k.w].name : restKurz(k.rest)) : "");
    });
    const ab = (n) => prozent(chancen(n).slice(3).reduce((a, p) => a + p, 0));
    ausbau.zeigen({
      art: "kiste", i: 0, lauf: api.lauf(), geld: api.guthaben(), kacheln: [], evo: { nr: evo, lv: [lv] },
      name: "Kisten-Glück", zeile: "Evo " + evo + " · Level " + lv + "/12", balken: lv, preis: voll ? 0 : kisten.preis(), zeit: api.bauzeit(lv),
      wert: ab(g), nachher: voll ? "" : ab(g + 1), info: "Chance auf Selten oder besser", sinn: "Bessere Kisten fallen öfter, einfache seltener. Die beste bleibt immer sehr selten.", grund: voll ? "Höchste Stufe" : "",
    }, api.zahl);
    chancen(g).forEach((p, q) => txt(chance.children[q].children[1], prozent(p)));
    filmAn();
  }
  return zeichnen;
}
