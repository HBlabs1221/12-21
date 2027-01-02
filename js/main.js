import { LAENDER, FARBEN, FORMEN, MUSTER, ZEICHEN, STANDARD, fahneBild, fahneCode, fahneTeile } from "./fahne.js?v=251";
import { sprache, spracheMerken, t as uebersetzt } from "./sprache.js?v=251";
import { zahl, zahlFest, btc, dauer } from "./format.js?v=251";
import * as speicher from "./speicher.js?v=251";
import { storyLeben } from "./story-leben.js?v=251";
import { alsPilot, pilotFragen, pilotSetzen } from "./pilot.js?v=251";
import { fensterWache } from "./fenster.js?v=251";
import { uhrFragen, uhrPruefen, uhrSchritt, uhrSicher, uhrZeit } from "./uhr.js?v=251";
import { testEnde } from "./test-ende.js?v=251";
import { ERKLAERUNG, RAKETE } from "./erklaerung.js?v=251";
import { karte as ausbauKarte, karteHtml as ausbauHtml } from "./ausbau-karte.js?v=251";
import { RIG_EXTRA, ausbauBuchen, ausbauDauer, bauzeit, bauSchritt, kategorie, restKurz } from "./bauzeit.js?v=251";
import { kampfSystem, TOD_SEKUNDEN } from "./kampf.js?v=251";
import { tierSystem } from "./tiere.js?v=251";
import { dungeonSystem } from "./dungeons.js?v=251";
import { ANZAHL as SKILL_ANZAHL, RAKETEN_UPDATES, faehigkeitenSystem } from "./faehigkeiten.js?v=251";
import { loginTag } from "./login.js?v=251";
import { eliteWert, eventRest, eventSekunden, taeglichSystem } from "./taeglich.js?v=251";
import { techSystem } from "./tech.js?v=251";
import { forschungSystem, anzeige, tagNummer } from "./forschung.js?v=251";
import { abwehrErstatten, geldDaten, geldFaktor, geldUmstellen, umtauschen, zeitalterWechseln, zurueckAufAnfang } from "./geld.js?v=251";
import { drohnenSystem, drohnePruefen } from "./drohne.js?v=251";
import { zielSystem } from "./zieldrohne.js?v=251";
import { schildSystem } from "./schild.js?v=251";
import { kisteFallen, kisteOeffnen } from "./kiste-fall.js?v=251";
import { kampfMit, kisteBild, kisteOffenBild, kistenSeite, kistenSystem, evoLevel, WIRKT_SEK, WIRKUNGEN, wirkungText } from "./kisten.js?v=251";
import { preisSumme } from "./preise.js?v=251";
import { arenaSeite, BOSSE, BOSS_FIGUR, BOSS_NAME } from "./boss.js?v=251";
import { bossDienst, EVENTS_FREI, FEEDBACK_DATENSCHUTZ, FEEDBACK_MAX, feedbackSenden, NACHRICHTEN_DATENSCHUTZ, nachrichtenHolen, nachrichtText } from "./events.js?v=251";
import { LEBEN_SCHRIFT, LEBEN_FLUESSIG, lebenFarbe, NEON_FARBEN, neonFarbe, SCHILDER, schildTeile, schildWahl, SCHILD_SCHRIFT, schriftGeht, schriftWahl, designTon } from "./farben.js?v=251";
import { karteSetzen } from "./karte.js?v=251";
import { bauteilSystem, BAUTEILE } from "./bauteile.js?v=251";
import { tonSystem, tonWerte } from "./ton.js?v=251";
import { erfolgeSystem } from "./erfolge.js?v=251";
import { mechLevel } from "./statistik.js?v=251";
import { FREI as ONLINE_FREI, onlineDienst, onlineSeite } from "./onlinestand.js?v=251";
import { VERANTWORTLICH, rechtBereit, rechtText } from "./recht.js?v=251";
import { allesOnlineLoeschen, kontoDienst } from "./konto.js?v=251";
import { meldungenDienst, meldungenSeite } from "./meldungen.js?v=251";
import { allesLoeschen } from "./loeschen.js?v=251";
import { avatarBild, eigenerAvatar, nameFehler, nameGesperrt, nameSauber, ranglisteDienst, ranglisteSeite } from "./rangliste.js?v=251";
import { bauplanSystem } from "./bauplaene.js?v=251";
import { kampfAnzeige, mechSeite, techSeite, haushaltSeite, tradingSeite, miningSeite, zeitreiseSeite } from "./artefakt-ui.js?v=251";
import { schleifenFilm } from "./anim.js?v=251";
import { blitzen, funken, steht, zaehlen } from "./tipp.js?v=251";
import { gleiten, halten } from "./bedienung.js?v=251";
import { einkommenMelden, fehlen, grau, kopieren, sagen, speichernZeigen, wackeln } from "./antwort.js?v=251";
import { bauplanMoment } from "./bauplan-moment.js?v=251";
import { teileSystem } from "./teile.js?v=251";
import * as grafik from "./grafik.js?v=251";
import { haushaltSystem } from "./haushalt.js?v=251";
import { abhaken, dran, vonVorn, zeigen as einstiegZeigen } from "./einstieg.js?v=251";
import { auftrittOffen, auftrittZeigen, bossHilfe, bossRat, hilfeNiederlage, hilfeSieg, bossUrsache, kartenOffen, kartenPruefen, kartenQuelle, medailleMerken, medaillenZeile, fehlHinweis, neuAn, neuListe, satzLeiste, GOLD, goldZeigen, ueberLaden, ueberStand, ueberTempo, ueberZuenden, ueberSchritt, ueberErstesMal, UEBER, ziele, zielZeigen } from "./neu.js?v=251";
import { aufstiegZeigen, bossNiederlageZeigen, geschafftZeigen, grossZu, zeitreiseErgebnis } from "./gross.js?v=251";
import { bunkerSystem, bunkerSeite } from "./bunker.js?v=251";
import { farmSystem } from "./farm.js?v=251";
import * as Rig from "./rigs.js?v=251";
import * as Handel from "./handel.js?v=251";
import { reittierSystem } from "./reittiere.js?v=251";
import { permaSystem } from "./perma.js?v=251";
import { G } from "./gemini.js?v=251";
import { drohneMalen } from "./drohne-bild.js?v=251";
import { sammelFlug } from "./sammel-flug.js?v=251";
import { buehneStarten, buehneZeigen, buehnenFenster, heilStufe, kulisseLaden, nachGegnern } from "./buehne.js?v=251";
import { lookAnwenden, lookNr, METALLE, metallFarbe } from "./look.js?v=251";
import { versionBeiRueckkehr, versionPruefen } from "./version.js?v=251";
import "./ohne-netz.js?v=251";

const $ = (id) => document.getElementById(id);

let daten;
let stand;

let speichernGesperrt = false;
let kampf;
let eventKampf = null;
let tiere;
let dungeons;
let bauplaene;
let seitSieg = 0;
let taeglich;
let faehigkeiten;
let tech;
let forschung;
let sammelDrohne, erfolge;
let zielDrohne;
let schild;
let teile;
let haushalt;
let bunker, bunkerZeichnen, letzterUeberfall = 0;
const bunkerStufe = (nr) => (bunker ? bunker.n(nr) : 0);
let farm;
let reittiere;
let perma;
let sammelTakt = 0;
let kartenGeladen = () => false;
let letzterTick = Date.now();
let letztesSpeichern = Date.now();


async function json(pfad) {
  const holen = () => fetch(pfad + "?v=251");
  const antwort = await holen().catch(holen);
  if (!antwort.ok) throw new Error(pfad + " konnte nicht geladen werden");
  return antwort.json();
}

async function datenLaden() {
  const [einstellungen, zeitalter, upgrades, gegner, waffenDaten, tierDaten, dungeonDaten, faehigkeitDaten, btcDaten, techDaten, haushaltDaten, farmDaten, reittierDaten, permaDaten, teileDaten, neuigkeiten, look] = await Promise.all([
    json("data/einstellungen.json"),
    json("data/zeitalter.json"),
    json("data/upgrades.json"),
    json("data/gegner.json"),
    json("data/waffen.json"),
    json("data/tiere.json"),
    json("data/dungeons.json"),
    json("data/faehigkeiten.json"),
    json("data/bitcoin.json"),
    json("data/tech.json"),
    json("data/haushalt.json"),
    json("data/farm.json"),
    json("data/reittiere.json"),
    json("data/perma.json"),
    json("data/teile.json"),
    json("data/neuigkeiten.json"),
    json("data/look.json"),
  ]);
  return {
    einstellungen,
    zeitalter,
    upgrades,
    gegner,
    waffen: waffenDaten,
    tiere: tierDaten,
    dungeons: dungeonDaten,
    faehigkeiten: faehigkeitDaten,
    bitcoin: btcDaten,
    tech: techDaten,
    haushalt: haushaltDaten,
    farm: farmDaten,
    reittiere: reittierDaten,
    perma: permaDaten,
    zeitmaschine: teileDaten.zeitmaschine,
    mining: teileDaten.mining,
    teileProzent: teileDaten.teileProzent,
    teileKosten: teileDaten.teileKosten,
    teileAb: teileDaten.teileAb,
    neuigkeiten,
    look,
  };
}


const seite = () => stand.seiten[stand.aktiveSeite];
const zeitalter = () => daten.zeitalter.find((z) => z.id === seite().zeitalter) || daten.zeitalter[0];
const waehrung = () => zeitalter().waehrung;
const hoechstes = () => Math.max(zeitalter().nummer, stand.gemeinsam.forschung.za);
const upgradesHier = () =>
  daten.upgrades.filter((u) => u.wirkung !== "klick" && (!u.zeitalter || u.zeitalter === zeitalter().id) && hoechstes() >= (u.abZeitalter || 1));
const upgradeName = (u) => (u.namen && u.namen[zeitalter().id]) || u.name;
const upgradeText = (u) =>
  u.jeZeitalterFaktor && zeitalter().nummer > 1
    ? u.text.replace(/^\+[\d,]+/, "+" + zahl(upgradeWert(u))).replace("{w}", waehrung().name)
    : (stufe(u) >= u.knick ? u.textDanach : u.text).replace("{w}", waehrung().name);
const stufe = (u) => seite().upgrades[u.id] || 0;
const bauLauf = () => (seite().upgradeLauf ||= {});
const laeuft = (u) => u.id in bauLauf();
const laeufe = () => (stand.gemeinsam.ausbauLauf ||= {});
const ausbauLauf = (art, i) => {
  if (art !== "upgrade") return laeufe()[kategorie(art, i)] || null;
  const [id, rest] = Object.entries(bauLauf())[0] || [];
  return id ? { art, i: id, rest, ganz: bauzeit(daten.einstellungen.bauzeit, stufe({ id })) } : null;
};
const bauBelegt = (art, i) => !!ausbauLauf(art, i);
const bauRest = (art, i) => ausbauLauf(art, i).rest;
const warten = (art) => ({
  belegt: () => bauBelegt(art),
  starten: (i, n, von) => {
    const ganz = ausbauDauer(daten.einstellungen.bauzeit, von, n);
    laeufe()[kategorie(art, i)] = { art, i, n, rest: ganz, ganz };
  },
});
const wartenAlle = { belegt: bauBelegt, starten: (art, i, von) => warten(art).starten(i, 1, von) };
const kaufbar = (u) => !bauBelegt("upgrade") && stufe(u) < capOf(u) && guthaben() >= kosten(u);
const capOf = (u) => (u.zeitalter ? u.maxStufe : u.maxStufe * hoechstes());
const bandVon = (u, st) => (u.zeitalter ? 0 : Math.floor(st / u.maxStufe));
const kosten = (u) =>
  Math.ceil(u.grundKosten * Math.pow(u.kostenFaktor, stufe(u)) * (1 - Math.min(0.6, tech ? tech.wert("rabatt") : 0)));
const guthaben = () => seite().waehrungen[waehrung().id] || 0;

const zeitreisen = () => (stand && stand.gemeinsam && stand.gemeinsam.perma ? stand.gemeinsam.perma.neustarts || 0 : 0);
const zeitreiseFrei = () => !!seite().endbossBesiegt || zeitreisen() > 0;
function frei(name) {
  if (name === "reittiere" || name === "tiere") return false;
  if (name === "dungeons") return hoechstes() >= 3;
  const f = daten.einstellungen.freischalten[name];
  if (!f) return true;
  return seite().level >= (f.level || 1) && hoechstes() >= (f.zeitalter || 1);
}
const freiText = (n) => {
  const text = daten.einstellungen.freischalten[n].text.replace("{quellen}", bauplaene.quellenText("skill"));
  return n === "dungeons" && !bauplaene.quelle("dungeon") ? text.replace("Baupläne", "Geld") : text;
};
const freiListe = () => Object.keys(daten.einstellungen.freischalten).filter((n) => n[0] !== "_" && n !== "trading" && frei(n));
let freiVorher = null;

function freiPruefen() {
  const jetzt = freiListe();
  const k = jetzt.join(",");
  if (k === freiVorher) return;
  const alt = freiVorher === null ? null : freiVorher.split(",");
  freiVorher = k;
  leisteZeichnen();
  if (!alt) return;
  const neu = jetzt.filter((n) => !alt.includes(n));
  if (!neu.length) return;
  const f = daten.einstellungen.freischalten;
  hinweis("Neu: " + neu.map((n) => f[n].name).join(", "), neu.map((n) => freiText(n)).join(" "), "");
}


const upgradeWert = (u) => u.wertProStufe * Math.pow(u.jeZeitalterFaktor || 1, (u.zeitalter ? zeitalter().nummer : (u.abZeitalter || 1)) - 1 + bandVon(u, Math.min(stufe(u), capOf(u) - 1)));
function upgradeSumme(u) {
  const f = u.jeZeitalterFaktor || 1;
  const b0 = (u.zeitalter ? zeitalter().nummer : u.abZeitalter || 1) - 1;
  if (u.zeitalter) return u.wertProStufe * f ** b0 * stufe(u);
  if (u.knick) return u.wertProStufe * Math.min(u.knick, stufe(u)) + u.danach * Math.max(0, stufe(u) - u.knick);
  let rest = stufe(u);
  let summe = 0;
  for (let b = 0; rest > 0; b++) {
    const c = Math.min(u.maxStufe, rest);
    summe += c * f ** (b0 + b);
    rest -= c;
  }
  return summe * u.wertProStufe;
}
function summe(wirkung) {
  return upgradesHier()
    .filter((u) => u.wirkung === wirkung)
    .reduce((s, u) => s + upgradeSumme(u), 0);
}
function upgradeFortschritt() {
  const liste = upgradesHier();
  const hat = liste.reduce((s, u) => s + Math.min(stufe(u), capOf(u)), 0);
  const max = liste.reduce((s, u) => s + capOf(u), 0);
  return { hat, max, voll: liste.filter((u) => stufe(u) >= capOf(u)).length, anzahl: liste.length };
}

const klickWert = () => (zeitalter().klickGrundwert + summe("klick")) * (1 + tech.wert("produktion"));
const proSekunde = () => summe("proSekunde") * (1 + tech.wert("produktion")) * perma.ertrag();
const fruehAnteil = () => (13 - Math.min(12, Math.max(1, zeitalter().nummer))) / 12;
const tempoFaktor = () => 1 + (perma ? perma.wert("zeitalterTempo") * fruehAnteil() : 0);
const fruehFaktor = () => 1 + (perma ? perma.wert("fruehStaerke") * fruehAnteil() : 0);
const mechSchaden = () => (1 + bauteile.anteil(0)) * (1 + bauteile.muniSchaden()) * bauteile.evoFaktor() * ((1 - 0.17 * Math.max(0, 1 - bauteile.anteil(5))) / 0.83);
const KEIN_TIER = { schaden: 0, leben: 0, schadenProzent: 0, lebenProzent: 0 };
const tierBonus = () => (frei("tiere") ? tiere.bonus() : KEIN_TIER);
function schaden() {
  const tb = tierBonus();
  const grund = daten.einstellungen.kampf.grundSchaden + summe("schaden") + tb.schaden;
  const element = 1 + tech.wert("feuer") + tech.wert("gift");
  return grund * (1 + tb.schadenProzent) * (1 + tech.wert("schaden")) * fruehFaktor() * element * mechSchaden() * (1 + erfolge.bonus("schaden"));
}
const reittierBonus = (art) => (reittiere && frei("reittiere") ? reittiere.bonus(art) : 0);
const REITTIER_BONUS = {
  heilung: (w) => "Heilung +" + prozent(w) + " Leben/Sek.",
  schluessel: (w) => "Schlüssel-Chance +" + prozent(w),
  eier: (w) => "Eier-Chance +" + prozent(w),
  fpunkte: (w) => "★-Chance +" + prozent(w),
};
function kampfWerte() {
  const deckel = (id) => ((daten.waffen.zusatzWerte || []).find((x) => x.id === id) || { max: 1 }).max;
  const wert = (id) => Math.min(deckel(id), summe(id));
  const kritAlt = (wert("krit") + tech.wert("fernKrit")) * (1 + tech.wert("kritFaktor"));
  const kritRoh = Math.max(kritAlt, Math.min(0.75, kritAlt + (bauteile.anteil(1) + (bauteile.muniWirkung().krit || 0)) * (1 + tech.wert("kritFaktor"))));
  const kritMehr = Math.max(0, kritRoh - 1);
  return {
    art: "nah",
    muni: bauteile.muniWirkung(),
    krit: Math.min(1, kritRoh),
    kritMehr,
    raub: wert("raub"),
    ablenkung: bauteile.anteil(11),
    tempo: wert("tempo") + tech.wert("feuerrate") + bauteile.anteil(4),
    magazin: Math.max(1, Math.round((daten.einstellungen.kampf.munition || { schuss: 1e9 }).schuss + tech.wert("magazin"))),
    nachladen: ((daten.einstellungen.kampf.munition || { nachladenSek: 0 }).nachladenSek || 0) * (1 - Math.min(0.6, tech.wert("nachladen"))),
    mehrfach: Math.min(1, tech.wert("mehrfachschuss")),
    durchschlag: tech.wert("durchschlag"),
    abpraller: Math.min(1, tech.wert("abpraller")),
    explosiv: tech.wert("explosiv"),
    kaelte: Math.min(0.4, tech.wert("kaelte")),
    kritSchaden: summe("kritSchaden") + bauteile.anteil(10) + kritMehr,
    regeneration: summe("regeneration") + reittierBonus("heilung") + bauteile.anteil(6),
    zweihandReichweite: daten.waffen.zweihandReichweite,
    zweihandNebenschaden: daten.waffen.zweihandNebenschaden,
  };
}
let kisten = null;
const kisteWert = (id) => (eventKampf || !kisten ? 0 : kisten.wert(id));
const bossPlus = () => summe("bossjaeger") + zielDrohne.boss() + (perma ? perma.wert("bossSchaden") : 0) + (bunker ? bunker.bossPlus() : 0) + (forschung ? forschung.wert("bossSchaden") : 0);
const kampfTempo = () => (1 + angriffsTempo()) * (1 + kisteWert("feuerrate")) - 1;
const angriffsTempo = () => (reittiere && frei("reittiere") ? reittiere.tempo() : 0) + kampfWerte().tempo;
function kernwerte() {
  const w = kampfWerte();
  return [
    ["Schaden", zahl(schaden())],
    ["Feuerrate", "×" + zahl2(1 + angriffsTempo())],
    ["Krit-Chance", prozent(w.krit) + (w.kritMehr ? " (max.)" : "")],
    ["Krit-Schaden", "×" + zahl2(2 + w.kritSchaden)],
    ["Leben / Rüstung", zahl(maxLeben()) + " / " + prozent(bauteile.anteil(3))],
    ...(schild.stufe() ? [["Schutzschild", zahl(maxLeben() * schild.anteil())]] : []),
    ["Beute-Bonus", "+" + prozent(beuteBonus() * perma.ertrag() - 1)],
  ];
}
const zahl2 = (x) => x.toFixed(2).replace(".", ",");
const staerke = () => schaden() * 5 * (1 + angriffsTempo()) + maxLeben();
function maxLeben() {
  const tb = tierBonus();
  const grund = daten.einstellungen.kampf.grundLeben + summe("leben") + tb.leben;
  return grund * (1 + tb.lebenProzent) * (1 + tech.wert("leben")) * fruehFaktor() * (1 + bauteile.anteil(2));
}
const gegnerDaten = () => daten.gegner[zeitalter().id];
const xpBedarf = (level) =>
  Math.round(daten.einstellungen.level.grundXp * Math.pow(daten.einstellungen.level.faktor, level - 1));

function gutschreiben(menge) {
  if (!(menge > 0)) return;
  const s = seite();
  s.waehrungen[waehrung().id] = guthaben() + menge;
  s.gesamtVerdient += menge;
}

const beuteBonus = () => 1 + tech.wert("beute") + summe("beute") + sammelDrohne.geld() + erfolge.bonus("geld") + 0.005 * bunkerStufe(11);
const einkommen = () => proSekunde() + Math.max(seite().kampf.rate, seite().bestTempo) * beuteBonus();
einkommenMelden(einkommen);
function tempoMerken(sekunden) {
  const s = seite();
  s.bestTempo += Math.max(0, s.kampf.rate - s.bestTempo) * Math.min(1, sekunden / 60);
}
function punkteUmrechnen() {
  const s = seite(), f = stand.gemeinsam.forschung, sekunden = s.faehigkeiten.punkte * 0.3 + f.punkte * 5;
  if (!sekunden) return 0;
  const tempo = Math.max(s.kampf.rate, ...Object.values(s.zaKampf || {}).map((k) => (k && k.rate) || 0));
  const menge = (tempo || 120 * geldFaktor(hoechstes()) * perma.ertrag()) * beuteBonus() * sekunden;
  s.waehrungen[waehrung().id] = guthaben() + menge;
  s.faehigkeiten.punkte = f.punkte = 0;
  return menge;
}

function bezahlen(preis) {
  if (!(preis >= 0 && preis <= guthaben())) return false;
  seite().waehrungen[waehrung().id] = guthaben() - preis;
  return true;
}

function xpGeben(menge) {
  menge *= (1 + (perma ? perma.wert("xp") : 0)) * tempoFaktor();
  const s = seite();
  s.xp += menge;
  while (s.xp >= xpBedarf(s.level)) {
    s.xp -= xpBedarf(s.level);
    s.level += 1;
    ton.spielen("level");
    effekt(document.getElementById("spieler-box"), "effekte-treffer/stufe-auf", { groesse: "120px", dauer: 700 });
  }
}


let siegFenster = 0;
let heimfahrt = null;
function heimfahrtStarten(za, fertig) {
  const b = buehnenFenster()?.BUEHNE;
  let uhr = 0;
  const tippen = () => Date.now() - start > 1500 && schluss();
  const wo = [window, buehnenFenster()];
  const schluss = () => {
    if (!heimfahrt) return;
    heimfahrt = null;
    clearTimeout(uhr);
    for (const w of wo) w.removeEventListener("pointerdown", tippen, true);
    document.body.classList.remove("heimfahrt");
    $("anzeige")?.classList.remove("heimfahrt");
    b.heimEnde();
    fertig();
  };
  const start = Date.now();
  heimfahrt = schluss;
  if (!b?.heimfahrt?.(za, schluss)) return (heimfahrt = null), false;
  uhr = setTimeout(schluss, 25000);
  for (const w of wo) w.addEventListener("pointerdown", tippen, true);
  document.body.classList.add("heimfahrt");
  $("anzeige")?.classList.add("heimfahrt");
  return true;
}
const siegLaeuft = () => !!siegFenster || !!heimfahrt || !$("hinweis").hidden || !$("gross").hidden;
const storyPruefen = () => kartenGeladen() && !siegLaeuft() && kartenPruefen(seite().endbossBesiegt ? 13 : zeitalter().nummer);
const uhr = () => (stand.gemeinsam.uhr ||= uhrPruefen());
let uhrErst = true;
const wahreZeit = (jetzt = Date.now()) => uhrZeit(uhr(), jetzt);
const tagHeute = (jetzt) => tagNummer(wahreZeit(jetzt));
let uhrFrage = 0;
const uhrWartet = (jetzt) => uhrFrage > 0 && jetzt >= uhrFrage && jetzt - uhrFrage < 5000;
function tick() {
  storyPruefen();
  const jetzt = Date.now();
  autoKaufen(jetzt);
  const vorher = letzterTick;
  const sekunden = Math.max(0, (jetzt - vorher) / 1000);
  letzterTick = jetzt;
  const off = daten.einstellungen.offline;

  const pause = sekunden >= off.abSekunden ? Math.min(sekunden, offlineMaxStunden() * 3600) : 0;
  const gezaehlt = uhrSchritt(uhr(), vorher, jetzt, pause);
  if (pause || uhrErst) {
    uhrFrage = jetzt;
    uhrFragen(uhr).then(() => (uhrFrage = 0));
  }
  uhrErst = false;
  if (!uhrWartet(jetzt) && taeglich.schritt(wahreZeit(jetzt))) {
    if (!loginTag(stand.gemeinsam.login, tagHeute(jetzt))) tagZaehlen("login", 1);
    sichern();
  }

  const energieVorher = stand.gemeinsam.energie.wert;
  energieSchritt(jetzt);
  if (++sammelTakt % 20 === 0) sammelbuchPruefen(), erfolgePruefen();
  if (sammelTakt % 5 === 0) infoGrau();
  if (pause) {
    if (gezaehlt < pause) {
      for (const x of [seite().farm, stand.gemeinsam.rigs]) if (x.letzter) x.letzter = Math.max(x.letzter, jetzt - gezaehlt * 1000);
      if (pause - gezaehlt >= 60) kurzMeldung("Die Uhr war verstellt: " + dauer(pause - gezaehlt) + " Offline-Zeit zählen nicht noch einmal.");
    }
    const extra = eventSekunden(vorher, vorher + gezaehlt * 1000);
    const menge = einkommen() * (gezaehlt + extra) * offlineAnteil();
    gutschreiben(menge);
    let ueberfall = 0, bunkerGeld = 0;
    bunkerGeld = bunker.proSekunde(einkommen(), guthaben(), tech.wert("bunkerErtrag")) * gezaehlt;
    gutschreiben(bunkerGeld);
    const d = (ueberfall = bunker.ueberfall(menge, gezaehlt, einkommen()));
    if (d > 0) gutschreiben(d), statZaehlen("abgewehrt", 1);
    else if (d < 0) bezahlen(Math.min(-d, guthaben()));
    const beute = offlineBeute(gezaehlt, extra);
    statZaehlen("gegner", beute.siege);
    beute.energie = stand.gemeinsam.energie.wert - energieVorher;
    beute.ueberfall = ueberfall;
    beute.bunker = bunkerGeld;
    if (ueberfall) letzterUeberfall = ueberfall;
    if (sekunden >= off.meldungAbSekunden) offlineMeldung(sekunden - (pause - gezaehlt), gezaehlt, menge, beute);
    sichern();
  } else {
    gutschreiben(proSekunde() * sekunden * eventMal() * (1 + kisteWert("geld")) + bunker.proSekunde(einkommen(), guthaben(), tech.wert("bunkerErtrag")) * sekunden);
    tagZaehlen("minuten", sekunden / 60);
    drohneSchritt(sekunden);
    tempoMerken(sekunden);
    const steht = heimfahrt || liestGerade() || kartenOffen() || auftrittOffen() || $("intro") || !$("zurueck").hidden || kammerOffen || waechterAuftritt() || bossAuftritt();
    if (!steht && !document.hidden) schubStarten();
    if (!steht && !eventKampf && kisten.wirkSchritt(sekunden)) kurzMeldung("Die Wirkung der Kiste ist vorbei"), sichern();
    let rest = (steht ? 0 : sekunden) * (eventKampf || kampf.todRest() > 0 ? 1 : spielTempo() * (tempoRest() > 0 ? daten.einstellungen.energie.tempo.faktor : 1));
    do {
      const d = Math.min(0.3, rest);
      seitSieg += d;
      ueberSchritt(d * 1000);
      kampf.schritt(d);
      rest -= d;
    } while (rest > 1e-9 && !waechterAuftritt() && !bossAuftritt());
    dungeonLeisteZeichnen();
    eventZeichnen();
    if (eventKampf?.aus) eventEnde();
  }
  bauTakt(pause ? gezaehlt : sekunden);
  const kiste = kisten.schritt(pause ? gezaehlt : sekunden);
  if (kiste) kurzMeldung("Kiste fertig: " + daten.waffen.seltenheiten[kiste.q].name), sichern();
  kistenAnzeigen();
  statZaehlen("btc", Math.max(0, btcBesitz() - btcVorher));
  btcVorher = btcBesitz();
  einfuehrungSchritt();

  const nachrichten = farm.schritt(jetzt);
  if (!$("trading-fenster").hidden) tradingZeichnen(nachrichten[0]);
  if (!$("mining-fenster").hidden) miningZeichnen();
  rigsVerdienen(jetzt);
  handelTick(jetzt);
  if (!$("rigs-fenster").hidden) $("rigs-btc").textContent = "₿ " + btc(seite().btc.menge);
  for (const name of tech.schritt(jetzt)) {
    kurzMeldung("Forschung fertig: " + name);
    if (!$("tech-fenster").hidden) techZeichnen();
    sichern();
  }
  mechPlaeneHolen();
  forschung.schritt(zeitalter().nummer);
  fortschrittZaehlen();
  for (const tier of frei("tiere") ? tiere.schritt(jetzt) : []) {
    kurzMeldung((tier.reittier ? "Neues Reittier: " : "Geschlüpft: ") + tier.seltenheit.name + " – " + tier.name);
    if (tier.reittier) reittierAnzeigen();
    if (!$("reittiere-fenster").hidden) reittiereZeichnen();
    if (!$("tiere-fenster").hidden) tiereZeichnen();
    sichern();
  }

  freiPruefen();
  loginAnbieten(jetzt);
  eventBandZeichnen(jetzt);
  if (Math.abs(jetzt - letztesSpeichern) >= daten.einstellungen.speichern.alleSekunden * 1000) sichern();
  anzeigeAktualisieren();
}

const KEIN_PLATZ = "Speicher voll: nichts geändert. Bitte im Menü „Als Datei sichern“.";
const DATEI_ERINNERT = "the-game-datei-erinnert";
let woanders = false, fensterSperren = null, fehlerGemeldet = 0;
const dateiGemerkt = () => {
  try {
    localStorage.setItem(DATEI_ERINNERT, String(Date.now()));
  } catch {}
};
const ablage = (() => {
  try {
    return localStorage;
  } catch {
    return null;
  }
})();
const fenster = fensterWache(ablage);
function speicherWache() {
  const sperren = () => {
    if (woanders) return;
    woanders = true;
    const box = el("div");
    box.id = "woanders";
    box.setAttribute("role", "alertdialog");
    box.style.cssText = "position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;background:#06131ff5;color:#d6fbff;text-align:center";
    const knopf = el("button", "knopf", "Hier weiterspielen (neu laden)");
    knopf.addEventListener("click", () => location.reload());
    box.append(el("p", "", "Das Spiel ist in einem anderen Fenster offen."), knopf);
    document.body.append(box);
  };
  fensterSperren = sperren;
  window.addEventListener("storage", () => fenster.meins() || sperren());
  if (!fenster.meins()) sperren();
  if (!ablage) return;
  const zuletzt = Number(ablage.getItem(DATEI_ERINNERT));
  if (!zuletzt) return dateiGemerkt();
  if (Date.now() - zuletzt > 7 * 86400000) setTimeout(() => (dateiGemerkt(), kurzMeldung("Tipp: Im Menü „Als Datei sichern“, dann geht nichts verloren.")), 8000);
}

function sichern() {
  if (speichernGesperrt || woanders) return false;
  if (!fenster.meins()) return fensterSperren?.(), false;
  letztesSpeichern = Date.now();
  const ok = speicher.speichern(stand);
  if (!ok && Date.now() - fehlerGemeldet > 60000) (fehlerGemeldet = Date.now()), kurzMeldung("Speichern nicht möglich! Bitte im Menü „Als Datei sichern“.");
  $("speicher-hinweis").textContent = ok
    ? "Gespeichert " + new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })
    : "Speichern nicht möglich! Bitte „Als Datei sichern“.";
  return ok;
}


function el(tag, klasse, text) {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  if (text !== undefined) e.textContent = text;
  return e;
}

function mischen(hex, mit, anteil) {
  const a = hex.match(/\w\w/g).map((x) => parseInt(x, 16));
  const b = mit.match(/\w\w/g).map((x) => parseInt(x, 16));
  return "#" + a.map((v, i) => Math.round(v * (1 - anteil) + b[i] * anteil).toString(16).padStart(2, "0")).join("");
}

function farbenSetzen() {
  grafik.stueckeMelden(daten.waffen.waffen);
  const f = zeitalter().farben;
  const boese = stand.aktiveSeite === "boese";
  const ton = (c) => (boese ? mischen(c, "#2b1a3d", 0.5) : c);
  const stil = document.documentElement.style;
  document.body.classList.toggle("boese", boese);
  stil.setProperty("--haupt", ton(f.haupt));
  stil.setProperty("--zweit", ton(f.zweit));
  stil.setProperty("--akzent", ton(f.akzent));
  stil.setProperty("--symbol", f.symbol || "#6f7780");
  const au = stand.gemeinsam.figur.aussehen;
  const umhang = daten.haushalt.aussehen.find((a) => a.id === au.aktiv);
  const spielerFarbe = umhang ? umhang.farbe : "#3c8fe0";
  stil.setProperty("--spieler", spielerFarbe);
  spielerBildSetzen();
  stil.setProperty("--geld-bild", grafik.waehrungBild(zeitalter()));
}


function spielerBildSetzen() {
  $("chip-held-bild").style.backgroundImage = mechBild || "";
}

const schreib = (id, text) => {
  const e = $(id);
  if (e.textContent !== text) e.textContent = text;
};
function anzeigeAktualisieren() {
  if (document.hidden) return;
  const s = seite();
  zaehlen($("zaehler-zahl"), guthaben(), zahlRuhig);
  const btcDa = frei("bitcoin");
  $("zaehler-btc").hidden = !btcDa;
  $("chip-geld").classList.toggle("ohne-btc", !btcDa);
  if (btcDa) schreib("zaehler-btc", "₿ " + btc(s.btc.menge));
  zaehlen($("chip-staerke"), staerke(), (n) => "⚔ " + zahl(n));
  schreib("chip-level", "Lv " + s.level);
  schreib("energie-chip", tempoRest() > 0 ? Math.floor(tempoRest() / 60) + ":" + String(Math.floor(tempoRest() % 60)).padStart(2, "0") : String(stand.gemeinsam.energie.wert));
  const f = upgradeFortschritt();
  $("aufstieg-fuellung").style.width = (f.max ? (100 * f.hat) / f.max : 0) + "%";
  $("aufstieg-balken").title = "Aufstieg: Upgrades " + f.voll + "/" + f.anzahl + " auf Höchststufe";
  $("chip-xp").style.width = Math.min(100, (100 * s.xp) / xpBedarf(s.level)) + "%";
  if (!$("mech-fenster").hidden) upgradeKarteZeichnen();
  kampfZeichnen();
  abzeichenZeichnen();
  sammlerBildSetzen();
  if (!$("mech-fenster").hidden) mechZeichnen();
  if (!$("tech-fenster").hidden) techZeichnen();
  if (!$("bunker-fenster").hidden) bunkerZeichnen();
  zieleKnopfZeichnen();
  if (!$("tiere-fenster").hidden) brutZeichnen();
  if (!$("rigs-fenster").hidden) rigsZeichnen();
  if (!$("perma-fenster").hidden) permaSeiteZeichnen();
}

let infoBauen = null;

function zahlRuhig(n) {
  return uebersetzt(zahlFest(n));
}
function infoZeigen(bauen) {
  infoBauen = bauen;
  if (infoZeichnen()) $("info").hidden = false;
}

function infoZu() {
  infoBauen = null;
  $("info").hidden = true;
  if (!$("mech-fenster").hidden) upgradeKategorienZeichnen();
}

function infoZeichnen() {
  if (!infoBauen) return false;
  const o = infoBauen();
  if (!o) {
    infoZu();
    return false;
  }
  const bild = $("info-bild");
  bild.hidden = !o.bild;
  bild.style.backgroundImage = o.bild || "";
  bild.style.backgroundColor = o.farbe || "transparent";
  bild.classList.toggle("rund", !!o.rund);
  $("info-titel").textContent = o.titel;
  $("info-titel").style.color = o.titelFarbe || "";
  const inhalt = $("info-inhalt");
  inhalt.replaceChildren();
  for (const z of o.zeilen || []) if (z) inhalt.append(typeof z === "string" ? el("p", "hinweis", z) : z);
  const knoepfe = $("info-knoepfe");
  knoepfe.replaceChildren();
  for (const k of o.knoepfe || []) {
    if (!k) continue;
    const b = el("button", "knopf" + (k.rot ? " rot" : "") + (k.still ? " still" : "") + (k.aus === true ? " matt" : ""), k.text);
    b.type = "button";
    b.disabled = k.aus === true;
    if (typeof k.aus === "string") grau(b, k.aus);
    const tun = () => {
      k.aktion(b);
      if (k.bleibt) return;
      if (k.zu) infoZu();
      else infoZeichnen();
    };
    if (k.halten) halten(b, tun);
    else b.addEventListener("click", tun);
    knoepfe.append(b);
  }
  return true;
}

function infoGrau() {
  const alle = [...$("info-knoepfe").children];
  if (!infoBauen || !alle.some((b) => b.classList.contains("grau"))) return;
  const jetzt = (infoBauen()?.knoepfe || []).filter(Boolean);
  alle.forEach((b, i) => b.classList.contains("grau") && jetzt[i] && grau(b, typeof jetzt[i].aus === "string" ? jetzt[i].aus : ""));
}

function marken(liste) {
  const reihe = el("div", "werte-reihe");
  for (const [text, farbe] of liste) {
    const m = el("span", "wert-marke", text);
    if (farbe) m.style.color = farbe;
    reihe.append(m);
  }
  return reihe;
}

let spielerLebenVorher = 0;

function effekt(box, pfad, o = {}) {
  if (!box || document.hidden) return null;
  const n = pfad.startsWith("effekte-gegner-zustand") ? 8 : pfad.startsWith("effekte-gegner-neu") || pfad.startsWith("effekte-faehigkeiten-neu") ? 4 : 6;
  const e = el("span", "effekt" + (o.klasse ? " " + o.klasse : ""));
  e.style.backgroundImage = G(pfad);
  e.style.backgroundSize = n * 100 + "% 100%";
  if (o.groesse) e.style.setProperty("--groesse", o.groesse);
  if (o.hinten) box.prepend(e);
  else box.append(e);
  const a = e.animate([{ backgroundPositionX: "0%" }, { backgroundPositionX: "100%" }], { duration: o.dauer || 420, easing: `steps(${n - 1}, jump-none)`, iterations: o.schleife ? Infinity : 1, fill: "forwards" });
  if (!o.schleife) a.onfinish = () => e.remove();
  return e;
}

let mechBild = "", mechBildFuer = 0;
function mechBildHolen() {
  const b = buehnenFenster();
  if (!b || !b.BUEHNE) return;
  const nr = bauteile.evo();
  if (mechBildFuer === nr || !b.BUEHNE.fertig(nr)) return;
  const c = document.createElement("canvas");
  c.width = 163;
  c.height = 152;
  b.MECHBILD(c);
  mechBildFuer = nr;
  mechBild = `url(${c.toDataURL()})`;
  spielerBildSetzen();
  leisteZeichnen();
}

const eventGegner = (nr) => daten.gegner[daten.zeitalter[nr - 1].id];
const eventDps = () => {
  const w = kampfWerte();
  return (schaden() * (1 + angriffsTempo()) * (1 + w.krit * (1 + w.kritSchaden))) / daten.einstellungen.kampf.sekundenProSchlag;
};
function eventStarten(art, fertig) {
  if (eventKampf || kammerOffen || kampf.imDungeon()) return kurzMeldung("Erst den Dungeon beenden."), false;
  const lauf = { kampf: { stufe: 1, welle: 1 }, traenke: 0 }, vorlage = eventGegner(zeitalter().nummer);
  const e = { haupt: kampf, figur: BOSS_FIGUR[art], name: BOSS_NAME[art], fertig, aus: false };
  const k = kampfSystem({
    ...kampf.api,
    seite: () => lauf,
    gegnerDaten: () => ({ ...vorlage, boss: { ...vorlage.boss, faehigkeiten: [] } }),
    bossRegeln: () => ({ ...daten.einstellungen.kampf.boss, sekunden: 60, muede: null, phasen: [], wutSchaden: 2, trefferHoechstens: 0.06 }),
    ereignis: (was) => (was === "bossNiederlage" || was === "bossSieg") && (e.aus = true),
    gutschreiben: () => {},
    xpGeben: () => {},
  });
  eventKampf = e;
  k.bossStarten();
  e.gegner = k.zustand(true).gegner[0];
  e.gegner.leben = e.gegner.maxLeben = Math.max(1, eventDps()) * 400;
  e.treffer = maxLeben() * 0.008;
  e.gegner.schaden = e.treffer;
  seiteSchliessen();
  kampf = k;
  $("event-name").textContent = BOSSE[art];
  eventZeichnen();
  $("event-kampf").hidden = false;
  return true;
}
function eventZeichnen() {
  if (!eventKampf) return;
  const genau = kampf.zustand(true).bossRest, rest = Math.ceil(genau);
  eventKampf.gegner.schaden = eventKampf.treffer * (1 + 0.05 * (60 - genau));
  $("event-uhr").textContent = rest >= 60 ? "1:00" : "0:" + String(rest).padStart(2, "0");
  $("event-schaden").textContent = zahl(eventKampf.gegner.maxLeben - Math.max(0, eventKampf.gegner.leben));
}
function eventEnde(aufgegeben) {
  const e = eventKampf;
  if (!e) return;
  eventKampf = null;
  kampf = e.haupt;
  $("event-kampf").hidden = true;
  e.fertig(aufgegeben ? null : e.gegner.maxLeben - Math.max(0, e.gegner.leben));
}

let karteSeit = 0;
function karteDeckt() {
  if (!kartenOffen() && $("gross").hidden && ["info", "profil-fenster", "login", "intro"].every((id) => $(id)?.hidden !== false)) return !!(karteSeit = 0);
  karteSeit ||= performance.now();
  return performance.now() - karteSeit > 3000;
}

function kampfZeichnen() {
  const z = kampf.zustand();
  const s = seite();
  const ko = z.kosmos;
  schreib("stufe-text", z.boss
    ? "Boss · " + Math.ceil(z.bossRest) + " Sek."
    : ko
      ? "Stockwerk " + ko.welle + (ko.art === "zwischen" ? " · Turm-Wächter" : ko.art === "elite" ? " · Elite" : "") + " · ×" + ko.mult.toFixed(2).replace(".", ",")
      : "Level " + z.stufe + (z.elite ? " · Elite" : ""));
  document.body.classList.toggle("im-kosmos", !!ko);
  $("stufe-text").classList.toggle("turm-waechter", !!ko && ko.art === "zwischen");
  const punkte = $("wellen-punkte");
  const kp = z.boss ? "boss" : ko ? "k|" + ko.welle + "|" + ko.beste : "";
  if (punkte.dataset.k !== kp) {
    punkte.dataset.k = kp;
    punkte.replaceChildren();
    if (ko) {
      const ab = Math.floor((ko.welle - 1) / 10) * 10;
      for (let i = ab + 1; i <= ab + 10; i++)
        punkte.append(el("span", "punkt klein" + (i < ko.welle ? " fertig" : i === ko.welle ? " jetzt" : "") + (i === ko.beste ? " beste" : "")));
    }
  }
  $("tod-uhr").hidden = !z.tod;
  if (z.tod) {
    schreib("tod-zahl", String(Math.ceil(z.tod)));
    schreib("tod-text", mechName() + " ist gefallen … wird zusammengeflickt:");
    $("tod-uhr").style.setProperty("--f", 100 * (1 - z.tod / TOD_SEKUNDEN) + "%");
  }
  $("spieler-balken").style.width = (100 * z.spielerLeben) / z.maxLeben + "%";
  schreib("spieler-leben", zahl(Math.ceil(z.spielerLeben)) + "/" + zahl(Math.ceil(z.maxLeben)));

  const beute = Math.max(0, ...z.gegner.filter((g) => !g.boss && !g.zwischen && !g.farb) .map((g) => g.beute || 0));
  if (beute && !heimfahrt) goldZeigen($("arena"), (c) => !!buehnenFenster()?.GOLDBILD?.(c, zeitalter().nummer), (ort) => goldLohn(beute, ort), stand.gemeinsam.kisten);

  lookAnwenden(look());
  buehneZeigen(kammerOffen ? { ...z, gegner: [] } : z, {
    marken: z.marken,
    zieldrohne: zielDrohne.ausbau(),
    zielkampf: { marke: Math.round(100 * zielDrohne.marke()), schwach: zielDrohne.wert(3), stoer: z.stoerung, schild: zielDrohne.schild() && z.schild && z.schild.laedt ? 1 : 0 },
    za: zeitalter().nummer,
    eventBoss: eventKampf?.figur,
    waehrung: zeitalter().nummer,
    dungeon: kampf.imDungeon() || kammerOffen,
    evo: aussehenEvo(),
    schildFarbe: schildTon(),
    muniBild: stand.gemeinsam.figur.muniBild,
    schmuck: stand.gemeinsam.figur.schmuck,
    raketen: daten.faehigkeiten.aktiv.map((a) => a.id),
    raketenArt: faehigkeiten.kampfArt(),
    mitRaketen: frei("faehigkeiten") && faehigkeiten.aktive().length > 0,
    zeitreisen: zeitreisen(),
    befreit: !!s.endbossBesiegt,
    licht: !eventKampf && !kisteGehtAuf && kisten.wirkt() ? WIRKUNGEN[kisten.wirkt().w].farbe : "",
    tempo: (1 + ueberTempo(kampfTempo())) / daten.einstellungen.kampf.sekundenProSchlag,
    schaden: spielerLebenVorher <= z.maxLeben ? spielerLebenVorher - z.spielerLeben : 0,
    spielTempo: spielTempo() * (tempoRest() > 0 ? daten.einstellungen.energie.tempo.faktor : 1),
    ohneZahlen: stand.gemeinsam.einstellungen.schadenszahlen === false,
    verdeckt: !imKampf() || karteDeckt(),
  });
  const gross = z.gegner.find((g) => (g.boss || g.zwischen) && g.leben > 0);
  $("boss-leben").hidden = !gross;
  if (gross) {
    $("boss-name").translate = eventKampf?.figur !== "titan";
    $("boss-name").textContent = eventKampf ? eventKampf.name : gross.boss ? "Boss Zeitalter " + zeitalter().nummer : gross.dungeon ? gross.name : "Anführer";
    $("boss-fuellung").style.width = (100 * gross.leben) / gross.maxLeben + "%";
  }
  mechBildHolen();
  kampfAnzeigen({ ...z, dungeon: kampf.imDungeon() || kammerOffen });
  kampfToene(z);
  muniZeichnen(z);
  spielerLebenVorher = z.spielerLeben;

  const fehlt = aufstiegFehlt();
  const bereit = !z.boss && fehlt !== null && !fehlt.length;
  const kb = z.boss ? "laeuft" : bereit ? "bereit" : "zu";
  const knopf = $("boss-knopf");
  if (knopf.dataset.k !== kb) {
    knopf.dataset.k = kb;
    $("boss-bild").style.backgroundImage = G("obere-leiste/" + (bereit || z.boss ? "boss" : "boss-gesperrt"));
    $("boss-text").textContent = z.boss ? "läuft" : "Boss";
    knopf.classList.toggle("bereit", bereit);
  }
}

function muniZeichnen(z) {
  const box = $("muni-anzeige");
  if (!box || z.magazin === undefined) return;
  const laden = z.nachladen > 0;
  box.classList.toggle("laedt", laden);
  const kiste = box.querySelector(".muni-kiste");
  const bildK = grafik.stueckBild("schild", zeitalter(), "", false);
  if (kiste._b !== bildK) kiste.style.backgroundImage = kiste._b = bildK;
  const reihe = box.querySelector(".muni-reihe");
  const zeigen = Math.min(10, z.magazin);
  const voll = Math.ceil((z.muni / z.magazin) * zeigen - 1e-9);
  const k = zeigen + "|" + voll + "|" + (z.magazin > 10 ? z.muni : "");
  if (reihe.dataset.k !== k) {
    reihe.dataset.k = k;
    reihe.replaceChildren();
    for (let i = 0; i < zeigen; i++) reihe.append(el("span", "muni-kugel" + (i < voll ? "" : " leer")));
    if (z.magazin > 10) reihe.append(el("span", "muni-zahl", String(z.muni)));
  }
  box.querySelector(".muni-fuellung").style.width = Math.round(z.nachladen * 100) + "%";
}

function bossTippen() {
  if (kampf.istBoss()) return;
  if (kampf.imDungeon()) return kurzMeldung("Erst den laufenden Dungeon beenden.");
  const fehlt = aufstiegFehlt();
  const boss = gegnerDaten().boss;
  if (fehlt !== null && !fehlt.length) {
    grossZu("niederlage");
    kampf.bossStarten();
    return kampfZeichnen();
  }
  infoZeigen(() => ({
    titel: boss ? boss.name[stand.aktiveSeite] || boss.name.gut : "Boss",
    bild: grafik.symbolBild("schloss"),
    zeilen: fehlt === null ? ["Das nächste Zeitalter kommt später."] : [(boss && boss.endboss ? "Der letzte Boss öffnet die Zeitreise und den Endlos-Turm." : "Der Boss öffnet das nächste Zeitalter.") + " Dafür brauchst du noch:", marken(fehlt.map((f) => [f]))],
  }));
}

function aufstiegFehlt() {
  const boss = gegnerDaten().boss;
  if (!boss || (!boss.endboss && !daten.zeitalter.some((x) => x.id === boss.naechstesZeitalter))) return null;
  const a = daten.einstellungen.aufstieg;
  const nr = zeitalter().nummer;
  const s = seite();
  const fehlt = [];
  if (a.levelJeZeitalter && s.level < a.levelJeZeitalter * nr) fehlt.push("Level " + a.levelJeZeitalter * nr + " (du: " + s.level + ")");
  if (a.stufe && s.kampf.stufe < a.stufe) fehlt.push("Level " + a.stufe + " schaffen (du: " + s.kampf.stufe + ")");
  if (a.alleUpgradesMax) {
    const f = upgradeFortschritt();
    if (f.voll < f.anzahl) fehlt.push("Alle Upgrades auf Höchststufe (fertig: " + f.voll + " von " + f.anzahl + ")");
  }
  return fehlt;
}



function bildKachel(o) {
  const k = el("button", "kachel" + (o.leer ? " leer" : "") + (o.rund ? " rund" : "") + (o.gewaehlt ? " gewaehlt" : "") + (o.glanz ? " glanz" : ""));
  k.type = "button";
  if (o.titel) k.title = o.titel;
  if (o.farbe && !o.leer) {
    const sel = daten.waffen.seltenheiten.find((s) => s.farbe === o.farbe);
    k.style.background = sel ? `${G("lager-kacheln/" + sel.id)} center / 100% 100% no-repeat` : o.farbe;
    if (sel) k.classList.add("gemini-kachel");
  }
  if (o.leucht && o.leucht.q > 0) {
    k.classList.add("leucht");
    k.style.setProperty("--leucht", o.leucht.farbe);
    k.style.setProperty("--leucht-r", 4 + o.leucht.q * 3 + "px");
    k.style.setProperty("--leucht-s", o.leucht.q * 0.7 + "px");
  }
  const bild = el("span", "kachel-bild");
  if (o.bild) bild.style.backgroundImage = o.bild;
  k.append(bild);
  if (o.marke) k.append(el("span", "kachel-name", o.marke));
  if (o.sterne > 0) k.append(el("span", "sterne", "★".repeat(o.sterne)));
  if (o.lv) k.append(el("span", "kachel-lv", o.lv));
  if (o.anzahl > 1) k.append(el("span", "kachel-anzahl", "×" + o.anzahl));
  if (o.punkt) k.append(el("span", "kachel-punkt"));
  if (o.plus) k.append(el("span", "kachel-plus", "＋"));
  if (o.beste) k.append(el("span", "kachel-beste", "Beste"));
  if (o.combo) (k.dataset.combo = o.combo.nr), k.append(el("span", "kachel-combo" + (o.combo.beste ? " beste" : ""), (o.combo.beste ? "★ " : "") + "Combo " + o.combo.nr));
  if (o.stufe) k.dataset.stufe = o.stufe;
  if (o.klick) k.addEventListener("click", o.klick);
  else k.disabled = true;
  return k;
}

const zeitalterVon = (id) => daten.zeitalter.find((x) => x.id === id) || zeitalter();





function upgradeKategorienZeichnen() {
  const fbox = $("faehigkeiten-box");
  fbox.hidden = !frei("faehigkeiten");
  if (!fbox.hidden) faehigkeitenZeichnen();
}

let uWahl = "", uKarte = null, uListe = "";
function upgradeKarteZeichnen() {
  const liste = upgradesHier(), box = $("upgrades"), namen = liste.map(upgradeName).join();
  if (!liste.length) return;
  if (uListe !== namen) {
    uListe = namen;
    box.innerHTML = ausbauHtml("u", liste.map((u) => ({ name: upgradeName(u), bild: "center/contain no-repeat" })));
    box.querySelectorAll(".ab-k").forEach((k, i) => ((k.dataset.upgrade = liste[i].id), (k.firstChild.style.backgroundImage = grafik.upgradeBild(liste[i].wirkung))));
    uKarte = ausbauKarte(box.firstChild, {
      neu: upgradeKarteZeichnen,
      waehlen: (i) => (uWahl = upgradesHier()[i].id),
      kaufen() {
        const u = upgradesHier().find((x) => x.id === uWahl);
        if (bauBelegt("upgrade")) return kurzMeldung("Erst fertig warten: noch " + restKurz(bauRest("upgrade")));
        if (stufe(u) >= capOf(u)) return kurzMeldung("Schon auf höchster Stufe");
        if (!kaufen(u)) kurzMeldung("Zu wenig Geld. Besiegte Gegner bringen Beute");
      },
    });
  }
  const u = liste.find((x) => x.id === uWahl) || liste[0], st = stufe(u), voll = st >= capOf(u), [vorher, nachher] = upgradeGewinn(u);
  uWahl = u.id;
  uKarte.zeigen({
    art: "upgrade", i: u.id, lauf: ausbauLauf("upgrade"), geld: guthaben(), wahl: liste.indexOf(u),
    kacheln: liste.map((x) => ({ text: "Lv " + stufe(x), fertig: stufe(x) >= capOf(x), up: stufe(x) < capOf(x) && guthaben() >= kosten(x) })),
    name: upgradeName(u), zeile: "Stufe " + st + "/" + capOf(u), balken: voll ? 12 : st % 12, n: voll ? 0 : 1,
    preis: voll ? 0 : kosten(u), zeit: bauzeit(daten.einstellungen.bauzeit, st),
    wert: vorher || "", nachher: voll ? "" : nachher, info: upgradeText(u) + " je Stufe.", sinn: ERKLAERUNG[u.wirkung], grund: voll ? "Fertig" : "",
  }, zahl);
}

function upgradesZeichnen() {
  upgradeKarteZeichnen();
  autoZeichnen();
  upgradeKategorienZeichnen();
  anzeigeAktualisieren();
}

const GEWINN = { schaden, leben: () => maxLeben(), tempo: () => 1 + angriffsTempo() };
function mitStufeMehr(u, wert) {
  const liste = seite().upgrades, alt = liste[u.id];
  try {
    liste[u.id] = stufe(u) + 1;
    return wert();
  } finally {
    liste[u.id] = alt;
  }
}
function upgradeGewinn(u) {
  const wert = GEWINN[u.wirkung], z = u.wirkung === "tempo" ? (x) => "×" + zahl2(x) : zahl;
  return wert ? [z(wert()), z(mitStufeMehr(u, wert))] : [];
}

const GRUPPEN = [
  {
    id: "kampf",
    name: "Kampf",
    reiter: [
      ["arena", "Kampf", () => kosmosUmschalten(false)],
      ["kosmos-buehne", "Endlos-Turm", () => kosmosUmschalten(true), "zeitreise"],
      ["dungeon-fenster", "Dungeons", dungeonsZeichnen, "dungeons"],
    ],
  },
  {
    id: "held",
    name: "Mech",
    reiter: [
      ["mech-fenster", "Kommandozentrale", () => (upgradesZeichnen(), mechZeichnen.oeffnen(-1))],
      ["tiere-fenster", "Haustiere", () => tiereZeichnen(), "tiere"],
      ["reittiere-fenster", "Reittiere", () => reittiereZeichnen(), "reittiere"],
    ],
  },
  {
    id: "fortschritt",
    name: "Tech",
    reiter: [
      ["tech-fenster", "Tech-Baum", () => techZeichnen(), "tech"],
      ["sammelbuch", "Sammelbuch", () => (sammelbuchPruefen(), sammelbuchZeichnen()), "tiere"],
    ],
  },
  {
    id: "geld",
    name: "Basis",
    reiter: [
      ["bunker-fenster", "Bunker", () => bunkerZeichnen()],
      ["handel-fenster", "BTC-Handel", () => handelZeichnen(), "bitcoin"],
      ["mining-fenster", "Mining", () => miningZeichnen(), "bitcoin"],
      ["rigs-fenster", "Rig-Shop", () => rigsZeichnen(), "bitcoin"],
    ],
  },
  { id: "zeitreise", name: "Zeitreise", reiter: [["zeitmaschine-fenster", "Zeitreise", () => zeitreiseZeichnen(), "zeitreise"], ["perma-fenster", "Perma-Baum", () => permaSeiteZeichnen(), "zeitreise"]] },
  { id: "menue", name: "Menü", versteckt: true, reiter: [["menue", "Einstellungen", () => lookWahlZeichnen()]] },
];
const NAV_SVG = {
  kampf: '<path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/>',
  held: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  fortschritt: '<path d="M9 3h6"/><path d="M10 3v6l-4 8a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-8V3"/>',
  geld: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5"/>',
  zeitreise: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
};
let offeneGruppe = null;
let offenerReiter = null;
const imKampf = () => !offenerReiter || offenerReiter === "arena" || offenerReiter === "kosmos-buehne";
const seiteGewechselt = () => {
  document.body.classList.toggle("im-menue", !imKampf());
  if (!imKampf()) $("kurzmeldung").hidden = true;
};
const letzterReiter = {};
const reiterOffen = (r) => !r[3] || (r[3] === "zeitreise" ? zeitreiseFrei() : frei(r[3]));
const reiterVon = (g) => (g.reiter || []).filter(reiterOffen);
const gruppeVon = (fensterId) => GRUPPEN.find((g) => g.reiter && g.reiter.some((r) => r[0] === fensterId));

const fensterVerstecken = () => {
  $("beute-streifen").hidden = true;
  for (const g of GRUPPEN) for (const r of g.reiter || []) if (r[0] !== "arena" && $(r[0])) $(r[0]).hidden = true;
};

function kosmosUmschalten(an) {
  if (an === kampf.istKosmos()) return;
  if (an && kampf.istBoss()) return kurzMeldung("Erst den Boss-Kampf beenden.");
  if (an && kampf.imDungeon()) return kurzMeldung("Erst den laufenden Dungeon beenden.");
  kampf.kosmos(an);
  const st = kampf.kosmosStand();
  if (an) kurzMeldung("Endlos-Turm: Stockwerk " + st.welle + " · Geld ×" + st.mult.toFixed(2).replace(".", ",") + (st.beste ? " · Bestes Stockwerk " + st.beste : ""));
  kampfZeichnen();
}

function seiteSchliessen() {
  fensterVerstecken();
  offeneGruppe = null;
  offenerReiter = null;
  seiteGewechselt();
  leisteZeichnen();
}
function reiterZeichnen(g, aktiv) {
  const offene = reiterVon(g), leiste = $("reiter"), alt = leiste.querySelector(".an"), von = alt?.getBoundingClientRect();
  const gleiche = offene.some((rr) => rr[0] === alt?.dataset.reiter);
  leiste.replaceChildren();
  leiste.hidden = offene.length < 2;
  for (const rr of offene) {
    const k = el("button", "reiter-knopf" + (rr[0] === aktiv ? " an" : ""), rr[1]);
    k.type = "button";
    k.dataset.reiter = rr[0];
    k.addEventListener("click", () => seiteOeffnen(g.id, rr[0]));
    leiste.append(k);
  }
  if (gleiche) gleiten(leiste, von, leiste.querySelector(".an"));
}
const untenMessen = () => document.documentElement.style.setProperty("--unten", $("leiste").offsetHeight + ($("reiter").hidden ? 0 : $("reiter").offsetHeight) + "px");
function kampfReiterZeichnen() {
  reiterZeichnen(GRUPPEN[0], kampf.istKosmos() ? "kosmos-buehne" : "arena");
  untenMessen();
}

function zumAusbau(gruppeId, fensterId, nummer, reiter) {
  seiteOeffnen(gruppeId, fensterId);
  if (fensterId === "bunker-fenster") return $(fensterId).querySelector(nummer === undefined ? ".bunker-modul.bereit[data-i]" : `.bunker-modul[data-i="${nummer}"]`)?.scrollIntoView({ block: "nearest" });
  const seite = $(fensterId)?.querySelector(".karte")?.firstElementChild?.shadowRoot;
  if (!seite) return;
  const mech = fensterId === "mech-fenster";
  if (mech && reiter !== undefined) return mechZeichnen.oeffnen(reiter);
  const waffe = mech && nummer === undefined && upgradesHier().find((u) => u.id === "keule");
  if (waffe && kaufbar(waffe)) return mechZeichnen.oeffnen(7);
  let teil = mech && nummer !== undefined ? seite.querySelectorAll(".pl")[nummer] : seite.querySelector(mech ? ".pl.up" : ".kt.up");
  const drohne = mech && !teil && seite.querySelector(".dr.up");
  const schildKnopf = mech && !teil && !drohne && seite.querySelector("#sbauen:not(.arm)");
  if (mech) mechZeichnen.oeffnen(drohne ? 2 : schildKnopf ? 6 : !teil && werteBezahlbar() ? 7 : 0);
  if (schildKnopf) return schildKnopf.scrollIntoView({ block: "nearest" });
  if (drohne) teil = drohne;
  if (!teil) return;
  if (!drohne) teil.click();
  teil.scrollIntoView({ block: "nearest" });
  seite.querySelector(drohne ? "#dbauen" : mech ? "#bauen" : "#tbauen")?.scrollIntoView({ block: "nearest" });
}
function seiteOeffnen(gruppeId, fensterId) {
  const g = GRUPPEN.find((x) => x.id === gruppeId);
  const offene = g ? reiterVon(g) : [];
  if (!offene.length) return seiteSchliessen();
  const r = offene.find((x) => x[0] === (fensterId || letzterReiter[g.id])) || offene[0];
  fensterVerstecken();
  document.documentElement.style.setProperty("--oben", $("kopf").offsetHeight + "px");
  offeneGruppe = g.id;
  offenerReiter = r[0];
  seiteGewechselt();
  letzterReiter[g.id] = r[0];
  reiterZeichnen(g, r[0]);
  r[2]();
  const f = r[0] === "arena" ? null : $(r[0]);
  if (!f) {
    leisteZeichnen();
    untenMessen();
    return;
  }
  f.classList.add("seite");
  f.hidden = false;
  f.querySelector(".karte").scrollTop = 0;
  leisteZeichnen();
  untenMessen();
}

const teilBildDatei = (id) => (id.startsWith("zm-") ? "zeitmaschine-teile/" + id.slice(3) : "mining-teile/" + ({ "mi-oekostrom": "oeko-strom-modul", "mi-rechnerteil": "rechner-teil" }[id] || id.slice(3)));
const LEISTE_BILD = { kampf: "kampf", held: "held", fortschritt: "tech", geld: "geld-stapel", zeitreise: "zeitreise" };
function leisteZeichnen() {
  const leiste = $("leiste");
  leiste.replaceChildren();
  for (const g of GRUPPEN) {
    if (g.versteckt) continue;
    if (g.id === "zeitreise" && !zeitreiseFrei()) {
      if (hoechstes() < 10) continue;
      const k = el("button", "rund gesperrt");
      k.type = "button";
      const r = el("span", "rund-symbol");
      r.style.setProperty("--bild", G("untere-leiste/zeitreise"));
      k.append(r, el("span", "rund-name", g.name));
      k.addEventListener("click", () => kurzMeldung("Die Zeitreise öffnet sich nach dem Boss von Zeitalter 12."));
      leiste.append(k);
      continue;
    }
    if (g.reiter && !reiterVon(g).length) continue;
    const an = offeneGruppe === g.id;
    const knopf = el("button", "rund" + (an ? " an" : ""));
    knopf.type = "button";
    knopf.dataset.id = g.id;
    const rund = el("span", "rund-symbol");
    if (g.id === "held" && mechBild) rund.style.setProperty("--bild", mechBild);
    else if (LEISTE_BILD[g.id]) rund.style.setProperty("--bild", G("untere-leiste/" + LEISTE_BILD[g.id]));
    else rund.innerHTML = `<svg class="ico" viewBox="0 0 24 24">${NAV_SVG[g.id] || ""}</svg>`;
    knopf.append(rund, el("span", "rund-name", g.name));
    const inWahl = () => g.id === "held" && offenerReiter === "mech-fenster" && !mechZeichnen.suche("#auswahl").hidden;
    knopf.addEventListener("click", () => (an ? (inWahl() ? mechZeichnen.oeffnen(-1) : seiteSchliessen()) : seiteOeffnen(g.id, g.id === "kampf" ? (kampf.istKosmos() ? "kosmos-buehne" : "arena") : undefined)));
    leiste.append(knopf);
  }
  if (imKampf()) kampfReiterZeichnen();
  abzeichenZeichnen();
}
const bossFehlt = () => ({ schild: schild.hatPlan() && !schild.stufe() ? (schild.baubar() ? 2 : 1) : 0, ziel: !zielDrohne.aktiv() });
const bossFehltJetzt = () => (seite().kampf.bossWartet ? bossFehlt() : {});
const hilfeDa = () => {
  const zahlbar = (i) => bunker.darf(i) && guthaben() >= bunker.preis(stand.gemeinsam.bunker[i]);
  const heute = tagHeute(), geholt = bauplaene.dungeonRest(heute) === 0;
  const hoehlen = !frei("dungeons") || (!geholt && bauplaene.dungeonNurGeld(heute)) ? "" : geholt ? "geholt" : dungeons.schluessel() > 0 ? "offen" : "keineSchluessel";
  return { hoehlen, geschuetz: zahlbar(3), bunker: stand.gemeinsam.bunker.some((_, i) => zahlbar(i)), schluessel: frei("dungeons") && !bauplaene.dungeonVoll(heute) ? dungeons.schluessel() : 0, schild: bossFehlt().schild > 1, ziel: zielDrohne.baubar(guthaben()), mech: bauteile.baubar() > 0 };
};
const werteBezahlbar = () => upgradesHier().some(kaufbar);
const teileFrei = () => (bauBelegt("teil") ? 0 : bauteile.baubar()), techFrei = () => (frei("tech") && !bauBelegt("tech") ? forschung.moeglich() : 0);
const muniBezahlbar = () => !bauBelegt("muni") && Array.from({ length: bauteile.muniOffen() }, (_, i) => bauteile.muniStand(i).lv.some((l, k) => l < 12 && guthaben() >= bauteile.muniPreis(i, k))).some(Boolean);
const raketeBezahlbar = () => { const i = frei("faehigkeiten") && !bauBelegt("rakete") ? raketeBillig() : undefined; return frei("faehigkeiten") && (!!freieRakete() || (i !== undefined && guthaben() >= faehigkeiten.levelKosten(i))); };
const basisBereit = (mining) => {
  const r = stand.gemeinsam.rigs, zahlbar = (i) => bunker.darf(i) && guthaben() >= bunker.preis(stand.gemeinsam.bunker[i]);
  const wehr = (i) => bunker.wehrDarf(i) && guthaben() >= bunker.preis(stand.gemeinsam.wehr[i]);
  const rig = (i) => { const p = Rig.preis(r, i < 12 ? "rig" : RIG_EXTRA[i - 12], i); return p !== null && p <= seite().btc.menge; };
  return [
    ["bunker-fenster", (!bauBelegt("bunker") && stand.gemeinsam.bunker.some((_, i) => zahlbar(i))) || (!bauBelegt("wehr") && [0, 1].some(wehr)) ? 1 : 0],
    ["mining-fenster", mining],
    ["rigs-fenster", frei("bitcoin") && rigsOffen() && !bauBelegt("rig") && [...Array(15).keys()].some(rig) ? 1 : 0],
  ];
};
const AUSBAU_REITER = { held: "mech-fenster", fortschritt: "tech-fenster", zeitreise: "zeitmaschine-fenster" };
function abzeichenZeichnen() {
  const bereit = (gruppe) => teile.alle().filter((t) => t.gruppe === gruppe && !bauBelegt("teile", t.id) && teile.baubar(t.id)).length;
  const basis = basisBereit(frei("bitcoin") ? bereit("mining") : 0);
  AUSBAU_REITER.geld = (basis.find(([, x]) => x) || basis[0])[0];
  const n = {
    held: teileFrei() + (!bauBelegt("drohne") && sammelDrohne.baubar(guthaben()) ? 1 : 0) + (!bauBelegt("schild") && schild.baubar() ? 1 : 0) + (werteBezahlbar() ? 1 : 0) + (!bauBelegt("ziel") && zielDrohne.baubar(guthaben()) ? 1 : 0) + (muniBezahlbar() ? 1 : 0) + (raketeBezahlbar() ? 1 : 0),
    fortschritt: techFrei(),
    geld: basis.reduce((a, [, x]) => a + x, 0),
    zeitreise: bereit("zeit"),
  };
  zielZeigen($("arena"), kampf.imDungeon() || kammerOffen || einstiegId || $("pilot-frage") || kampf.zustand().boss || !$("beute-streifen").hidden ? [] : ziele(n.held, n.fortschritt, taeglich.truheBereit(), bossFehltJetzt()), (gruppe, fenster, reiter) => (gruppe === "truhe" ? aufgabenZeigen() : zumAusbau(gruppe, fenster, undefined, reiter)));
  for (const b of $("leiste").children) {
    const t = n[b.dataset.id] > 99 ? "99+" : String(n[b.dataset.id] || "");
    if (b.dataset.n !== t) b.dataset.n = t;
  }
  for (const k of $("reiter").children) k.classList.toggle("geht", offeneGruppe === "geld" ? basis.some(([r, x]) => x && r === k.dataset.reiter) : n[offeneGruppe] > 0 && k.dataset.reiter === AUSBAU_REITER[offeneGruppe]);
  menuePunkte();
}

function allesZeichnen() {
  pilotSetzen(stand.gemeinsam.pilot);
  farbenSetzen();
  $("zeitalter-name").classList.toggle("lang", zeitalter().name.length > 20);
  $("zeitalter-name").replaceChildren("Zeitalter " + zeitalter().nummer, el("small", "", zeitalter().name.replace("–", "\u2060–\u2060")));
  upgradesZeichnen();
  freiVorher = freiListe().join(",");
  leisteZeichnen();
  spielerBildSetzen();
  faehigkeitLeisteZeichnen();
}

let ranglisteImProfil = null, serverRufen = null, serverOffen = null, ranglisteDabei = () => false, ranglisteAendern = null;
let profilWahl = 0;
const mechAlbum = (n) => "bilder/album/mech-" + n + ".webp";
const avatarErlaubt = (n) => (eigenerAvatar(n) ? n : Math.min(n, bauteile.evo()));
const TITEL = { gegner: "Gegner-Schreck", tech: "Kopf der Forschung", plaene: "Hüter der Baupläne", drohne: "Ass der Drohnen", bosse: "Boss-Schreck", bauteile: "Hand am Mech", raketen: "Ass der Raketen", munition: "Meister der Munition", btc: "Bitcoin-Legende", zeitreisen: "Kind der Zeit", dungeons: "Schrecken der Dungeons", truhen: "Glückspilz" };
const titelName = (id = stand.gemeinsam.figur.titel) => (Object.hasOwn(TITEL, id) ? TITEL[id] : "");
function profilSchild() {
  const name = el("b", "rang-name", stand.gemeinsam.figur.name), titel = titelName();
  if (titel) name.append(el("small", "rang-titel", titel));
  const mech = stand.gemeinsam.figur.mechName;
  if (mech) name.append(el("small", "rang-titel", "Mech: " + mech));
  $("profil-schild").replaceChildren(name);
}
let profilFahne = "";
function fahnenBau() {
  const bild = fahneBild(profilFahne), t = fahneTeile(profilFahne) || STANDARD, kopf = $("profil-fahne");
  kopf.hidden = !bild;
  for (const k of $("profil-laender").children) {
    const an = profilFahne === "l-" + k.dataset.land;
    k.classList.toggle("gewaehlt", an), k.setAttribute("aria-pressed", an);
  }
  if (bild) kopf.src = bild;
  const wahl = (stelle, n) => {
    const neu = [...t];
    neu[stelle] = n;
    profilFahne = fahneCode(neu);
    fahnenBau();
  };
  const reihe = (titel, stelle, anzahl, knopfBild, name) => {
    const r = el("div", "fahne-reihe");
    r.setAttribute("role", "group");
    r.setAttribute("aria-label", titel);
    r.append(el("b", "", titel));
    for (let n = 0; n < anzahl; n++) {
      const k = Object.assign(el("button", profilFahne && t[stelle] === n ? "gewaehlt" : ""), { type: "button" });
      k.setAttribute("aria-label", name(n));
      k.setAttribute("aria-pressed", !!profilFahne && t[stelle] === n);
      knopfBild(k, n);
      k.addEventListener("click", () => wahl(stelle, n));
      r.append(k);
    }
    return r;
  };
  const muster = (stelle) => (k, n) => {
    const neu = [...t];
    neu[stelle] = n;
    k.append(Object.assign(el("img"), { src: fahneBild(fahneCode(neu)), alt: "" }));
  };
  const farbe = (k, n) => (k.style.background = FARBEN[n]);
  const weg = Object.assign(el("button", "knopf still klein", "Keine Fahne"), { type: "button" });
  weg.addEventListener("click", () => ((profilFahne = ""), fahnenBau()));
  $("profil-fahnenbau").replaceChildren(
    ...(bild ? [Object.assign(el("img", "fahne-gross"), { src: bild, alt: "Deine Fahne" })] : []),
    reihe("Form", 0, FORMEN.length, muster(0), (n) => FORMEN[n]),
    reihe("Muster", 1, MUSTER.length, muster(1), (n) => MUSTER[n]),
    ...[2, 3, 4].map((s, i) => reihe("Farbe " + (i + 1), s, FARBEN.length, farbe, (n) => "Farbe " + (n + 1))),
    reihe("Zeichen", 5, ZEICHEN.length, muster(5), (n) => ZEICHEN[n]),
    weg,
  );
}
function laenderListe() {
  const namen = new Intl.DisplayNames([document.documentElement.lang || "de"], { type: "region" });
  const alle = LAENDER.map((c) => [c, namen.of(c.toUpperCase())]).filter(([c, n]) => n && n.toLowerCase() !== c).sort((a, b) => a[1].localeCompare(b[1]));
  $("profil-laender").replaceChildren(
    ...alle.map(([c, name]) => {
      const k = Object.assign(el("button", profilFahne === "l-" + c ? "gewaehlt" : ""), { type: "button" });
      k.dataset.land = c;
      k.setAttribute("aria-pressed", profilFahne === "l-" + c);
      k.append(Object.assign(el("img"), { loading: "lazy", src: "bilder/flaggen/" + c + ".svg", alt: "" }), el("span", "", name));
      k.addEventListener("click", () => ((profilFahne = "l-" + c), fahnenBau()));
      return k;
    }),
  );
}
function heldInfo() {
  const s = seite(), fig = stand.gemeinsam.figur;
  $("beute-streifen").hidden = true;
  profilWahl = avatarErlaubt(fig.avatar);
  const wahl = [...Array.from({ length: bauteile.evo() }, (_, i) => i + 1), ...Array.from({ length: 144 }, (_, i) => 101 + i)];
  const bilder = wahl.map((nr, i) => {
    const k = el("button", "knopf still klein");
    k.type = "button";
    k.setAttribute("aria-label", "Avatar " + (i + 1));
    k.append(Object.assign(el("img", "rang-bild"), { loading: "lazy", src: avatarBild(nr), alt: "" }));
    k.addEventListener("click", () => ((profilWahl = nr), malen()));
    return k;
  });
  const malen = () => {
    const n = profilWahl || bauteile.evo();
    $("profil-bild").style.backgroundImage = `url(${avatarBild(n)})`;
    bilder.forEach((k, i) => (k.classList.toggle("gewaehlt", wahl[i] === n), k.setAttribute("aria-pressed", wahl[i] === n)));
  };
  $("profil-avatare").replaceChildren(...bilder);
  malen();
  profilFahne = fig.fahne;
  laenderListe();
  fahnenBau();
  const da = erfolge.reihen().filter((r) => r.stufe > 0 && TITEL[r.id]);
  $("profil-titel").replaceChildren(...[["", da.length ? "kein Titel" : "kommt mit Erfolgen"], ...da.map((r) => [r.id, TITEL[r.id]])].map(([id, name]) => Object.assign(el("option", "", name), { value: id })));
  $("profil-titel").value = da.some((r) => r.id === fig.titel) ? fig.titel : "";
  profilSchild();
  $("profil-name").value = fig.name;
  $("profil-mechname").value = fig.mechName;
  $("profil-geschlecht").value = fig.geschlecht;
  $("profil-meldung").textContent = fig.name && nameGesperrt(fig.name) ? "Dieser Name geht nicht." : "";
  $("profil-werte").replaceChildren(
    marken([["Evo " + bauteile.evo()], ["Level " + s.level + " · " + Math.floor((100 * s.xp) / xpBedarf(s.level)) + " %"], ["Stärke " + zahl(staerke())]]),
  );
  $("profil-kern").replaceChildren(marken(kernwerte().map(([name, wert]) => [name + " " + wert])));
  $("profil-erfolge").textContent = "Erfolge " + erfolge.anzahl() + "/144";
  fensterZeigen("profil-fenster");
  ranglisteImProfil?.();
}
function profilSpeichern() {
  const fig = stand.gemeinsam.figur, name = nameSauber($("profil-name").value), fehler = name ? nameFehler(name) : "";
  if (fehler) return wackeln($("profil-name")), ($("profil-meldung").textContent = fehler);
  if (nameGesperrt($("profil-mechname").value)) return wackeln($("profil-mechname")), ($("profil-meldung").textContent = "Dieser Name geht nicht.");
  if (!name && ranglisteDabei()) return ($("profil-meldung").textContent = "Du stehst in der Rangliste, dafür brauchst du einen Namen.");
  fig.name = name;
  fig.mechName = $("profil-mechname").value.replace(/[<>]/g, "").trim().slice(0, 16);
  fig.geschlecht = $("profil-geschlecht").value;
  fig.titel = $("profil-titel").value;
  fig.avatar = profilWahl;
  fig.fahne = profilFahne;
  profilSchild();
  $("profil-meldung").textContent = "";
  speichernZeigen($("profil-speichern"), () => sichern() || (woanders || !fenster.meins() ? "Nicht gespeichert. Das Spiel ist in einem anderen Fenster offen." : "Nicht gespeichert. Der Speicher im Browser ist voll oder gesperrt."));
  if (ranglisteDabei()) ranglisteAendern();
  else ranglisteImProfil?.();
}


function geldInfo() {
  infoZeigen(() => ({
    titel: zahl(guthaben()) + " " + waehrung().name,
    bild: grafik.waehrungBild(zeitalter()),
    zeilen: [
      marken([["+" + zahl(proSekunde()) + " pro Sek."], ["Kampf +" + zahl(seite().kampf.rate) + " pro Sek."]]),
      marken([["⏱ Offline zählen höchstens " + offlineMaxStunden() + " Std."]]),
    ],
  }));
}

const laufZeitalter = () => Math.max(zeitalter().nummer, Math.min(12, Math.floor(stand.gemeinsam.forschung.marke / 11) + 1));
function zeitalterKarten() {
  const box = el("div", "za-karten"), jetzt = zeitalter().nummer, lauf = laufZeitalter(), sichtbar = hoechstes() + 1;
  for (const z of daten.zeitalter) {
    const nr = z.nummer, nebel = nr > sichtbar, k = seite().zaKampf && seite().zaKampf[nr];
    const b = el("button", "za-karte" + (nebel ? " nebel" : "") + (nr === jetzt ? " jetzt" : "") + (nr > lauf ? " zu" : ""));
    b.type = "button";
    const bild = el("span", "za-bild");
    bild.style.backgroundImage = nebel ? grafik.symbolBild("schloss") : grafik.waehrungBild(z);
    b.append(bild, el("b", "", nebel ? "???" : nr + ". " + z.name), el("small", "", nebel ? "" : nr === jetzt ? "Du bist hier" : nr < lauf ? "Level " + (k ? k.stufe : 99) : nr === lauf ? "Level " + (k ? k.stufe : 1) : "Gesperrt"));
    if (nebel) b.setAttribute("aria-label", "Zeitalter " + nr + ", noch unbekannt");
    b.addEventListener("click", () => {
      if (nr === jetzt) return;
      if (nr > lauf) return kurzMeldung(nebel ? "Dieses Zeitalter liegt noch im Nebel." : "Besiege erst den Boss von Zeitalter " + (nr - 1) + ".");
      zeitalterGehen(z);
    });
    box.append(b);
  }
  return box;
}
const DUNGEON_AUS = "Dungeon verlassen. Der Schlüssel bleibt dir.";
function zeitalterGehen(z) {
  if (kampf.imDungeon()) kurzMeldung(DUNGEON_AUS);
  fortschrittZaehlen();
  kampf.kosmos(false);
  zeitalterWechseln(seite(), zeitalter(), z, z.nummer < laufZeitalter());
  kampf.neuStarten();
  infoZu();
  allesZeichnen();
  sichern();
  kurzMeldung("Du kämpfst jetzt in Zeitalter " + z.nummer + ": " + z.name);
}

function levelWahl() {
  const box = el("div", "level-wahl"), k = seite().kampf, weit = kampf.weit();
  const gehen = (n) => {
    fortschrittZaehlen();
    const dungeon = kampf.imDungeon();
    if (!kampf.levelWaehlen(n)) return kurzMeldung(kampf.istBoss() ? "Erst den Boss-Kampf beenden." : "Im Endlos-Turm gibt es keine Level-Auswahl.");
    if (dungeon) kurzMeldung(DUNGEON_AUS);
    sichern();
    infoZeichnen();
  };
  const knopf = (text, name, n) => {
    const b = el("button", "", text);
    b.type = "button";
    b.setAttribute("aria-label", name);
    b.disabled = n < 1 ? k.stufe <= 1 : k.stufe >= weit;
    b.addEventListener("click", () => gehen(Math.max(1, k.stufe + n)));
    return b;
  };
  const halten = el("button", "halten" + (k.halten ? " an" : ""), k.halten ? "Bleibt hier" : "Hier bleiben");
  halten.type = "button";
  halten.setAttribute("aria-pressed", String(!!k.halten));
  halten.addEventListener("click", () => {
    k.halten = !k.halten;
    sichern();
    infoZeichnen();
  });
  box.append(knopf("−10", "10 Level zurück", -10), knopf("−1", "1 Level zurück", -1), el("b", "", "Level " + k.stufe), knopf("+1", "1 Level vor", 1), knopf("+10", "10 Level vor", 10), halten);
  return box;
}

function zeitalterInfo() {
  infoZeigen(() => {
    const fehlt = aufstiegFehlt();
    const f = daten.einstellungen.freischalten;
    const ab = (n) => (n === "dungeons" ? 3 : f[n].zeitalter || 1);
    const naechstes = Object.keys(f)
      .filter((n) => n[0] !== "_" && n !== "reittiere" && n !== "tiere" && n !== "trading" && !frei(n))
      .sort((a, b) => ab(a) - ab(b) || (f[a].level || 1) - (f[b].level || 1))[0];
    return {
      titel: "Zeitalter " + zeitalter().nummer + ": " + zeitalter().name,
      bild: grafik.waehrungBild(zeitalter()),
      zeilen: [
        zeitalter().story,
        fehlt === null ? "" : fehlt.length ? "Für den Boss fehlt noch:" : "Der Boss wartet. Tippe im Kampf auf „Boss herausfordern“.",
        fehlt && fehlt.length ? marken(fehlt.map((x) => [x])) : "",
        !naechstes ? "" : naechstes === "dungeons" || f[naechstes].zeitalter ? "Als Nächstes: " + f[naechstes].name + " ab Zeitalter " + (f[naechstes].zeitalter || 3) + "." : "Als Nächstes: " + f[naechstes].name + " ab Level " + f[naechstes].level + ".",
        levelWahl(),
        zeitalterKarten(),
        medaillenZeile(),
      ],
    };
  });
}


function verdienen(ereignis) {
  const menge = klickWert();
  gutschreiben(menge);
  anzeigeAktualisieren();
  const flug = el("span", "flug", "+" + zahl(menge));
  const rahmen = $("szene").getBoundingClientRect();
  flug.style.left = ereignis.clientX - rahmen.left + "px";
  flug.style.top = ereignis.clientY - rahmen.top + "px";
  $("szene").append(flug);
  flug.addEventListener("animationend", () => flug.remove());
}


const sterne = (n) => "★".repeat(n) + "☆".repeat(Math.max(0, 5 - n));
const prozent = (anteil) => (anteil * 100).toLocaleString("de-DE", { maximumSignificantDigits: 2 }) + " %";













function tierKachel(w, marke, anzahl) {
  if (!w) return bildKachel({ leer: true, marke });
  return bildKachel({
    anzahl: anzahl > 1 ? anzahl : undefined,
    titel: w.name,
    farbe: w.seltenheit.farbe,
    glanz: w.seltenheit.glanz,
    bild: grafik.tierBild(w.id),
    sterne: w.sterne,
    lv: marke,
    punkt: tiere.mergbar(w.nr),
    klick: () => tierInfo(w.nr),
  });
}

function tierInfo(nr) {
  infoZeigen(() => {
    const t = seite().tiere;
    const w = tiere.werte(tiere.finde(nr));
    if (!w) return null;
    const art = w.supporterArt === "schaden" ? "Schaden" : "Leben";
    const tun = (aktion) => () => {
      aktion(nr);
      kampf.neuStarten();
      tiereZeichnen();
      anzeigeAktualisieren();
      sichern();
    };
    const imTeam = t.kaempfer === w.nr || t.supporter.includes(w.nr);
    return {
      titel: w.name + " " + "★".repeat(w.sterne),
      titelFarbe: w.seltenheit.farbe,
      bild: grafik.tierBild(w.id),
      farbe: w.seltenheit.farbe,
      zeilen: [
        el("div", "hinweis", w.seltenheit.name),
        el("div", "hinweis", "Als Kämpfer:"),
        marken([["⚔ +" + zahl(w.schaden)], ["♥ +" + zahl(w.leben)]]),
        el("div", "hinweis", "Als Helfer:"),
        marken([[art + " +" + prozent(w.supporterProzent)]]),
      ],
      knoepfe: [
        { text: "Als Kämpfer", aus: t.kaempfer === w.nr, aktion: tun(tiere.alsKaempfer) },
        { text: "Als Helfer", aus: tiere.plaetze() === 0 || t.supporter.includes(w.nr), aktion: tun(tiere.alsSupporter) },
        imTeam ? { text: "Aus dem Team", rot: true, aktion: tun(tiere.herausnehmen) } : null,
        { text: "Mergen (3 gleiche → nächste Stufe)", aus: !tiere.mergbar(w.nr), aktion: tun((nr) => tiere.mergen(nr)) },
      ],
    };
  });
}

function brutZeichnen() {
  const brut = tiere.brutListe(Date.now());
  const plaetze = tiere.brutPlaetze();
  const eier = seite().tiere.eier;
  $("brut-text").textContent = brut.length || eier.length ? "" : "Noch kein Ei. Gegner lassen manchmal eins fallen.";
  const nester = $("brut-plaetze");
  const kn = plaetze + "|" + brut.map((b) => b.seltenheit.id).join(",");
  if (nester.dataset.k !== kn) {
    nester.dataset.k = kn;
    nester.replaceChildren();
    for (let i = 0; i < plaetze; i++) {
      const nest = el("div", "nest" + (brut[i] ? "" : " leer"));
      const bild = el("span", "ei gross");
      if (brut[i]) bild.style.backgroundImage = grafik.eiBild(brut[i].seltenheit.farbe);
      nest.append(bild, el("span", "nest-zeit"));
      if (brut[i]) nest.addEventListener("click", () => brutInfo(i));
      nester.append(nest);
    }
  }
  brut.forEach((b, i) => {
    if (nester.children[i]) nester.children[i].querySelector(".nest-zeit").textContent = dauer(Math.ceil(b.restSekunden));
  });
  const reihe = $("eier-reihe");
  const k = eier.map((e) => e.seltenheit).join(",");
  if (reihe.dataset.k === k) return;
  reihe.dataset.k = k;
  reihe.replaceChildren();
  for (const e of eier) {
    const b = el("span", "ei");
    b.style.backgroundImage = grafik.eiBild((daten.waffen.seltenheiten[e.seltenheit] || daten.waffen.seltenheiten[0]).farbe);
    reihe.append(b);
  }
}



function tiereZeichnen() {
  brutZeichnen();
  const t = seite().tiere;
  const team = $("tier-team");
  team.replaceChildren(tierKachel(tiere.werte(tiere.finde(t.kaempfer)), "Kampf"));
  const ab = tiere.plaetzeAbLevel();
  for (let i = 0; i < ab.length - 1; i++) {
    const frei_ = i < tiere.plaetze();
    const w = frei_ ? tiere.werte(tiere.finde(t.supporter[i])) : null;
    team.append(tierKachel(w, frei_ ? "Hilfe" : "Lv. " + ab[i + 1]));
  }
  const alle = t.sammlung.map((x) => tiere.werte(x)).filter(Boolean);
  alle.sort((a, b) => b.rang - a.rang || zeitalterVon(b.zeitalter).nummer - zeitalterVon(a.zeitalter).nummer || b.sterne - a.sterne || b.staerke - a.staerke);
  $("sammlung-titel").textContent = "Sammlung (" + alle.length + ")";
  $("tier-mergen").disabled = !alle.some((w) => tiere.mergbar(w.nr));
  const sammlung = $("tier-sammlung");
  const stapel = new Map();
  for (const w of alle) {
    const k = w.id + "|" + w.rang + "|" + w.sterne;
    const s = stapel.get(k);
    if (s) s.n += 1;
    else stapel.set(k, { w, n: 1 });
  }
  sammlung.replaceChildren(...[...stapel.values()].map((s) => tierKachel(s.w, "", s.n)));
  if (!alle.length) sammlung.append(el("p", "hinweis", "Noch kein Tier."));
}


let streifenZeit;
function dungeonStreifen(text, nochmal) {
  const da = dungeons.schluessel() > 0;
  $("beute-text").textContent = text;
  $("beute-nochmal").hidden = !da;
  $("beute-nochmal").textContent = "Nochmal · " + dungeons.schluessel() + " Schlüssel";
  $("beute-nochmal").onclick = nochmal;
  $("beute-streifen").hidden = false;
  clearTimeout(streifenZeit);
  if (!da) streifenZeit = setTimeout(() => ($("beute-streifen").hidden = true), 6000);
}
let waechterSeit = 0;
function waechterAuftritt() {
  const d = kampf.imDungeon(), h = buehnenFenster()?.HWAECHTER;
  if (!d?.waechter || d.faehrt || !h?.bereit(d.nummer)) return (waechterSeit = 0), false;
  waechterSeit ||= performance.now();
  return h.wartet() || (h.bis() < waechterSeit && performance.now() - waechterSeit < 2500);
}
let bossGesehen = null, bossWarteSeit = 0;
function bossAuftritt() {
  const z = kampf.zustand(true), g = z.boss && z.gegner[0], b = buehnenFenster()?.BUEHNE;
  if (!g || g === bossGesehen || !imKampf() || !b?.bossKommt) return (bossWarteSeit = 0), false;
  bossWarteSeit ||= performance.now();
  if (b.bossKommt(g) && performance.now() - bossWarteSeit < (eventKampf ? 14000 : 5000)) return true;
  return (bossGesehen = g), (bossWarteSeit = 0), false;
}
let kammerOffen = null;
const hoehleLaden = (nr) => (kulisseLaden(nr, 0, true), Promise.all([buehnenFenster()?.HOEHLE?.vorladen(nr), buehnenFenster()?.HWAECHTER?.vorladen?.(100 + nr)]));
let hoehleKommt = false;
function dungeonLauf(art, zId, geladen) {
  if (kammerOffen || hoehleKommt) return;
  if (kampf.imDungeon()) return kurzMeldung("Erst den laufenden Dungeon beenden.");
  if (bauplaene.dungeonVoll(tagHeute())) return kurzMeldung(bauplaene.dungeonAlles() ? "Alle Baupläne gefunden. Der Schlüssel bleibt dir." : bauplaene.dungeonLeer() ? NICHTS_DA : "Für heute ist die Beute leer. Morgen gibt es neue, der Schlüssel bleibt dir.");
  if (art !== "kaempfen") return dungeonErgebnis(dungeons[art](zId), () => dungeonLauf(art, zId));
  if (dungeons.schluessel() <= 0) return kurzMeldung("Kein Schlüssel. Um 0:00 Uhr gibt es 3 neue.");
  if (!geladen) {
    hoehleKommt = true;
    const hinweis = setTimeout(kurzMeldung, 400, "Die Höhle wird geladen …");
    Promise.race([hoehleLaden(zeitalterVon(zId).nummer), new Promise((ok) => setTimeout(ok, 6000))]).then(() => {
      clearTimeout(hinweis);
      hoehleKommt = false;
      dungeonLauf(art, zId, true);
    });
    return;
  }
  kosmosUmschalten(false);
  const stufeVorher = dungeons.stufe(zId), werte = { nummer: zeitalterVon(zId).nummer, ...dungeons.kampfWerte(zId) };
  const start = kampf.dungeon({ ...werte, waechter: daten.dungeons.sets[werte.nummer - 1].waechter }, (gewonnen) => {
    const leiste = document.getElementById("dungeon-leiste");
    if (leiste) leiste.style.visibility = "hidden";
    const ergebnis = () => (leiste?.remove(), ($("kurzmeldung").hidden = true), dungeonErgebnis(gewonnen ? dungeons.sieg(zId) : { text: gewonnen === null ? DUNGEON_AUS : "Stufe " + stufeVorher + " war zu stark. Der Schlüssel bleibt dir." }, () => dungeonLauf(art, zId)));
    const b = buehnenFenster(), pause = b?.HOEHLE?.kammer(werte.nummer) ? 2800 : b?.HWAECHTER?.bereit(werte.nummer) ? 2300 : 0;
    if (!gewonnen || !pause) return ergebnis();
    kammerOffen = { nummer: werte.nummer, kammer: 3, offen: true };
    setTimeout(() => ((kammerOffen = null), ergebnis()), pause);
  });
  if (!start) return kurzMeldung("Erst den Boss-Kampf beenden.");
  document.querySelectorAll(".fenster:not([hidden])").forEach((f) => (f.hidden = true));
  seiteSchliessen();
  const leiste = el("button", "knopf klein still", "");
  leiste.id = "dungeon-leiste";
  leiste.dataset.nr = werte.nummer;
  leiste.type = "button";
  leiste.style.cssText = "position:fixed;left:50%;top:206px;transform:translateX(-50%);z-index:30;white-space:nowrap;padding-inline:8px;max-width:none;font-size:min(14px,3.7vw)";
  leiste.onclick = () => kampf.dungeonVerlassen();
  document.body.append(leiste);
  dungeonLeisteZeichnen();
}
function dungeonLeisteZeichnen() {
  const leiste = document.getElementById("dungeon-leiste"), d = kampf.imDungeon();
  if (leiste && !leiste.dataset.satz && imKampf() && waechterAuftritt()) (leiste.dataset.satz = 1), kurzMeldung(daten.dungeons.sets[d.nummer - 1].waechterSatz, 4500);
  if (leiste && d) leiste.textContent = daten.dungeons.sets[d.nummer - 1].name + " · " + (d.waechter ? "Wächter" : "Kammer " + d.kammer + " von 3") + " · Verlassen ✕";
}
function dungeonErgebnis(r, nochmal) {
  if (r) {
    if (r.text) kurzMeldung(r.text);
    else {
      tagZaehlen("dungeon", 1);
      statZaehlen("dungeons", 1);
      ton.spielen("fund");
      const nurGeld = bauplaene.dungeonNurGeld(tagHeute());
      const fund = planFund(bauplaene.dungeon(r.teile, tagHeute()));
      const streifen = () => dungeonStreifen((r.auto ? "Auto Stufe " : "Sieg in Stufe ") + r.stufe + ": " + planText(fund), nochmal);
      if (r.auto) streifen();
      else $("beute-streifen").hidden = true;
      bauplanMoment(nurGeld ? [] : planKarten(fund), !!r.auto, r.auto ? undefined : streifen);
    }
  }
  dungeonsZeichnen();
  anzeigeAktualisieren();
  sichern();
}

const offeneDungeons = () => daten.dungeons.sets.filter((x) => zeitalterVon(x.zeitalter).nummer <= hoechstes() && daten.zeitalter.some((z) => z.id === x.zeitalter));

const NICHTS_DA = "Gerade nichts zu finden. Baue den Tech-Baum oder deine Raketen aus, dann gibt es neue Baupläne.";
const dungeonLohn = (zId) => {
  if (bauplaene.dungeonVoll(tagHeute())) return bauplaene.dungeonAlles() ? "alles gefunden" : bauplaene.dungeonLeer() ? "gerade nichts" : "morgen wieder";
  if (bauplaene.dungeonNurGeld(tagHeute())) return waehrung().name;
  const n = Math.min(dungeons.lohn(dungeons.stufe(zId)), bauplaene.dungeonRest(tagHeute()));
  return n + (n === 1 ? " Bauplan" : " Baupläne");
};
function lookWahlZeichnen() {
  const figur = stand.gemeinsam.figur, evo = bauteile.evo(), box = $("look-wahl"), wahl = lookNr(figur.rahmen, evo, 0);
  box.replaceChildren();
  for (let i = 0; i <= evo; i++) {
    const b = el("button", "lk-feld " + (i ? "lk-farbe" : "lk-mech") + (i === wahl ? " wahl" : ""), i ? "" : "Wie mein Mech");
    b.type = "button";
    b.setAttribute("aria-pressed", i === wahl);
    if (i) b.append(el("i")), b.setAttribute("aria-label", "Rahmen: Evo " + i), b.style.setProperty("--f", daten.look[i - 1]);
    b.onclick = () => {
      figur.rahmen = i;
      lookAnwenden(look());
      sichern();
      lookWahlZeichnen();
    };
    box.append(b);
  }
  for (let i = 1; i <= evo; i++) {
    const b = el("button", "lk-feld lk-farbe lk-metall" + (wahl === 12 + i ? " wahl" : ""), "");
    b.type = "button";
    b.setAttribute("aria-pressed", wahl === 12 + i);
    b.append(el("i", "", METALLE[i - 1]));
    b.setAttribute("aria-label", "Rahmen: " + METALLE[i - 1]);
    b.dataset.name = METALLE[i - 1];
    b.style.setProperty("--f", metallFarbe(i));
    b.style.setProperty("--kachel", `url(${new URL("bilder/look/metall/" + (i + 12) + "/kachel.webp", document.baseURI)})`);
    b.onclick = () => {
      figur.rahmen = 12 + i;
      lookAnwenden(look());
      sichern();
      lookWahlZeichnen();
    };
    box.append(b);
  }
  if (evo < 12) {
    const zu = el("button", "lk-feld lk-zu", "🔒");
    zu.type = "button";
    zu.setAttribute("aria-label", "Gesperrt");
    box.append(zu);
  }
}
let dungeonWahl = "";
function dungeonsZeichnen() {
  const k = dungeons.schluessel(), offen = offeneDungeons(), wahl = offen.find((s) => s.zeitalter === dungeonWahl) || offen.at(-1);
  $("schluessel-text").textContent = k;
  const box = $("dungeon-liste"), stelle = box.scrollTop;
  box.replaceChildren();
  for (const s of offen) {
    const kachel = bildKachel({
      titel: s.name,
      farbe: s.farbe,
      lv: "Stufe " + dungeons.stufe(s.zeitalter),
      klick: () => {
        dungeonWahl = s.zeitalter;
        dungeonsZeichnen();
      },
    });
    kachel.dataset.tor = zeitalterVon(s.zeitalter).nummer;
    kachel.setAttribute("aria-pressed", s === wahl);
    box.append(kachel);
  }
  if (offen.length < daten.dungeons.sets.length) {
    const zu = el("button", "kachel lk-gitter");
    zu.type = "button";
    zu.setAttribute("aria-label", "Gesperrt");
    zu.onclick = () => kurzMeldung("Kommt mit Zeitalter " + (hoechstes() + 1));
    box.append(zu);
  }
  box.scrollTop = stelle;
  $("dungeon-start").disabled = $("dungeon-auto").disabled = !wahl;
  if (!wahl) return;
  if (box.offsetParent) hoehleLaden(zeitalterVon(wahl.zeitalter).nummer);
  const st = dungeons.stufe(wahl.zeitalter), zuGrund = bauplaene.dungeonVoll(tagHeute()) ? (bauplaene.dungeonAlles() ? "Alle Baupläne gefunden" : bauplaene.dungeonLeer() ? NICHTS_DA : "Beute für heute leer, morgen gibt es neue") : k <= 0 && "Neue Schlüssel um 0:00 Uhr";
  $("dungeon-info").textContent = zuGrund || "Nächste Beute: " + dungeonLohn(wahl.zeitalter) + ". Nach " + bauplaene.dungeonGrenze() + " Bauplänen am Tag gibt es erst morgen wieder Beute.";
  $("dungeon-start").disabled = $("dungeon-auto").disabled = !!zuGrund;
  $("dungeon-start").onclick = () => dungeonLauf("kaempfen", wahl.zeitalter);
  $("dungeon-auto").hidden = st < 2;
  $("dungeon-auto").textContent = "Auto: Stufe " + (st - 1);
  $("dungeon-auto").onclick = () => dungeonLauf("autoClear", wahl.zeitalter);
  requestAnimationFrame(() => box.querySelector("[aria-pressed=true]")?.scrollIntoView({ block: "nearest" }));
}


function faehigkeitGeaendert() {
  faehigkeitenZeichnen();
  anzeigeAktualisieren();
  sichern();
}

const raketenPlatz = (n = 0) => {
  const alle = daten.faehigkeiten.plaetzeAngriff, offen = alle.filter((z) => !forschung.voll(z - 1, 0));
  return faehigkeiten.plaetze() > alle.length ? 0 : offen[faehigkeiten.plaetze() + n - 1 - (alle.length - offen.length)] || 0;
};
function faehigkeitenZeichnen() {
  const alle = Array.from({ length: SKILL_ANZAHL }, (_, i) => faehigkeiten.werte(i));
  const combos = faehigkeiten.combos(), top = faehigkeiten.staerkste();
  const naechster = raketenPlatz();
  $("platz-zeile").textContent = naechster ? "Nächster Platz: Baue im Tech-Baum " + naechster + " „Angriff“ voll aus." : "";
  const kachel = (w, marke, gewaehlt) => {
    const k = bildKachel({
      combo: marke && w.gefunden && !w.passiv ? combos.find((c) => c.paar.includes(w.nr)) : null,
      plus: w.passiv,
      beste: w.nr === top,
      rund: !w.passiv && !marke,
      gewaehlt,
      titel: w.name,
      farbe: w.gefunden ? w.seltenheit.farbe : "",
      glanz: w.gefunden && w.seltenheit.glanz,
      bild: grafik.faehigkeitBild(w.passiv ? alle[w.nr - 12] : w),
      lv: w.gefunden ? "Lv. " + w.level : "🔒 Plan",
      marke,
      leer: !w.gefunden,
      stufe: w.gefunden ? w.rang + 1 : 0,
      punkt: w.gefunden && w.angelegt && !w.fertig && !w.wartet && guthaben() >= faehigkeiten.levelKosten(w.nr),
      klick: () => faehigkeitInfo(w.nr),
    });
    k.dataset.rakete = w.nr;
    return k;
  };
  const raketenTyp = (w) => {
    const k = el("button", "rtyp" + (w.gefunden ? "" : " zu"));
    k.type = "button";
    k.dataset.rakete = w.nr;
    k.style.backgroundImage = grafik.faehigkeitBild(w);
    k.setAttribute("aria-label", w.name);
    k.append(el("b", "", w.name === "Panzerbrecher" ? "Panzer" : w.name.replace(/-Rakete$/, "")), el("small", "", !w.gefunden ? "Gesperrt" : w.angelegt ? "✓ Dabei" : "Level " + w.level));
    k.onclick = () => ((rWahl = w.nr), raketenAusbau());
    return k;
  };
  $("verst-kopf").hidden = $("passive-plaetze").hidden = true;
  for (const [id, passiv] of [["raketen", false]]) {
    const an = alle.filter((w) => !w.passiv && w.angelegt).map((w) => (passiv ? (alle[w.nr + 12].angelegt ? alle[w.nr + 12] : null) : w));
    const slots = Array.from({ length: daten.faehigkeiten.plaetzeAngriff.length + 1 }, (_, i) => {
      const w = an[i], zu = i >= faehigkeiten.plaetze(), tech = zu && raketenPlatz(i - faehigkeiten.plaetze()), k = el("button", "rslot" + (zu ? " zu" : ""));
      k.type = "button";
      k.dataset.platz = i;
      if (w) (k.style.backgroundImage = grafik.faehigkeitBild(w)), (k.dataset.rakete = w.nr);
      k.setAttribute("aria-label", w ? w.name : zu ? "Gesperrter Platz" : "Leerer Platz");
      k.append(el("span", "", w ? "Platz " + (i + 1) : zu ? "🔒 Gesperrt" : "＋ leer"));
      k.onclick = () => {
        if (zu) return kurzMeldung("Gesperrt: Baue im Tech-Baum " + tech + " „Angriff“ voll aus.");
        rPlatz = i;
        if (w) rWahl = w.nr;
        raketenAusbau();
      };
      return k;
    });
    $(id + "-plaetze").replaceChildren(...slots);
    $(id + "-liste").replaceChildren(...alle.filter((w) => w.passiv === passiv).map((w) => (passiv ? kachel(w, w.name, w.angelegt) : raketenTyp(w))));
  }
  if (alle.filter((w) => w.gefunden).length > 1 || faehigkeiten.werkstatt().stufe) {
    satzLeiste($("raketen-plaetze"), faehigkeiten, faehigkeitenZeichnen);
    werkstattZeichnen();
  }
  raketenAusbau();
  faehigkeitLeisteZeichnen();
}

let rWahl = -1, rUp = 0, rKarte = null, rPlatz = 0;
function raketenAusbau() {
  let box = $("rausbau");
  if (!box) {
    box = el("div", "");
    box.id = "rausbau";
    const info = el("div", ""), karte = el("div", "");
    info.id = "rslot-info";
    const name = el("b", ""), text = el("span", ""), rein = el("button", "knopf klein", "Einsetzen");
    rein.type = "button";
    rein.id = "rein";
    rein.onclick = () => {
      faehigkeiten.setzen(rPlatz, rWahl);
      faehigkeitGeaendert();
      mechZeichnen.ausruesten(8);
    };
    info.append(name, rein, text, el("small", ""));
    karte.innerHTML = ausbauHtml("r", RAKETEN_UPDATES.map(([name, bild]) => ({ name, bild: `url(bilder/gemini/upgrade-symbole/${bild}.webp) center/contain no-repeat` })));
    box.append(karte);
    $("faehigkeiten-box").prepend(box);
    $("combo-zeile").before(info);
    rKarte = ausbauKarte(karte.firstChild, {
      neu: raketenAusbau,
      waehlen: (k) => (rUp = k),
      kaufen() {
        const w = faehigkeiten.werte(rWahl);
        if (w.wartet) return kurzMeldung("🔒 Bauplan fehlt");
        if (w.fertig || w.lv[rUp] >= 12) return kurzMeldung("Schon auf höchster Stufe");
        if (bauBelegt("rakete")) return kurzMeldung("Erst fertig warten: noch " + restKurz(bauRest("rakete")));
        if (!faehigkeiten.levelKaufen(rWahl, 1, rUp)) return kurzMeldung("Zu wenig Geld. Besiegte Gegner bringen Beute");
        ton.spielen("kauf");
        faehigkeitGeaendert();
        mechZeichnen.ausruesten(8);
      },
    });
    setInterval(() => box.offsetParent && raketenAusbau(), 500);
  }
  const alle = Array.from({ length: 12 }, (_, i) => faehigkeiten.werte(i)), geld = guthaben();
  const w = alle[rWahl] || alle[0];
  rWahl = w.nr;
  const slots = [...$("raketen-plaetze").children], drin = slots.find((k) => +(k.dataset.rakete ?? -1) === rWahl);
  if (drin) rPlatz = +drin.dataset.platz;
  rPlatz = Math.min(rPlatz, faehigkeiten.plaetze() - 1);
  for (const k of slots) k.setAttribute("aria-pressed", +k.dataset.platz === rPlatz);
  for (const k of $("raketen-liste").children) k.setAttribute("aria-pressed", +k.dataset.rakete === rWahl);
  const [name, rein, text, fehlt] = $("rslot-info").children;
  name.textContent = w.name;
  text.textContent = w.text;
  fehlt.hidden = w.gefunden;
  fehlt.textContent = hoechstes() < w.abZeitalter ? "🔒 Gibt es ab Zeitalter " + w.abZeitalter : "🔒 Bauplan fehlt. Fundort: " + bauplaene.quellenText("skill");
  rein.hidden = !w.gefunden || w.angelegt;
  const platzNr = rPlatz + 1;
  rein.textContent = "In Platz " + platzNr;
  kombiZeichnen(w);
  box.hidden = !w.gefunden;
  if (!w.gefunden) return;
  const kurz = (t) => t.replace(/^Schaden /, ""), st = w.lv[rUp], voll = w.fertig || st >= 12, preis = w.preise[rUp];
  rKarte.zeigen({
    art: "rakete", i: [w.nr, rUp], lauf: ausbauLauf("rakete"), geld, wahl: rUp,
    kacheln: w.lv.map((x, k) => ({ text: "Lv " + x, fertig: x >= 12, up: x < 12 && geld >= w.preise[k] })),
    evo: { nr: w.rang + 1, lv: w.lv, ohnePlan: w.wartet }, name: RAKETEN_UPDATES[rUp][0], zeile: evo(w) + "Level " + st + "/12", balken: st, preis: voll ? 0 : preis, zeit: bauzeit(daten.einstellungen.bauzeit, st),
    wert: kurz(w.wirkung), nachher: voll || w.nachher(rUp) === w.wirkung ? "" : kurz(w.nachher(rUp)), info: w.name, sinn: RAKETE,
    zusatz: w.wartet ? "Fundort: " + bauplaene.quellenText("skill") + "." : "",
    grund: w.wartet ? "🔒 Bauplan fehlt" : voll ? "Fertig" : "",
  }, zahl);
}

let kombiStand = "";
function kombiZeichnen(w) {
  const f = faehigkeiten.fusionen().find((x) => x.paar.includes(w.name)), stand = f ? f.nr + "|" + f.aktiv + "|" + f.ohnePlan + "|" + f.ab : "", box = $("combo-zeile");
  if (stand === kombiStand && box.childElementCount) return;
  kombiStand = stand;
  box.replaceChildren();
  if (!f) return;
  box.classList.toggle("an", f.aktiv);
  const kopf = el("div", "kombi-kopf"), bild = el("div", "kombi-bild");
  const rund = (b, n) => {
    const x = el("i", "");
    x.style.backgroundImage = `url(bilder/faehigkeiten/${b}.webp)`;
    x.setAttribute("aria-label", n);
    return x;
  };
  const nr = f.paar.map((n) => daten.faehigkeiten.aktiv.findIndex((a) => a.name === n));
  kopf.append(rund(nr[0], f.paar[0]), el("span", "", "＋"), rund(nr[1], f.paar[1]), el("span", "", "＝"), rund("fusion-" + f.nr, f.name), el("b", "", f.name));
  bild.style.backgroundImage = `url(bilder/faehigkeiten/kombi-${f.nr}.webp)`;
  bild.append(schleifenFilm(`bilder/video/kombi-${f.nr}.mp4`, () => {}));
  bild.append(el("small", "", f.aktiv ? "✓ Kombi aktiv" : f.ohnePlan.length ? "🔒 Fehlt: Bauplan " + f.ohnePlan[0] : "Fehlt: " + f.ab[0] + " anlegen"));
  box.append(kopf, bild, el("p", "", f.text));
}
function raketenWahl(id) {
  $("passive-wahl").hidden = id !== "passive";
  if (id) $(id + "-wahl").scrollIntoView({ block: "nearest" });
}
function faehigkeitInfo(i) {
  infoZeigen(() => {
    const w = faehigkeiten.werte(i), geld = guthaben();
    const tun = (aktion) => () => {
      aktion();
      faehigkeitGeaendert();
    };
    const kosten = w.gefunden ? faehigkeiten.levelKosten(i) : 0;
    const fehlt = i >= 12 && !faehigkeiten.werte(i - 12).gefunden ? "Zuerst brauchst du: " + faehigkeiten.werte(i - 12).name + "." : hoechstes() < w.abZeitalter ? "Gibt es ab Zeitalter " + w.abZeitalter + "." : "";
    return {
      titel: w.name,
      titelFarbe: w.gefunden ? w.seltenheit.farbe : "",
      bild: grafik.faehigkeitBild(w.passiv ? faehigkeiten.werte(i - 12) : w),
      farbe: w.gefunden ? w.seltenheit.farbe : "",
      rund: !w.passiv,
      zeilen: [
        w.text,
        w.fusion ? "Fusion mit " + w.fusion.mit + (w.fusion.aktiv ? " (aktiv)" : "") + ": " + w.fusion.name + ", 2 Stück. " + w.fusion.text : null,
        w.gefunden ? marken([...(w.sorte ? [[w.sorte]] : []), ...(w.rang ? [["Evo " + (w.rang + 1), w.seltenheit.farbe]] : []), [w.seltenheit.name, w.seltenheit.farbe], ["Level " + w.level + "/12"], [w.wirkung], w.abklingen ? ["Bauzeit " + restKurz(w.abklingen)] : null].filter(Boolean)) : null,
        w.gefunden && !w.angelegt ? "Wirkt erst, wenn angelegt." : null,
        w.wartet ? "Nächste Qualitätsstufe (Bauplan nötig)" : null,
        !w.gefunden || w.wartet ? "🔒 Bauplan fehlt. " + (fehlt || "Fundort: " + bauplaene.quellenText("skill") + ".") : null,
      ].filter(Boolean),
      knoepfe: w.gefunden
        ? [
            w.angelegt ? { text: "Andere wählen", zu: true, aktion: () => raketenWahl(w.passiv ? "passive" : "raketen") } : null,
            w.angelegt ? { text: "Ablegen", rot: true, aktion: tun(() => faehigkeiten.ablegen(i)) } : { text: "Anlegen", zu: true, aktion: tun(() => (faehigkeiten.ausruesten(i), mechZeichnen.ausruesten(8))) },
            !w.fertig && !w.wartet ? { text: "Level +1 · " + zahl(kosten), aus: bauBelegt("rakete") ? "Erst fertig warten" : geld < kosten && fehlen(kosten, geld), aktion: tun(() => faehigkeiten.levelKaufen(i)) } : null,
          ].filter(Boolean)
        : [],
    };
  });
}

let wKarte = null;
function werkstattZeichnen() {
  if (!$("werkstatt")) {
    const b = el("div", "");
    b.id = "werkstatt";
    b.innerHTML = ausbauHtml("w", []);
    $("raketen-plaetze").before(b);
    wKarte = ausbauKarte(b.firstChild, {
      neu: werkstattZeichnen,
      kaufen() {
        const w = faehigkeiten.werkstatt();
        if (w.stufe >= w.max) return kurzMeldung(w.stufe >= 12 ? "Schon auf höchster Stufe" : "Die nächste Stufe gibt es ab Zeitalter " + (w.stufe + 1));
        if (bauBelegt("werkstatt")) return kurzMeldung("Erst fertig warten: noch " + restKurz(bauRest("werkstatt")));
        if (!faehigkeiten.werkstattKaufen()) return kurzMeldung("Zu wenig Geld. Besiegte Gegner bringen Beute");
        ton.spielen("fund");
        faehigkeitGeaendert();
      },
    });
    setInterval(() => b.offsetParent && werkstattZeichnen(), 500);
  }
  const w = faehigkeiten.werkstatt(), zu = w.stufe >= w.max;
  wKarte.zeigen({
    art: "werkstatt", i: 0, lauf: ausbauLauf("werkstatt"), geld: guthaben(), kacheln: [],
    name: "Raketen-Werkstatt", zeile: "Stufe " + w.stufe + "/12", balken: w.stufe, preis: zu ? 0 : w.kosten, zeit: bauzeit(daten.einstellungen.bauzeit, w.stufe),
    wert: "+" + w.plus + " %", nachher: "", info: "So viel mehr Schaden machen deine Raketen", zusatz: "",
    grund: w.stufe >= 12 ? "Fertig" : zu ? "ab Zeitalter " + (w.stufe + 1) : "",
  }, zahl);
}

function faehigkeitLeisteZeichnen() {
  const leiste = $("faehigkeit-leiste");
  const aktiv = frei("faehigkeiten") ? faehigkeiten.feuernd() : [];
  const k = aktiv.join(",");
  if (leiste.dataset.k === k) return;
  leiste.dataset.k = k;
  leiste.replaceChildren();
  for (const id of aktiv) {
    const w = faehigkeiten.werte(id);
    const b = el("span", "faehigkeit-punkt");
    b.style.backgroundImage = grafik.faehigkeitBild(w);
    b.style.backgroundColor = w.seltenheit.farbe;
    leiste.append(b);
  }
}


function reittierAnzeigen() {
  spielerBildSetzen();
}

function reittiereZeichnen() {
  const a = reittiere.aktiv();
  $("reittier-tempo").textContent = a ? "Tempo +" + prozent(a.tempo) : "";
  const liste = reittiere.liste();
  $("reittier-mergen").disabled = !liste.some((w) => reittiere.mergbar(w.nr));
  const box = $("reittier-liste");
  box.replaceChildren();
  if (!liste.length) box.append(el("p", "hinweis", "Noch kein Reittier. Aus Eiern schlüpft manchmal eins."));
  for (const w of liste)
    box.append(
      bildKachel({
        titel: w.name,
        farbe: w.seltenheit.farbe,
        glanz: w.seltenheit.glanz,
        bild: grafik.reittierBild(w.id),
        sterne: w.sterne,
        lv: a && a.nr === w.nr ? "an" : "",
        punkt: reittiere.mergbar(w.nr),
        klick: () => reittierInfo(w.nr),
      })
    );
}

function reittierInfo(nr) {
  infoZeigen(() => {
    const a = reittiere.aktiv();
    const w = reittiere.liste().find((x) => x.nr === nr);
    if (!w) return null;
    const tun = (aktion) => () => {
      aktion();
      reittierAnzeigen();
      reittiereZeichnen();
      sichern();
    };
    return {
      titel: w.name + " " + "★".repeat(w.sterne),
      titelFarbe: w.seltenheit.farbe,
      bild: grafik.reittierBild(w.id),
      farbe: w.seltenheit.farbe,
      zeilen: [
        marken([[w.seltenheit.name, w.seltenheit.farbe], ["Zeitalter " + zeitalterVon(w.zeitalter).nummer], ["Tempo +" + prozent(w.tempo)]]),
        w.bonusArt && REITTIER_BONUS[w.bonusArt] ? marken([[REITTIER_BONUS[w.bonusArt](w.bonusWert)]]) : "",
        "Mit Reittier greifst du schneller an. Der zweite Bonus wirkt, solange es gesattelt ist.",
      ],
      knoepfe: [
        { text: a && a.nr === w.nr ? "Gesattelt" : "Satteln", aus: !!a && a.nr === w.nr, aktion: tun(() => reittiere.satteln(w.nr)) },
        { text: "Mergen (3 gleiche → nächste Stufe)", aus: !reittiere.mergbar(w.nr), aktion: tun(() => reittiere.mergen(w.nr)) },
      ],
    };
  });
}







let bauteile, kampfAnzeigen, mechZeichnen, techZeichnen, haushaltZeichnen, tradingZeichnen, miningZeichnen, zeitreiseZeichnen;

const BAUM_B = 1536, BAUM_H = 2752;
function baumKnopf(klasse, x, y, r) {
  const b = el("button", klasse);
  b.type = "button";
  b.style.left = ((x - r) / BAUM_B) * 100 + "%";
  b.style.top = ((y - r) / BAUM_H) * 100 + "%";
  b.style.width = ((2 * r) / BAUM_B) * 100 + "%";
  return b;
}



function aufgaben() {
  const liste = [];
  const s = seite();
  const nr = zeitalter().nummer;
  const maxStufe = daten.einstellungen.kampf.wellen.maxStufe || 100;
  const fehlt = aufstiegFehlt();
  if (gegnerDaten().boss.endboss && s.endbossBesiegt) liste.push({ kopf: "Zeitalter-Boss", text: "Endboss besiegt. Du kannst ihn weiter herausfordern.", fertig: true });
  else if (fehlt === null) liste.push({ kopf: "Zeitalter-Boss", text: "Das nächste Zeitalter kommt später." });
  else if (s.kampf.stufe < maxStufe) liste.push({ kopf: "Zeitalter-Boss", text: "Level " + s.kampf.stufe + " von 100. Schaffe Level 99, dann wartet der Boss von Zeitalter " + nr + "." });
  else liste.push({ kopf: "Zeitalter-Boss", text: fehlt.length ? "Boss wartet. Dafür fehlt noch: " + fehlt.join(", ") + "." : "Boss bereit: Tippe im Kampf auf „Boss herausfordern“." });
  if (frei("dungeons")) {
    const d = offeneDungeons().find((x) => x.zeitalter === zeitalter().id);
    if (d) {
      const st = dungeons.stufe(d.zeitalter);
      liste.push(st > 1 ? { kopf: "Dungeon", text: d.name + " geschafft (jetzt Stufe " + st + "). Weiter " + (bauplaene.quelle("dungeon") ? "Baupläne" : "Geld") + " holen.", fertig: true } : { kopf: "Dungeon", text: "Den Dungeon-Wächter von " + d.name + " noch besiegen (Dungeons, 1 Schlüssel)." });
    }
  }
  const lv = bauteile.summe();
  liste.push(
    bauteile.fertig()
      ? { kopf: mechName(), text: "Evo 12, alle Bauteile auf Level 12.", fertig: true }
      : { kopf: mechName(), text: "Evo " + bauteile.evo() + ", " + lv + " von 144 Bauteil-Leveln." + (bauteile.evo() < 12 ? " Sind alle 12 Bauteile auf Level 12, kommt Evo " + (bauteile.evo() + 1) + "." : "") + (bauplaene.mech() < 144 ? " Nächster Bauplan: " + bauplaene.fundort(bauplaene.mech()) + "." : "") }
  );
  const naechstes = daten.zeitalter.find((z) => z.nummer === nr + 1);
  liste.push({ kopf: "Weg durch die Zeitalter", text: "Zeitalter " + nr + " von 12: " + zeitalter().name + "." + (naechstes ? " Als Nächstes: " + naechstes.name + " (Währung " + naechstes.waehrung.name + ", Höchststufe " + 10 * naechstes.nummer + ")." : " Das ist das letzte Zeitalter.") });
  return liste;
}

function aufgabenZeigen() {
  infoZeigen(() => {
    const box = el("div", "ziel-liste");
    for (const a of aufgaben()) {
      const z = el("div", "ziel" + (a.fertig ? " fertig" : ""));
      z.append(el("b", null, (a.fertig ? "✓ " : "") + a.kopf), document.createTextNode(a.text));
      box.append(z);
    }
    return { titel: "Aufgaben-Liste", bild: grafik.symbolBild("stern"), zeilen: [tagZeilen(), el("div", "hinweis", "Deine nächsten Ziele. Nichts davon ist Pflicht."), box], knoepfe: [{ text: "Weiter", zu: true, aktion: () => {} }] };
  });
}

let zieleTakt = 0;
function zieleKnopfZeichnen() {
  if (++zieleTakt % 8 !== 1) return;
  $("ziele-knopf").classList.toggle("neu", taeglich.truheBereit() || taeglich.blitzBereit(wahreZeit()));
}


function weltBeute(gegner) {
  if (gegner.dungeon) return;
  const b = daten.einstellungen.beute;
  const typ = gegner.boss || gegner.zwischen ? "boss" : gegner.typ;
  const stufenBonus = 1 + ((b.stufenBonus && b.stufenBonus.jeStufe) || 0) * (seite().kampf.stufe - 1);
  const mal = (gegner.einheiten || 1) * eventMal();
  const wurf = (art, plus) => Math.random() < mal * (b[art].chance[typ] || 0) * (1 + plus) * stufenBonus;
  const menge = (art) => (b[art].menge && b[art].menge[typ]) || 1;
  if (frei("dungeons") && wurf("schluessel", tech.wert("tickets") + reittierBonus("schluessel"))) {
    dungeons.schluesselGeben(menge("schluessel"));
    beuteZeigen(gegner, grafik.symbolBild("schluessel"), {}, "schluessel");
  }
  if (frei("reittiere") && b.reittier && wurf("reittier", perma.wert("reittierChance"))) {
    const neu = reittiere.geben(zeitalter().id);
    beuteZeigen(gegner, grafik.reittierBild(neu.id));
    reittierAnzeigen();
    if (!$("reittiere-fenster").hidden) reittiereZeichnen();
  }
}

const endbossNochmal = (gegner) => !!gegner.endboss && speicher.endbossSchon(seite(), zeitreisen());

function kampfEreignis(name, gegner) {
  if (name === "krit") {
    const st = stand.gemeinsam.statistik;
    st.krit = Math.max(st.krit, gegner);
    return;
  }
  if (name === "sieg" || name === "bossSieg") btcBuchen((name === "sieg" || endbossNochmal(gegner) ? 1 : 100) * btcJeGegner());
  if (name === "sieg") {
    if (imKampf()) ton.spielen("muenze");
    if (gegner.boss) $("kurzmeldung").hidden = true;
    tagZaehlen("gegner", 1);
    statZaehlen("gegner", 1);
    tagZaehlen("elite", eliteWert(gegner.typ, kampf.zustand(true).bossWartet));
    const fund = planFund(bauplaene.sieg(seitSieg, bauplanMal() * eventMal()));
    seitSieg = 0;
    gegner.funde = fund.neu.length + fund.skills.length + fund.teile.length;
    if (fund.neu.length || fund.skills.length || fund.teile.length) {
      ton.spielen("fund");
      ton.vibrieren(20);
    }
    for (const i of fund.skills) beuteZeigen(gegner, grafik.faehigkeitBild(faehigkeiten.werte(i)) + ", " + grafik.bauplanBild("q" + faehigkeiten.werte(i).rang), { backgroundSize: "56%, contain" }, "plan");
    teilZeigen(gegner, fund);
    fund.neu.forEach(() => beuteZeigen(gegner, grafik.bauplanBild("tech"), {}, "plan"));
    weltBeute(gegner);
    if (gegner.boss && frei("tiere") && Math.random() < tech.wert("bossEi")) {
      const extra = tiere.eiGeben(2.5, 0);
    }
    const ei = tiere.eiWurf(gegner.typ);
    if (ei) {
      eiZeigen(gegner, ei.seltenheit.farbe);
      if (!$("tiere-fenster").hidden) tiereZeichnen();
    }
    return;
  }
  if (name === "kosmosWelle") {
    if (gegner.welle % 10 === 0 && !document.querySelector(".fenster:not([hidden])")) kurzMeldung("Endlos-Turm: Stockwerk " + gegner.welle + " geschafft! Geld jetzt ×" + Math.min(2, gegner.mult + (daten.einstellungen.kosmos?.multJeWelle || 0.02)).toFixed(2).replace(".", ","));
    return;
  }
  if (name === "kosmosNiederlage") {
    if (document.querySelector(".fenster:not([hidden])")) return;
    const rat = gegner.mal >= 3 ? " Du hängst fest: rüste Mech oder Upgrades auf." : " Rüste Mech oder Upgrades auf.";
    kurzMeldung("Zu schwach für Stockwerk " + gegner.welle + "." + (gegner.zurueck < gegner.welle ? " Zurück zu Stockwerk " + gegner.zurueck + "." : "") + rat);
    return;
  }
  if (name === "niederlage") {
    const text = mechName() + " zerstört, zurück auf Level " + gegner.zurueck + ".";
    const melden = () => (document.querySelector(".fenster:not([hidden])") ? setTimeout(melden, 500) : kurzMeldung(text));
    melden();
    return;
  }
  if (name === "bossNiederlage") {
    vaterStill = false;
    const hilfeZa = zeitalter().nummer;
    hilfeNiederlage(hilfeZa);
    const liste = ziele(teileFrei(), techFrei());
    const gemerkt = { ...gegner, best: seite().kampf.bossBest }, sek = daten.einstellungen.kampf.boss.sekunden, teil = bossUrsache(gegner, sek).was === "leben" ? 2 : 0;
    const rat = { text: BAUTEILE[teil][0] + " ausbauen (mehr " + (teil ? "Leben" : "Schaden") + ")", gruppe: "held", fenster: "mech-fenster", teil };
    const passt = () => kampf.zustand(true).bossWartet && !kampf.imDungeon();
    const hinweis = fehlHinweis(bossFehlt(), bossUrsache(gegner, sek).was);
    const zeichen = (z) => (z.fenster === "tech-fenster" ? "tech" : z.reiter === 6 ? "schild" : z.reiter === 5 ? "drohnen" : z.teil === 0 ? "waffe" : "mech");
    const knoepfe = (l) => l.map((z) => ({ text: z.text, zeichen: z.zeichen || zeichen(z), aktion: () => zumAusbau(z.gruppe, z.fenster, z.teil, z.reiter) }));
    const wege = [...(hinweis ? hinweis.wege : []), rat, ...liste.filter((z) => z.fenster !== rat.fenster)];
    const kurzText = (gegner.zeitUm ? "Die 30 Sekunden sind um." : gegner.name + " war zu stark.") + " Zurück auf Level 99. Rüste auf und tippe dann auf „Boss herausfordern“.";
    const kurz = hinweis ? kurzText + " " + hinweis.kurz : kurzText;
    const zeigen = () => {
      if (document.querySelector(".fenster:not([hidden])")) return kurzMeldung(kurz);
      const hilfe = bossHilfe(hilfeZa, tagHeute(), hilfeDa());
      bossNiederlageZeigen(gemerkt, { mech: mechName(), evo: aussehenEvo(), wege: knoepfe(hilfe?.wege.length ? hilfe.wege : wege), rat: bossRat(gegner, sek), hinweis: (hilfe || hinweis)?.text });
    };
    if (neuAn("boss")) setTimeout(() => passt() && zeigen(), gegner.zeitUm ? 0 : 1500);
    else kurzMeldung(kurz);
  } else if (name === "bossSieg") {
    hilfeSieg(zeitalter().nummer);
    statZaehlen("bosse", 1);
    const st = stand.gemeinsam.statistik;
    medailleMerken(zeitalter().nummer, gegner.dauer, daten.einstellungen.kampf.boss.sekunden);
    if (gegner.dauer > 0) st.bossZeit = Math.min(st.bossZeit || Infinity, gegner.dauer);
    ton.spielen("sieg");
    ton.vibrieren(80);
    if (zeitalter().nummer === hoechstes() && !endbossNochmal(gegner)) {
      const teil = bauplaene.teilBoss();
      gegner.funde = (gegner.funde || 0) + teil.teile.length;
      teilZeigen(gegner, teil);
    }
    const fenster = aufsteigen(gegner);
    if (fenster) {
      const s = seite(), reise = zeitreisen();
      const passt = () => seite() === s && zeitreisen() === reise;
      if (!gegner.endboss && heimfahrtStarten(zeitalter().nummer, () => passt() && fenster(true))) return;
      siegFenster = setTimeout(() => {
        siegFenster = 0;
        if (passt()) fenster();
      }, 3400);
    }
  }
}


function goldLohn(beute, ort) {
  const k = kisten.finden(), arena = $("arena"), b = $("buehne").getBoundingClientRect(), a = arena.getBoundingClientRect();
  if (k) kisteFallen(arena, { ...ort, boden: b.top - a.top + (buehnenFenster()?.MECHBODEN?.() ?? 0.8 * b.height), farbe: daten.waffen.seltenheiten[k.q].farbe, bild: kisteBild(k.q), ziel: $("kampf-kiste") });
  if (!k) gutschreiben(GOLD.lohn * beute * eventMal() * beuteBonus() * tempoFaktor());
  kurzMeldung(k ? "Kiste gefunden: " + daten.waffen.seltenheiten[k.q].name : "Alle Kisten-Plätze sind voll, dafür gibt es Geld");
  ton.spielen("jackpot");
  sichern();
  anzeigeAktualisieren();
}
let kistenZeichnen = null;
let kisteGehtAuf = false;
function kisteAuf({ q, w }) {
  const m = buehnenFenster()?.MECHORT?.(), arena = $("arena"), b = $("buehne").getBoundingClientRect(), a = arena.getBoundingClientRect();
  if (!m || !b.height) return Promise.resolve();
  $("kisten-fenster").hidden = true;
  kisteGehtAuf = true;
  const dx = b.left - a.left, dy = b.top - a.top;
  return kisteOeffnen(arena, { x: Math.max(36, dx + m.l - 26), boden: dy + buehnenFenster().MECHBODEN(), ziel: { x: dx + m.x, y: dy + m.y }, farbe: WIRKUNGEN[w].farbe, zu: kisteBild(q), offen: kisteOffenBild(q) }).finally(() => (kisteGehtAuf = false));
}
function kistenAnzeigen() {
  const x = kisten.wirkt(), zeichen = $("kisten-wirkung");
  schreib("kampf-kiste-zahl", String(kisten.liste().length));
  $("kampf-kiste").classList.toggle("fertig", !x && kisten.fertige() > 0);
  zeichen.hidden = !x || !!eventKampf;
  if (x) {
    schreib("kisten-wirkung-name", WIRKUNGEN[x.w].name + " " + wirkungText(x));
    schreib("kisten-wirkung-zeit", restKurz(x.rest));
    zeichen.style.setProperty("--w", WIRKUNGEN[x.w].farbe);
    zeichen.style.setProperty("--f", (100 * x.rest) / WIRKT_SEK + "%");
  }
  if (!$("kisten-fenster").hidden) kistenZeichnen();
}

const bauplanMal = (offline) => (1 + tech.wert("beuteGlueck")) * (1 + teile.bonus("bauplaene")) * (1 + sammelDrohne.bauplaene()) * (1 + (offline ? 0 : kisteWert("bauplaene")));
const teilZeigen = (gegner, fund) => fund.teile.forEach((id) => beuteZeigen(gegner, G(teilBildDatei(id)) + ", " + grafik.bauplanBild("tech"), { backgroundSize: "56%, contain" }, "plan"));
function planFund(r) {
  if (r.neu.length && !$("tech-fenster").hidden) techZeichnen();
  if (r.skills.length && !$("mech-fenster").hidden) faehigkeitenZeichnen();
  return r;
}
const geldGrund = (r) => {
  const l = [r.doppelt && "Doppelt gefunden", r.voll && "Tagesgrenze von " + bauplaene.dungeonGrenze() + " Bauplänen erreicht"].filter(Boolean);
  return l.length ? l.join(" und ") + ", dafür " : "";
};
const kurzeListe = (l) => (l.length > 4 ? [...l.slice(0, 3), l.length - 3 + " weitere Baupläne"] : l);
const planText = (r) => kurzeListe(r.neu.map(([z, k]) => "Bauplan „" + anzeige(k, hoechstes(), z).name + "“ (Tech, Zeitalter " + (z + 1) + ")").concat(r.skills.map((i) => "Bauplan " + faehigkeiten.werte(i).name + " (" + faehigkeiten.werte(i).seltenheit.name + ")"), r.teile.map((id) => "Bauplan " + teile.alle().find((t) => t.id === id).name))).concat(r.geld ? geldGrund(r) + "+" + zahl(r.geld) + " " + waehrung().name : []).join(", ");
const evoText = (w) => [w.rang && w.level === 1 && `Evo ${w.rang + 1} erreicht`, w.seltenheit.name].filter(Boolean).join(" · ");
const evo = (w) => (w.rang ? "Evo " + (w.rang + 1) + " · " : "");
function planKarten(r) {
  const knopf = (id) => () => $("leiste").querySelector(`[data-id="${id}"]`);
  const karte = (q) => ({ plan: grafik.bauplanBild("q" + q), farbe: daten.waffen.seltenheiten[q].farbe, zeile: daten.waffen.seltenheiten[q].name });
  const l = r.neu.map(([z, k]) => {
    const n = anzeige(k, hoechstes(), z);
    return { plan: grafik.bauplanBild("tech"), bild: 'url("bilder/ui/tech-14.webp")', feld: n.bild, groesse: "1400% 100%", stelle: (n.bild / 13) * 100 + "% 0", farbe: "#3fe8ff", name: n.name, zeile: "Tech, Zeitalter " + (z + 1), ziel: knopf("fortschritt") };
  });
  for (const i of r.skills) l.push({ ...karte(faehigkeiten.werte(i).rang), zeile: evoText(faehigkeiten.werte(i)), lang: /erreicht/.test(evoText(faehigkeiten.werte(i))), bild: grafik.faehigkeitBild(faehigkeiten.werte(i)), name: faehigkeiten.werte(i).name, ziel: knopf("held") });
  for (const id of r.teile) {
    const t = teile.alle().find((x) => x.id === id), q = teile.besteQ(id) + (teile.level(id) === 12 ? 1 : 0);
    l.push({ ...karte(q), bild: G(teilBildDatei(id)), name: t.name, ziel: knopf(t.gruppe === "zeit" ? "zeitreise" : "geld") });
  }
  if (r.doppelt) l.splice(4, 0, { plan: grafik.bauplanBild("q0"), farbe: "#ffd24a", name: "Doppelt", zeile: "Hast du schon", geld: { bild: grafik.waehrungBild(zeitalter()), text: "+" + zahl(r.geld) + " " + waehrung().name }, ziel: () => $("chip-geld") });
  return l;
}
function mechPlaeneHolen() {
  const nr = hoechstes(), z = seite().endbossBesiegt || perma.durchlaeufe() ? 13 : nr;
  const weit = zeitalter().nummer === z ? kampf.weit() : 1;
  planFund(bauplaene.skillSchritt(z, weit));
  faehigkeiten.schrittPlaetze();
  const muni = bauplaene.munition(), drohnen = bauplaene.drohnen();
  if (!bauplaene.mechSchritt(z, weit).length) return;
  beuteZeigen({ x: 0.5 }, grafik.bauplanBild("mech"), {}, "plan");
  if (bauplaene.munition() > muni) beuteZeigen({ x: 0.3 }, grafik.bauplanBild("rakete"), {}, "plan");
  if (bauplaene.drohnen() > drohnen) beuteZeigen({ x: 0.7 }, `${drohnenBild(bauplaene.drohnen())}, ${grafik.bauplanBild("tech")}`, { backgroundSize: "180% auto, contain", backgroundPosition: "0 50%, center" }, "plan");
  if (!$("mech-fenster").hidden) mechZeichnen();
}

function eiZeigen(gegner, farbe) {
  beuteZeigen(gegner, grafik.eiBild(farbe));
}


function beuteZeigen(gegner, bild, stil = {}, klasse = "") {
  if (document.hidden) return;
  const arena = $("arena");
  const plan = klasse === "plan";
  if (plan && (gegner.boss || siegLaeuft() || kartenOffen())) {
    const zeigen = () => (storyPruefen(), siegLaeuft() || kartenOffen() ? setTimeout(zeigen, 500) : beuteZeigen({ x: gegner.x }, bild, stil, klasse));
    return void setTimeout(zeigen, gegner.boss ? 3400 : 500);
  }
  if ((!plan || window.VERDECKT) && arena.querySelectorAll(":scope > .ei-beute").length >= 8) return;
  const ei = el("div", ("ei-beute " + klasse).trim());
  ei.style.backgroundImage = bild;
  Object.assign(ei.style, stil);
  const glanz = el("b", "glanz");
  glanz.style.maskImage = glanz.style.webkitMaskImage = bild;
  Object.assign(glanz.style, { maskSize: stil.backgroundSize || "contain", webkitMaskSize: stil.backgroundSize || "contain", maskPosition: stil.backgroundPosition || "center", webkitMaskPosition: stil.backgroundPosition || "center" });
  ei.append(glanz, el("u", "stern"));
  ei.style.left = 27 + Math.min(1.1, Math.max(0, gegner.x)) * 62 + "%";
  arena.append(ei);
  setTimeout(() => ei.classList.add("liegt"), 1200);
  setTimeout(() => {
    ei.classList.add("holen");
  }, plan ? 7200 : 1200);
}

const drohnenBild = (nr) => `url("bilder/sammler/${nr}.webp")`;
const sammler = el("div", "sammler");
sammler.dataset.haltung = 0;
function sammlerBildSetzen() {
  if (sammler.dataset.nr === String(sammelDrohne.nr())) return;
  sammler.dataset.nr = sammelDrohne.nr();
}
$("arena").append(sammler);
drohneMalen(sammler);
const flug = sammelFlug({ arena: $("arena"), sammler, tempo: () => (stand ? spielTempo() : 1), fenster: () => { const w = buehnenFenster(); if (w && !w.GELDFANG) w.GELDFANG = (stueck) => flug.gefangen(stueck); return w; } });

function aufsteigen(boss) {
  if (boss.endboss) {
    const nochmal = endbossNochmal(boss);
    seite().endbossBesiegt = true;
    seite().endbossRunde = zeitreisen();
    fortschritt(true);
    sichern();
    leisteZeichnen();
    if (nochmal) return kurzMeldung(boss.name + " ist wieder besiegt.");
    return () => geschafftZeigen({ boss: boss.name });
  }
  const neu = daten.zeitalter.find((z) => z.id === boss.naechstesZeitalter);
  if (!neu) return;
  const s = seite();
  const alt = waehrung();
  const beute = [
    { zeichen: "geld", wert: boss.beute, text: zahl, name: alt.name },
    { zeichen: "plan", wert: boss.funde, text: (x) => String(Math.round(x)), name: boss.funde === 1 ? "Bauplan" : "Baupläne" },
    { zeichen: "btc", wert: 101 * btcJeGegner(), text: btc, name: "Bitcoin" },
    { zeichen: "tech", wert: boss.xp, text: zahl, name: "Erfahrung" },
  ].filter((b) => b.wert > 0).slice(0, 3);
  const menge = guthaben();
  const getauscht = umtauschen(s, alt.id, neu.waehrung.id, neu.nummer <= hoechstes() ? 1 : neu.umtauschVonVorher || 1);
  const vorher = freiListe(), schildVorher = schild.hatPlan();
  s.zeitalter = neu.id;
  s.kampf = (s.zaKampf && s.zaKampf[neu.nummer]) || { index: 0, rate: 0, stufe: 1, welle: 1 };
  if (s.zaKampf) delete s.zaKampf[neu.nummer];
  const dazu = freiListe().filter((n) => !vorher.includes(n));
  const f = daten.einstellungen.freischalten;
  kampf.neuStarten();
  allesZeichnen();
  sichern();
  return (gereist) => aufstiegZeigen({
    gereist, za: neu.nummer, vorher: neu.nummer - 1, heil: heilStufe(zeitreisen(), false), name: neu.name, boss: boss.name, story: neu.story,
    neues: [...(schild.hatPlan() && !schildVorher ? ["Bauplan Schutzschild. Baue ihn in der Kommandozentrale am Platz „Schild“."] : []), ...dazu.map((n) => f[n].name + ". " + freiText(n))],
    geld: { von: zahl(menge), vonName: alt.name, nach: zahl(getauscht), nachName: neu.waehrung.name },
    beute,
  });
}

function stufeBuchen(u) {
  const preis = kosten(u);
  if (!kaufbar(u)) return false;
  seite().waehrungen[waehrung().id] = guthaben() - preis;
  bauLauf()[u.id] = bauzeit(daten.einstellungen.bauzeit, stufe(u));
  tagZaehlen("upgrades", 1);
  return true;
}
const AUSBAU_NAME = { tech: "Tech-Baum", drohne: "Sammel-Drohne", ziel: "Ziel-Drohne", schild: "Schutzschild", teil: "Bauteil", muni: "Munition", rakete: "Rakete", werkstatt: "Raketen-Werkstatt", bunker: "Bunker", wehr: "Verteidigung", firma: "Firma", farm: "Mining", teile: "Zubehör", rig: "Rig-Shop", perma: "Perma-Baum", kiste: "Kisten-Glück" };
const evoStand = () => [
  ["Bauteile", bauteile.evo()],
  ...Array.from({ length: bauteile.muniOffen() }, (_, i) => [bauteile.munition(i).name, bauteile.muniStand(i).evo]),
  ["Sammel-Drohne", sammelDrohne.evo()], ["Ziel-Drohne", zielDrohne.evo()], ["Kisten-Glück", evoLevel(kisten.glueck()).evo],
  ...faehigkeiten.aktive().map((i) => faehigkeiten.werte(i)).map((w) => [w.name, w.rang + 1]),
];
const evoMelden = (zeilen) => (document.querySelector(".fenster:not([hidden])") ? setTimeout(() => evoMelden(zeilen), 500) : infoZeigen(() => ({ titel: "Neue Evo erreicht", zeilen, knoepfe: [{ text: "Weiter", zu: true, aktion: () => {} }] })));
function bauTakt(sekunden) {
  const da = [], evoDa = [];
  for (const [k, a] of Object.entries(laeufe())) {
    if ((a.rest -= sekunden) > 0) continue;
    delete laeufe()[k];
    const vorher = new Map(evoStand()), muni = bauteile.muniOffen(), evo = bauteile.evo(), wert = a.art === "teil" ? bauteile.wert(a.i) : 0;
    ausbauBuchen(stand.gemeinsam, a, seite());
    const neu = bauteile.evo() > evo;
    for (const [name, e] of evoStand()) if (vorher.has(name) && e > vorher.get(name)) evoDa.push(name + ": Evo " + e);
    if (bauteile.muniOffen() > muni) evoDa.push("Neue Munition: " + bauteile.munition().name);
    if (!neu) da.push(AUSBAU_NAME[a.art]);
    if (a.art === "teil") mechZeichnen.teilFertig(a.i, neu ? 0 : bauteile.wert(a.i) - wert);
    if (a.art === "rakete" || a.art === "werkstatt") faehigkeitenZeichnen();
  }
  if (da.length || evoDa.length) {
    if (evoDa.length) evoMelden(evoDa);
    else kurzMeldung(da.length > 1 ? "Ausbau fertig: " + da.length + " Stück" : "Ausbau fertig: " + da[0]);
    anzeigeAktualisieren();
    if (!$("info").hidden) infoZeichnen();
    sichern();
  }
  const fertig = bauSchritt(bauLauf(), sekunden);
  for (const id of fertig) {
    const u = daten.upgrades.find((x) => x.id === id);
    if (!u || stufe(u) >= capOf(u)) continue;
    seite().upgrades[id] = stufe(u) + 1;
    sprungZeigen(u);
    if ($("mech-fenster").hidden && !istSprung(stufe(u))) kurzMeldung("Ausbau fertig: " + upgradeName(u));
  }
  const offen = !$("mech-fenster").hidden;
  if (fertig.length) {
    if (offen) upgradesZeichnen(), fertig.forEach((id) => blitzen(document.querySelector(`#upgrades [data-upgrade="${id}"]`)));
    else anzeigeAktualisieren();
    if (!$("info").hidden) infoZeichnen();
    sichern();
    return;
  }
  if (offen && bauBelegt("upgrade")) upgradeKarteZeichnen();
}
const KAUF_GEWICHT = { schaden: 0.5, leben: 0.6 }, RAKETE_GEWICHT = 2;
const kaufListe = () => [
  ...upgradesHier().filter((u) => stufe(u) < capOf(u) && !bauBelegt("upgrade")).map((u) => ({ art: 0, u, gewicht: KAUF_GEWICHT[u.wirkung] || 1, preis: () => (stufe(u) < capOf(u) && !bauBelegt("upgrade") ? kosten(u) : Infinity), buchen: () => stufeBuchen(u) })),
  ...(frei("faehigkeiten") ? Array.from({ length: SKILL_ANZAHL }, (_, i) => i) : [])
    .filter((i) => skillSteigbar(i) && (faehigkeiten.werte(i).angelegt || !Object.keys(bauLauf()).length))
    .map((i) => ({ art: 1, gewicht: RAKETE_GEWICHT, spaet: !faehigkeiten.werte(i).angelegt, preis: () => (skillSteigbar(i) && !bauBelegt("rakete") ? faehigkeiten.levelKosten(i) : Infinity), buchen: () => faehigkeiten.levelKaufen(i) > 0 })),
].map((x) => ({ ...x, jetzt: x.preis() }));
const skillSteigbar = (i) => {
  const w = faehigkeiten.werte(i);
  return w.gefunden && !w.fertig && !w.wartet;
};
const raketeBillig = () => {
  const an = Array.from({ length: SKILL_ANZAHL }, (_, i) => i).filter((i) => faehigkeiten.werte(i).angelegt && skillSteigbar(i));
  const lohnt = (i) => faehigkeiten.zuwachs(i) / faehigkeiten.levelKosten(i);
  return an.sort((a, b) => lohnt(b) - lohnt(a) || faehigkeiten.levelKosten(a) - faehigkeiten.levelKosten(b))[0];
};
const naechsterKauf = (liste) => liste.length && liste.reduce((a, b) => {
  const spaet = (x) => (x.jetzt === Infinity ? 2 : x.spaet ? 1 : 0);
  return (spaet(b) - spaet(a) || b.jetzt * b.gewicht - a.jetzt * a.gewicht) < 0 ? b : a;
});
function kaufen(u) {
  if (!stufeBuchen(u)) return false;
  uWahl = u.id;
  ton.spielen("kauf");
  upgradesZeichnen();
  blitzen(document.querySelector(`#upgrades [data-upgrade="${u.id}"]`));
  mechZeichnen.ausruesten(7);
  sichern();
  return true;
}

const HALTEN = { warten: 350, start: 300, schneller: 0.85, min: 50 }, AUTO_TAKT = 500, SPRUNG = 12;
const haltePause = (n, h = HALTEN) => Math.max(h.min, h.start * Math.pow(h.schneller, n));
const istSprung = (stufe, alle = SPRUNG) => stufe > 0 && stufe % alle === 0;

function sprungZeigen(u) {
  if (!istSprung(stufe(u))) return;
  ton.spielen("level");
  const zentrale = !$("mech-fenster").hidden;
  const e = effekt(zentrale ? $("mech-fenster") : $("spieler-box"), "effekte-treffer/stufe-auf", { groesse: zentrale ? "240px" : "150px", dauer: 900 });
  if (e && zentrale) e.style.bottom = "48%";
  kurzMeldung(upgradeName(u) + ": Stufe " + stufe(u) + " erreicht!");
}

function haltenEinrichten(liste) {
  let lauf = null, gekauft = 0;
  const stopp = () => (clearTimeout(lauf), (lauf = null));
  liste.addEventListener("pointerdown", (e) => {
    const id = e.target.closest?.("[data-upgrade]")?.dataset.upgrade, u = id && daten.upgrades.find((x) => x.id === id);
    stopp(), (gekauft = 0);
    if (!u || (e.pointerType === "mouse" && e.button !== 0)) return;
    const weiter = () => {
      if (!kaufen(u)) return stopp();
      funken(document.querySelector(`#upgrades [data-upgrade="${u.id}"]`), Math.min(3 + gekauft, 9));
      lauf = setTimeout(weiter, haltePause(gekauft++));
    };
    lauf = setTimeout(weiter, HALTEN.warten);
  });
  for (const ende of ["pointerup", "pointercancel", "blur"]) addEventListener(ende, stopp);
  liste.addEventListener("contextmenu", (e) => e.preventDefault());
  liste.addEventListener("click", (e) => gekauft && (e.stopPropagation(), e.preventDefault(), (gekauft = 0)), true);
}

const AUTO_AB_LEVEL = 10;
const autoFrei = () => hoechstes() > 1 || seite().level >= AUTO_AB_LEVEL;
const autoArt = () => (autoFrei() && stand.gemeinsam.einstellungen.autoKauf) || "";
function autoZeichnen() {
  for (const [id, art, an, aus] of [["auto-kaufen", "reihe", "Auto-Kauf: an", "Auto-Kauf: aus"], ["auto-stark", "stark", "Auto stärkstes Upgrade: an", "Auto stärkstes Upgrade: aus"]]) {
    const k = $(id), ist = autoArt() === art;
    k.textContent = ist ? an : aus;
    k.setAttribute("aria-pressed", ist);
    k.classList.toggle("still", !ist);
    grau(k, autoFrei() ? "" : "Ab Level " + AUTO_AB_LEVEL);
  }
}
function autoSchalten(art) {
  if (!autoFrei()) return;
  stand.gemeinsam.einstellungen.autoKauf = autoArt() === art ? "" : art;
  autoZeichnen();
  sichern();
}
function kraftGewinn(u) {
  const kraft = () => {
    const w = kampfWerte();
    return schaden() * 5 * (1 + angriffsTempo()) * (1 + w.krit * (1 + w.kritSchaden)) + maxLeben();
  };
  return mitStufeMehr(u, kraft) - kraft();
}
const NEBENBEI = 0.1;
function staerksterKauf(liste, gewinn = kraftGewinn) {
  let best = null, meist = 0, neben = null;
  for (const x of liste) {
    if (x.jetzt === Infinity) continue;
    const g = x.u ? gewinn(x.u) / x.jetzt : 0;
    if (g > meist) (best = x), (meist = g);
    if (!(g > 0) && !x.spaet && (!neben || x.jetzt < neben.jetzt)) neben = x;
  }
  if (!best) return naechsterKauf(liste);
  return neben && neben.jetzt <= best.jetzt * NEBENBEI ? neben : best;
}
let autoZuletzt = 0;
function autoKaufen(jetzt) {
  if (document.hidden || !autoArt() || jetzt - autoZuletzt < AUTO_TAKT) return;
  autoZuletzt = jetzt;
  const x = autoArt() === "stark" ? staerksterKauf(kaufListe()) : naechsterKauf(kaufListe());
  if (!x || !(x.jetzt <= guthaben()) || !x.buchen()) return;
  if (x.art) faehigkeitGeaendert();
  if (!$("mech-fenster").hidden) upgradesZeichnen(), blitzen(x.u && document.querySelector(`#upgrades [data-upgrade="${x.u.id}"]`));
  else anzeigeAktualisieren();
  sichern();
}


function fensterZeigen(id) {
  const g = gruppeVon(id);
  if (g) seiteOeffnen(g.id, id);
  else $(id).hidden = false;
}

function fensterSchliessen(id) {
  if (gruppeVon(id)) {
    if (offenerReiter === id) seiteSchliessen();
  } else $(id).hidden = true;
}

let meldungZeit;
const mechSkin = () => {
  const s = stand.gemeinsam.figur.skin;
  return s && s <= bauteile.evo() ? s : 0;
};
const mechName = () => stand.gemeinsam.figur.mechName || "Mech";
const look = () => ({ rahmen: lookNr(stand.gemeinsam.figur.rahmen, bauteile.evo(), mechSkin() || bauteile.evo()), schrift: lookNr(stand.gemeinsam.figur.schrift, bauteile.evo(), 0), ton: stand.gemeinsam.einstellungen.leuchten === false ? "" : designTon(schildWahl(stand.gemeinsam.einstellungen.schild)) });
const aussehenEvo = () => mechSkin() || bauteile.evo();
const schildTon = () => neonFarbe(stand.gemeinsam.figur.schildFarbe, bauteile.evo(), aussehenEvo()).farbe;

let meldungen = [], kampfMeldung = "";
function kampfHinweis(text) {
  if (document.querySelector(".fenster:not([hidden])")) return;
  meldungen = meldungen.filter((x) => x !== kampfMeldung);
  kurzMeldung((kampfMeldung = text));
}
function kurzMeldung(text, dauer = 2500) {
  const m = $("kurzmeldung");
  if (m.hidden || dauer > 2500) meldungen = [];
  meldungen = [...meldungen.filter((x) => x !== text), text].slice(-3);
  m.textContent = meldungen.join("\n").replaceAll(" %", "\u00a0%");
  sagen(text);
  m.hidden = false;
  clearTimeout(meldungZeit);
  meldungZeit = setTimeout(() => (m.hidden = true), dauer);
}

const offlineMaxStunden = () => daten.einstellungen.offline.maxStunden;
const offlineAnteil = () => Math.min(1.45, daten.einstellungen.offline.anteil + tech.wert("offlineBeute")) + bunker.offlinePlus();

function offlineBeute(sekunden, extra) {
  const r = seite().kampf.raten || {};
  const anteil = offlineAnteil();
  const b = daten.einstellungen.beute;
  const typen = ["schwach", "normal", "elite"];
  const ganz = (x) => Math.floor(x) + (Math.random() < x - Math.floor(x) ? 1 : 0);
  const koepfe = r.kopf ?? typen.reduce((s, t) => s + (r[t] || 0), 0) / Math.max(1, (daten.einstellungen.kampf.wellen.beuteJeLevel * seite().kampf.stufe) / 5);
  const erwartet = (chance, plus) => typen.reduce((s, t) => s + (r[t] || 0) * (sekunden + extra) * anteil * (chance[t] || 0), 0) * (1 + plus);
  const ergebnis = { siege: Math.round(koepfe * sekunden * anteil), xp: 0, eier: 0, schluessel: 0, reittiere: 0 };
  const levelVorher = seite().level;
  ergebnis.xp = Math.round((r.xp || 0) * sekunden * anteil);
  if (ergebnis.xp > 0) xpGeben(ergebnis.xp);
  ergebnis.level = seite().level - levelVorher;
  btcBuchen(koepfe * Math.min(sekunden, 86400) * btcJeGegner());
  if (frei("tiere")) {
    const platz = Math.max(0, daten.tiere.eierLagerMax - seite().tiere.eier.length);
    ergebnis.eier = Math.min(platz, ganz(erwartet(daten.tiere.eiChance, tech.wert("eier") + reittierBonus("eier"))));
    for (let i = 0; i < ergebnis.eier; i++) tiere.eiGeben(daten.tiere.eiRatio.normal, 0);
  }
  if (frei("dungeons")) {
    const vorher = dungeons.schluessel();
    dungeons.schluesselGeben(ganz(erwartet(b.schluessel.chance, tech.wert("tickets") + reittierBonus("schluessel"))));
    ergebnis.schluessel = dungeons.schluessel() - vorher;
  }
  const fund = planFund(bauplaene.offline((sekunden + extra) * anteil, bauplanMal(true)));
  ergebnis.plaene = fund.neu.length + fund.skills.length + fund.teile.length;
  if (frei("reittiere") && b.reittier) {
    ergebnis.reittiere = Math.min(20, ganz(erwartet(b.reittier.chance, perma.wert("reittierChance"))));
    for (let i = 0; i < ergebnis.reittiere; i++) reittiere.geben(zeitalter().id);
  }
  return ergebnis;
}

function willkommenFilm() {
  const f = $("zurueck-film");
  if ($("zurueck").hidden || steht("hintergrund")) return f.classList.remove("an"), void f.pause();
  if ($("intro")) return void setTimeout(willkommenFilm, 300);
  if (!f.getAttribute("src")) f.src = "bilder/video/willkommen.mp4";
  f.play().catch(() => {});
}

function offlineMeldung(wegSekunden, gezaehlt, menge, beute) {
  const liste = $("zurueck-beute");
  liste.replaceChildren();
  const zaehler = [];
  const eintrag = (bild, wert, name) => {
    if (!(wert > 0)) return;
    const e = el("span", "zurueck-teil"), b = el("span", "wert-bild gross"), n = el("b");
    if (bild) b.style.backgroundImage = bild;
    else b.className = "bild-teil";
    e.append(b, n, el("small", null, name));
    liste.append(e);
    zaehler.push([n, wert]);
  };
  eintrag(grafik.waehrungBild(zeitalter()), menge, waehrung().name);
  eintrag(grafik.waehrungBild(zeitalter()), beute.bunker, "aus dem Bunker");
  eintrag(grafik.symbolBild("stern"), beute.xp, beute.level > 0 ? "Erfahrung, +" + beute.level + " Level" : "Erfahrung");
  eintrag(grafik.bauplanBild("mech"), beute.plaene, beute.plaene === 1 ? "Bauplan" : "Baupläne");
  eintrag(grafik.symbolBild("ei"), beute.eier, beute.eier === 1 ? "Ei" : "Eier");
  eintrag(grafik.symbolBild("schluessel"), beute.schluessel, "Schlüssel");
  eintrag(grafik.symbolBild("tiere"), beute.reittiere, beute.reittiere === 1 ? "Reittier" : "Reittiere");
  eintrag(grafik.symbolBild("blitz"), beute.energie, "Energie");
  if (!zaehler.length && !beute.ueberfall) return;
  if (!$("login").hidden) ($("login").hidden = true), (loginGezeigt = 0);
  $("zurueck-zeit").textContent = dauer(gezaehlt).replace(/ \d+ Sek\.$/, "").replace(" 00 Min.", "") + (wegSekunden > gezaehlt + 60 ? " (Höchstzeit)" : "") +
    (beute.ueberfall < 0 ? " · Überfall: −" + zahl(-beute.ueberfall) : beute.ueberfall > 0 ? " · Überfall abgewehrt: +" + zahl(beute.ueberfall) : "");
  $("zurueck").hidden = false;
  willkommenFilm();
  const start = performance.now(), lang = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
  const zeigen = (jetzt) => {
    const a = lang ? Math.min(1, Math.max(0, (jetzt - start) / lang)) : 1;
    for (const [n, wert] of zaehler) n.textContent = "+" + zahl(a < 1 ? Math.floor(wert * a) : wert);
    if (a < 1) requestAnimationFrame(zeigen);
  };
  zeigen(start);
}

let loginGezeigt = 0;
function loginAnbieten(jetzt) {
  const heute = tagHeute(jetzt);
  if (speichernGesperrt || stand.gemeinsam.einfuehrung === 0 || (einstiegOffen() && (einstiegId || performance.now() < 3e5)) || loginGezeigt === heute || !loginTag(stand.gemeinsam.login, heute)) return;
  if (!imKampf() || !$("zurueck").hidden || kampf.zustand().boss || siegLaeuft() || document.querySelector(".fenster:not([hidden])")) return;
  loginGezeigt = heute;
  loginZeigen();
}
const loginLohn = (nr, abholen) => lohnRechnen(daten.einstellungen.login.tage[nr - 1], abholen);
function lohnRechnen(t, abholen, quelle = "belohnung") {
  const l = daten.einstellungen.login;
  const o = { geld: t.geld || 0, plaene: t.plaene || 0, schluessel: t.schluessel || 0, btc: 0 };
  if (o.schluessel && (!frei("dungeons") || (abholen && dungeons.schluesselPlatz() < o.schluessel))) (o.schluessel = 0), (o.geld += l.ersatzGeld);
  if (o.plaene && !bauplaene.quelle(quelle)) (o.geld += o.plaene * l.ersatzGeld), (o.plaene = 0);
  if (t.btcStunden && frei("bitcoin")) o.btc = Math.min(Math.max(l.btcMin, farm.btcProStunde() * t.btcStunden), Math.max(0, daten.bitcoin.maxBtc - seite().btc.menge));
  if (o.geld) o.geld = Math.max(l.geldMin, Math.min(einkommen() * o.geld * 60, 0.1 * seite().gesamtVerdient)) * (1 + 0.03 * bunkerStufe(10));
  return o;
}
function lohnGeben(o, kopf = "") {
  ton.spielen("jackpot");
  const text = kopf + loginZeilen({ ...o, plaene: 0 }).map(([, menge, name]) => "+" + menge + " " + name).concat(o.plaene ? planText(planFund(bauplaene.belohnung(o.plaene))) : []).join(", ");
  gutschreiben(o.geld);
  if (o.schluessel) dungeons.schluesselGeben(o.schluessel);
  seite().btc.menge += o.btc;
  sichern();
  leisteZeichnen();
  anzeigeAktualisieren();
  kurzMeldung(text);
}
function loginZeilen(o) {
  return [
    o.geld && [grafik.waehrungBild(zeitalter()), zahl(o.geld), waehrung().name],
    o.plaene && [grafik.bauplanBild("mech"), String(o.plaene), o.plaene === 1 ? "Bauplan" : "Baupläne"],
    o.schluessel && [grafik.symbolBild("schluessel"), String(o.schluessel), "Schlüssel"],
    o.btc && [G("untere-leiste/geld"), btc(o.btc), "Bitcoin"],
  ].filter(Boolean);
}
function loginZeigen() {
  const st = stand.gemeinsam.login, nr = loginTag(st, tagHeute());
  const heute = nr || st.serie, fertig = nr ? nr - 1 : st.serie;
  $("login-text").textContent = nr === 1 && st.tag ? "Die Serie beginnt neu bei Tag 1." : "Jeden Tag eine Belohnung. Verpasst du einen Tag, beginnt die Serie neu.";
  $("login-tage").replaceChildren(
    ...daten.einstellungen.login.tage.map((_, i) => {
      const k = el("div", "login-tag" + (i < fertig ? " da" : "") + (nr && i + 1 === heute ? " heute" : ""));
      k.append(el("span", null, "Tag " + (i + 1)));
      const reihe = el("div", "login-lohn");
      for (const [bild, menge, name] of loginZeilen(loginLohn(i + 1, i + 1 === nr))) {
        const e = el("span"), b = el("i", bild ? "" : "bild-teil");
        if (bild) b.style.backgroundImage = bild;
        e.title = name;
        e.setAttribute("aria-label", menge + " " + name);
        e.append(b, el("b", null, menge));
        reihe.append(e);
      }
      k.append(reihe);
      return k;
    }),
  );
  $("login-holen").textContent = nr ? "Tag " + nr + " abholen" : "Morgen gibt es mehr";
  $("login-holen").classList.toggle("still", !nr);
  $("login").hidden = false;
}
function loginHolen() {
  const st = stand.gemeinsam.login, heute = tagHeute(), nr = loginTag(st, heute);
  $("login").hidden = true;
  if (!nr) return;
  const o = loginLohn(nr, true);
  Object.assign(st, { tag: heute, serie: nr });
  tagZaehlen("login", 1);
  lohnGeben(o);
}

const tonEinst = () => tonWerte(stand && stand.gemeinsam.einstellungen.ton);
const ton = tonSystem(tonEinst, "ton/");
addEventListener("fusion", () => ton.spielen("jackpot"));
addEventListener("anim-ton", (e) => ton.spielen(e.detail));
function tonAendern(neu) {
  stand.gemeinsam.einstellungen.ton = { ...tonEinst(), ...neu };
  tonZeichnen();
  ton.setzen();
  sichern();
}
function tonZeichnen() {
  const w = tonEinst();
  $("ton-knopf").textContent = w.aus ? "🔇" : "🔊";
  $("ton-knopf").setAttribute("aria-pressed", w.aus);
  $("ton-aus").checked = w.aus;
  for (const k of ["fx", "musik"]) {
    $("ton-" + k).value = w[k];
    $("ton-" + k + "-zahl").textContent = w[k] + " %";
    $("ton-" + k + "-an").checked = !w[k + "Aus"];
  }
  $("vibration").checked = w.vibration;
  $("vibration").parentElement.hidden = !navigator.vibrate;
}
let bossVorher = false;
function kampfToene(z) {
  ton.szene({ boss: z.boss, bunker: !$("bunker-fenster").hidden });
  if (z.boss && !bossVorher) {
    ton.spielen("boss");
    const boss = gegnerDaten().boss;
    if (!eventKampf && imKampf()) auftrittZeigen((boss && (boss.name[stand.aktiveSeite] || boss.name.gut)) || "Boss", zeitalter().nummer);
  }
  bossVorher = z.boss;
  if (offeneGruppe && offeneGruppe !== "kampf") return;
  for (const e of z.effekte) {
    if (e.was === "krit") {
      ton.spielen("krit");
      ton.vibrieren(15);
    }
    if (e.art === "schuss" || (e.art === "schlag" && neuAn("sound"))) {
      const waffe = bauteile.evo();
      ton.spielen(waffe > 1 && neuAn("sound") ? "waffe" + waffe : "schuss");
    }
    else if ((e.art === "zauber" || (e.art === "heldZauber" && e.was === "zauber")) && !(buehnenFenster() && daten.faehigkeiten.aktiv.some((a) => a.id === (e.id || e.was)))) ton.spielen("rakete");
    else if (e.art === "nachladen") ton.spielen("nachladen");
    else if (e.art === "heldTod") ton.spielen("tod");
  }
}

const GESCHICHTE = [
  ["12:21 – Der Zeitriss", "Um genau 12:21 Uhr riss die Weltregierung die Zeit auf, um ihr bröckelndes Fiat-Monopol zu retten. Seither schickt sie durch rote Portale Kampfmaschinen und Schlachtkreuzer in die Vergangenheit. Sie sollen freies Geld zerstören, bevor es groß wird. Zeitstrahlung verseucht die Welt."],
  ["Der Heimat-Bunker", "Tief unter der verstrahlten Oberfläche lebst du mit deiner Frau und deiner Tochter. Hinaus kann niemand mehr, nur dein Mech in der Werkstatt. Was er erkämpft, hält Luftfilter, Vorräte und Hoffnung am Leben."],
  ["Die Virtuelle Maschine", "Vom Steuerpult aus lenkst du deinen Cyborg-Mech durch den Riss. Nach dem Kampf holt ihn die Virtuelle Maschine zurück in die Werkstatt, und du reparierst ihn. Kämpfe dich durch 12 Epochen des Geldes, bis du die Zeit zurückdrehen kannst!"],
];
function geschichteZeigen(nr = 0) {
  const karte = GESCHICHTE[nr];
  $("geschichte").hidden = !karte;
  if (!karte) {
    if (!stand.gemeinsam.einfuehrung) einfuehrungSetzen(1);
    return;
  }
  $("geschichte").style.backgroundImage = "linear-gradient(#0a0d1300 35%, #0a0d13e6 72%), url(bilder/geschichte/" + (nr + 1) + ".webp)";
  storyLeben($("geschichte"), String(nr + 1));
  $("geschichte-nr").textContent = nr + 1 + " / " + GESCHICHTE.length;
  $("geschichte-titel").textContent = karte[0];
  $("geschichte-text").textContent = alsPilot(karte[1]);
  $("geschichte-weiter").textContent = nr === GESCHICHTE.length - 1 ? "Verbindung herstellen" : "Weiter";
  $("geschichte-weiter").onclick = () => geschichteZeigen(nr + 1);
  $("geschichte-weiter").focus();
}
const knopfIn = (titel, wahl = "#info-knoepfe button") => ($("info").hidden ? null : $("info-titel").textContent === uebersetzt(titel) ? document.querySelector(wahl) : false);
function wegZu(gruppe, reiter, stelle) {
  if (offenerReiter === reiter) return stelle?.();
  return document.querySelector(offeneGruppe === gruppe ? '#reiter [data-reiter="' + reiter + '"]' : '#leiste [data-id="' + gruppe + '"]');
}
const anPlatz = (nr, stelle) => wegZu("held", "mech-fenster", () => mechZeichnen.wegZum(nr) || stelle(mechZeichnen.suche));
const imKampfBild = (stelle) => () => (imKampf() ? stelle() : document.querySelector('#leiste [data-id="kampf"]'));
const einstiegUpgrade = (id, uid, text) => {
  const u = () => upgradesHier().find((x) => x.id === uid);
  return {
    id, text,
    stand: () => stufe({ id: uid }),
    bereit: () => !!u() && kaufbar(u()),
    ziel: () => anPlatz(7, () => document.querySelector(uWahl === uid ? "#ubauen" : '#upgrades [data-upgrade="' + uid + '"]')),
  };
};
const freieRakete = () => {
  if (!frei("faehigkeiten")) return null;
  if (faehigkeiten.aktive().length >= faehigkeiten.plaetze()) return null;
  return Array.from({ length: 12 }, (_, i) => faehigkeiten.werte(i)).find((w) => w.gefunden && !w.angelegt);
};
const einstiegGekauft = () => ["waffe", "ausdauer"].every((id) => stand.gemeinsam.einstieg.fertig.includes(id));
const EINSTIEG = [
  einstiegUpgrade("waffe", "keule", "Kaufe eine stärkere Waffe. Dann macht dein Mech mehr Schaden."),
  einstiegUpgrade("ausdauer", "fell", "Kaufe mehr Ausdauer. Dann hält dein Mech länger durch."),
  {
    id: "bauteil", text: () => (offenerReiter === "mech-fenster" ? "Baue ein Teil aus. So wird dein Mech stärker." : "Öffne die Kommandozentrale und baue ein Teil aus. So wird dein Mech stärker."),
    stand: () => mechLevel(stand.gemeinsam.mech), bereit: () => !bauBelegt("teil") && bauteile.baubar() > 0,
    ziel: () => ($("info").hidden ? anPlatz(0, (s) => (s(".pl.up.wahl") ? s("#bauen") : s(".pl.up"))) : false),
  },
  {
    id: "rakete", text: "Lege deine Rakete in der Kommandozentrale an. Dein Mech feuert sie von selbst ab.",
    stand: () => Math.max(0, faehigkeiten.aktive().length - 1),
    bereit: () => !!freieRakete(),
    ziel: () => knopfIn(freieRakete().name) ?? anPlatz(8, () => document.querySelector(rWahl === freieRakete().nr ? "#rein" : '#raketen-liste [data-rakete="' + freieRakete().nr + '"]')),
  },
  {
    id: "zurueck", text: "Jetzt zurück in den Kampf. Dein Mech kämpft von selbst und verdient Geld für das nächste Upgrade.",
    bereit: () => einstiegGekauft() && !imKampf(), ziel: () => document.querySelector('#leiste [data-id="kampf"]'),
  },
  {
    id: "truhe", text: "Deine Tages-Truhe ist bereit. Öffne sie, darin sind Geld und ein Bauplan.",
    stand: () => stand.gemeinsam.statistik.truhen, bereit: () => taeglich.truheBereit(),
    ziel: () => knopfIn("Aufgaben-Liste", ".ziel-liste.tag button") ?? imKampfBild(() => $("anzeige")?.shadowRoot.querySelector("#ziele-knopf"))(),
  },
  {
    id: "boss", text: "Der Boss wartet. Du bist stark genug: Tippe auf „Boss herausfordern“. Nur den Boss startest du selbst.",
    stand: () => stand.gemeinsam.statistik.bosse,
    bereit: () => { const z = kampf.zustand(true); return z.bossWartet && !z.bossSchwach; },
    ziel: imKampfBild(() => $("anzeige")?.shadowRoot.querySelector("#herausfordern")),
  },
  {
    id: "zeitalter", weiter: true, bereit: () => zeitalter().nummer > 1, ziel: imKampfBild(() => $("chip-zeit")),
    text: () => "Das ist ein neues Zeitalter. Die Gegner sind stärker und es gibt anderes Geld." + (frei("dungeons") ? "" : " Ab Zeitalter 3 kommen die Dungeons dazu."),
  },
  { id: "dungeons", text: "Die Dungeons sind offen. Dort kämpfst du um Baupläne.", bereit: () => frei("dungeons"), ziel: imKampfBild(() => document.querySelector('#reiter [data-reiter="dungeon-fenster"]')) },
  { id: "energie", weiter: true, text: "Oben links lädt deine Energie. Ist genug da, startet der Energie-Schub von selbst: Der Kampf läuft ein paar Minuten doppelt so schnell.", bereit: () => tempoRest() > 0, ziel: imKampfBild(() => $("energie-chip")) },
];
let hinweisAb = 0;
let btcVorher = 0;
const btcBesitz = () => Handel.besitz(stand.gemeinsam.handel, seite().btc.menge);
function neuBeginnen() {
  btcVorher = btcBesitz();
  document.getElementById("pilot-frage")?.remove();
  if (!stand.gemeinsam.einfuehrung) {
    stand.gemeinsam.einstellungen.gesehen ??= NEUSTE();
    if (stand.gemeinsam.pilot === "") pilotFragen((p) => (pilotWaehlen(p), geschichteZeigen()));
    else geschichteZeigen();
  } else if (stand.gemeinsam.pilot === "") stand.gemeinsam.pilot = "vater";
  pilotSetzen(stand.gemeinsam.pilot);
  $("pilot-wahl").value = stand.gemeinsam.pilot || "vater";
  menuePunkte();
  tonZeichnen();
  ton.setzen();
}
function pilotWaehlen(p) {
  stand.gemeinsam.pilot = p === "mutter" ? "mutter" : "vater";
  pilotSetzen(stand.gemeinsam.pilot);
  $("pilot-wahl").value = stand.gemeinsam.pilot;
  sichern();
}
function einfuehrungSetzen(n) {
  stand.gemeinsam.einfuehrung = n;
  hinweisAb = Date.now() + (n === 1 ? 5000 : 0);
  einfuehrungSchritt();
  sichern();
}
let vaterStill = false;
let einstiegId = "", einstiegRest = "";
const einstiegOffen = () => stand.gemeinsam.einfuehrung === 1;
const KAUF_HINWEIS = ["waffe", "ausdauer", "bauteil", "rakete"];
const liestGerade = () => !$("geschichte").hidden || !!$("anmelde-tor") || !!document.getElementById("pilot-frage") || !$("gross").hidden || !$("login").hidden || (!$("einfuehrung").hidden && (!$("einfuehrung-weiter").hidden || KAUF_HINWEIS.includes(einstiegId)));
function einstiegErledigt(id) {
  const e = stand.gemeinsam.einstieg;
  if (!einstiegOffen() || e.fertig.includes(id)) return;
  e.fertig.push(id);
  hinweisAb = Date.now() + 1500;
  einfuehrungSchritt();
  sichern();
}
function einstiegNeu() {
  stand.gemeinsam.einstieg = vonVorn(EINSTIEG);
  seiteSchliessen();
  einfuehrungSetzen(1);
  hinweisAb = Date.now() + 500;
  if (!dran(EINSTIEG, stand.gemeinsam.einstieg)) kurzMeldung("Der Einstieg läuft. Der nächste Hinweis kommt, sobald etwas dran ist.");
}
function einfuehrungSchritt() {
  const e = stand.gemeinsam.einstieg;
  let s = null;
  if (einstiegOffen()) {
    if (offenerReiter === "dungeon-fenster" && !e.fertig.includes("dungeons")) e.fertig.push("dungeons");
    if (einstiegGekauft() && imKampf() && !e.fertig.includes("zurueck")) e.fertig.push("zurueck");
    if (abhaken(EINSTIEG, e)) (hinweisAb = Math.max(hinweisAb, Date.now() + 1500)), (einstiegRest = $("info").hidden ? "" : $("info-titel").textContent);
    if (e.fertig.length >= EINSTIEG.length) return einfuehrungSetzen(4);
    const stoert = !$("zurueck").hidden || kampf.istBoss() || kampf.imDungeon() || kammerOffen || siegLaeuft() || kartenOffen() || auftrittOffen() || document.querySelector(".fenster:not(.seite):not(#info):not([hidden])");
    if (!stoert && Date.now() >= hinweisAb) s = dran(EINSTIEG, e, einstiegId);
  }
  einstiegId = s ? s.id : "";
  const vater = !s && !vaterStill && $("zurueck").hidden && offenerReiter === "mech-fenster" && $("info").hidden && !document.querySelector(".fenster:not(.seite):not([hidden])") ? fehlHinweis(bossFehltJetzt())?.vater : null;
  const vaterPlatz = vater && mechZeichnen.wegZum(vater.reiter);
  if (vaterPlatz?.matches("[data-nr]")) {
    if ($("einfuehrung-text").textContent !== vater.text) $("einfuehrung-text").textContent = vater.text;
    $("einfuehrung-weiter").hidden = true;
    return einstiegZeigen($("einfuehrung"), vaterPlatz);
  }
  const zu = !!s && !!einstiegRest && !$("info").hidden && $("info-titel").textContent === einstiegRest;
  if ($("info").hidden) einstiegRest = "";
  if (s) {
    const text = zu ? "Geschafft. Schließe jetzt das Fenster." : typeof s.text === "function" ? s.text() : s.text;
    if ($("einfuehrung-text").textContent !== text) $("einfuehrung-text").textContent = text;
    $("einfuehrung-weiter").hidden = !s.weiter || zu;
  }
  const ziel = s && (zu ? $("info-zu") : s.ziel());
  einstiegZeigen($("einfuehrung"), $("info").hidden || ziel?.closest?.("#info") ? ziel : null);
}

function statZaehlen(was, n) {
  stand.gemeinsam.statistik[was] += n;
}
const ERFOLG_ART = { geld: "Geld", schaden: "Schaden", btc: "Bitcoin" };
function erfolgePruefen() {
  const neu = erfolge.pruefen();
  if (!neu.length) return;
  ton.spielen("jackpot");
  kurzMeldung(neu.length > 1 ? neu.length + " neue Erfolge, zusammen +" + neu.length + " % für immer" : "Erfolg: " + neu[0].name + " " + neu[0].stufe + "/12, +1 % " + ERFOLG_ART[neu[0].art] + " für immer");
  sichern();
}
function erfolgeZeigen() {
  infoZeigen(() => {
    const box = el("div", "ziel-liste tag erfolge");
    for (const r of erfolge.reihen()) {
      const z = el("div", "ziel tag-aufgabe" + (r.stufe >= 12 ? " fertig" : "")), text = el("span", null, r.name), bal = el("i"), f = r.id === "btc" ? btc : zahl;
      text.append(el("br"), el("small", null, r.stufe >= 12 ? "Alle Ziele geschafft" : f(r.wert) + " von " + f(r.ziel)));
      bal.style.width = r.stufe >= 12 ? "100%" : Math.min(100, (100 * r.wert) / r.ziel) + "%";
      const medaille = el("img", "medaille");
      medaille.src = "bilder/erfolge/" + r.id + ".webp";
      medaille.alt = "";
      z.append(medaille, text, el("b", null, r.stufe + "/12 · +" + r.stufe + " % " + ERFOLG_ART[r.art]), bal);
      box.append(z);
    }
    return { titel: "Erfolge " + erfolge.anzahl() + "/144", zeilen: [box, "Jede Stufe bringt sofort 1 %, für immer. Auch eine Zeitreise nimmt nichts weg."] };
  });
}
function statistikZeigen() {
  infoZeigen(() => {
    const st = stand.gemeinsam.statistik, liste = el("dl", "statistik");
    const reisen = zeitreisen();
    for (const [name, wert] of [
      ["Besiegte Gegner", zahl(st.gegner)],
      ["Boss-Siege", zahl(st.bosse)],
      ["Schnellster Boss-Sieg", st.bossZeit ? st.bossZeit.toFixed(1).replace(".", ",") + " Sek." : "–"],
      ["Höchster kritischer Treffer", st.krit ? zahl(st.krit) : "–"],
      ["Zeitreisen", zahl(reisen)],
      ...(st.btc || reisen || hoechstes() >= 12 ? [["Bitcoin insgesamt", btc(st.btc)]] : []),
      ["Höchstes Zeitalter", reisen || seite().endbossBesiegt ? "12, Boss besiegt" : hoechstes() + (zeitalter().nummer === hoechstes() ? ", Level " + kampf.weit() : "")],
      ["Abgewehrte Überfälle", zahl(st.abgewehrt)],
      ["Dungeon-Siege", zahl(st.dungeons)],
      ["Bauteil-Level gebaut", zahl(mechLevel(stand.gemeinsam.mech))],
      ["Tages-Truhen geöffnet", zahl(st.truhen)],
      ["Login-Serie", stand.gemeinsam.login.serie + (stand.gemeinsam.login.serie === 1 ? " Tag" : " Tage")],
    ])
      liste.append(el("dt", "", name), el("dd", "", wert));
    return { titel: "Statistik", zeilen: [liste] };
  });
}

const NEUSTE = () => daten.neuigkeiten[0].version;
const menuePunkte = () => {
  const neu = !(stand.gemeinsam.einstellungen.gesehen >= NEUSTE()) || nachrichtNeu();
  const lohn = stand.gemeinsam.einfuehrung !== 0 && !!loginTag(stand.gemeinsam.login, tagHeute());
  for (const [k, an] of [[$("neuigkeiten-knopf"), neu], [$("login-knopf"), lohn], [$("menue-knopf"), neu || lohn], [$("menue-reiter").querySelector('[data-teil="spiel"]'), neu || lohn]]) k.classList.toggle("neu-punkt", an);
};
let nachrichten = null;
const nachrichtNeu = () => !!nachrichten?.length && !(stand.gemeinsam.einstellungen.nachricht >= nachrichten[0].id);
async function nachrichtenLaden() {
  const l = await nachrichtenHolen(serverOffen);
  if (!l) return false;
  nachrichten = l;
  menuePunkte();
  if (nachrichtNeu() && $("info").hidden) kurzMeldung("Neue Nachricht vom Team: Menü, 12:21, Neuigkeiten", 5000);
  return true;
}
function nachrichtenBox() {
  const box = el("div", "neuigkeiten nachrichten");
  box.append(el("h3", "", "Nachrichten vom Team"));
  if (nachrichten)
    for (const n of nachrichten.length ? nachrichten : [null]) {
      const p = el("p", "", n ? nachrichtText(n, sprache) : "Gerade gibt es keine Nachricht.");
      if (n) (p.translate = false), p.prepend(el("small", "", new Date(n.von).toLocaleDateString(sprache, { dateStyle: "medium" })));
      box.append(p);
    }
  else {
    const k = Object.assign(el("button", "knopf still", "Nachrichten laden"), { type: "button" });
    k.addEventListener("click", async () => {
      k.textContent = "Lade …";
      if (await nachrichtenLaden()) return $("info").hidden || neuigkeitenZeigen();
      k.textContent = "Keine Verbindung. Nochmal";
    });
    box.append(k);
  }
  box.append(el("small", "", NACHRICHTEN_DATENSCHUTZ));
  return box;
}
function neuigkeitenZeigen() {
  stand.gemeinsam.einstellungen.gesehen = NEUSTE();
  if (nachrichten?.length) stand.gemeinsam.einstellungen.nachricht = Math.max(nachrichten[0].id, stand.gemeinsam.einstellungen.nachricht || 0);
  menuePunkte();
  sichern();
  infoZeigen(() => {
    const box = el("div", "neuigkeiten");
    for (const n of sprache === "en" ? daten.neuigkeiten.slice(0, 1) : daten.neuigkeiten.filter((x) => x.name)) {
      const l = el("ul");
      l.append(...n.punkte.map((p) => el("li", "", p)));
      box.append(el("h3", "", n.name), l);
    }
    return { titel: "Neuigkeiten", zeilen: [EVENTS_FREI.nachrichten && serverOffen && !istProbe() && nachrichtenBox(), box] };
  });
}
function syndikatZeigen() {
  infoZeigen(() => ({
    titel: "🔒 Syndikat · Kommt bald",
    zeilen: ["Das Syndikat kommt in einem späteren Update.", "Geplant: Syndikate gründen, gemeinsame Zeitrisse, eine Bitcoin-Kasse, wöchentliche Groß-Bosse und Bestenlisten."],
  }));
}
const statusText = () =>
  "[12:21] Version " + $("version").textContent + " (" + NEUSTE() + ") | Zeitalter " + zeitalter().nummer + " | Level " + seite().kampf.stufe + " | Spieler-Level " + seite().level + " | Mech Evo " + bauteile.evo() + " | Zeitreisen " + zeitreisen() + " | Sprache " + sprache;
const FEEDBACK_MAIL = "1221game.hblabs@gmail.com";
let feedbackText = "";
function feedbackDirekt() {
  const feld = Object.assign(el("textarea", "feld"), { maxLength: FEEDBACK_MAX, rows: 5, placeholder: "Was ist passiert? Was wünschst du dir?", value: feedbackText });
  feld.setAttribute("aria-label", "Dein Feedback");
  feld.addEventListener("input", () => (feedbackText = feld.value));
  const meldung = el("p", "hinweis", "");
  meldung.setAttribute("role", "status");
  infoZeigen(() => ({
    titel: "Feedback / Bug melden",
    zeilen: [feld, meldung, statusText(), FEEDBACK_DATENSCHUTZ],
    knoepfe: [
      { text: "Abschicken", bleibt: true, aktion: async (b) => {
        if (b.disabled) return;
        b.disabled = true;
        meldung.textContent = "Sende …";
        const r = await feedbackSenden(serverOffen, feld.value, statusText());
        meldung.textContent = r.satz;
        if (r.ok) feld.value = feedbackText = "";
        b.disabled = false;
      } },
      { text: "Lieber per E-Mail (mit Antwort)", still: true, bleibt: true, aktion: () => feedbackZeigen(true) },
    ],
  }));
}
function feedbackZeigen(mail) {
  if (mail !== true && EVENTS_FREI.feedback && serverOffen) return feedbackDirekt();
  const text = statusText();
  infoZeigen(() => ({
    titel: "Feedback / Bug melden",
    zeilen: ["Schreib uns, was passiert ist, an:", el("b", "", FEEDBACK_MAIL), "Dieser Text hilft uns beim Suchen. Es stehen nur Spielwerte darin:", text],
    knoepfe: [
      { text: "E-Mail schreiben", aktion: () => (location.href = "mailto:" + FEEDBACK_MAIL + "?subject=" + encodeURIComponent("12:21 Feedback") + "&body=" + encodeURIComponent(uebersetzt("Was ist passiert?") + "\n\n\n" + text)) },
      { text: "Adresse kopieren", still: true, bleibt: true, aktion: (b) => kopieren(b, FEEDBACK_MAIL) },
      { text: "Text kopieren", bleibt: true, aktion: (b) => kopieren(b, text, "Kopieren geht hier nicht. Mach bitte ein Bildschirmfoto.") },
      navigator.share && { text: "Teilen", still: true, aktion: () => navigator.share({ text }).catch(() => {}) },
    ],
  }));
}

const eventMal = () => (eventRest(Date.now()) ? 2 : 1);
function tagZaehlen(art, n) {
  if (!(n > 0)) return;
  if (taeglich.zaehlen(art, n, wahreZeit()) !== "blitz") return;
  tagZaehlen("blitz", 1);
  lohnGeben(lohnRechnen(daten.einstellungen.taeglich.blitz.lohn, true), "Blitz-Auftrag geschafft! ");
}
let drohne = null;
function drohneSchritt(sekunden) {
  const e = daten.einstellungen.taeglich.drohne;
  if (drohne) {
    drohne.rest -= sekunden;
    if (drohne.rest <= 0) {
      drohne.knopf.remove();
      drohne = null;
      return;
    }
    drohne.knopf.querySelector("b").textContent = Math.ceil(drohne.rest);
    drohne.knopf.querySelector("i").style.width = (100 * drohne.rest) / e.sekunden + "%";
    return;
  }
  const darf = !document.hidden && !kampf.istBoss() && $("zurueck").hidden && (!offenerReiter || offenerReiter === "arena") && !document.querySelector(".fenster:not([hidden])");
  if (!taeglich.drohneSchritt(sekunden, darf)) return;
  const knopf = el("button", "drohne");
  knopf.type = "button";
  knopf.setAttribute("aria-label", "Schatz-Drohne abschießen");
  knopf.style.animationDuration = e.sekunden + "s";
  knopf.innerHTML = '<span class="drohne-bild"></span><span class="drohne-zeit"><i></i><b></b></span>';
  knopf.addEventListener("click", drohneTreffen);
  drohne = { knopf, rest: e.sekunden, treffer: 0 };
  document.body.append(knopf);
  ton.spielen("level");
}
function drohneTreffen() {
  if (!drohne) return;
  const { knopf } = drohne;
  drohne.treffer += 1;
  ton.vibrieren(15);
  if (drohne.treffer < daten.einstellungen.taeglich.drohne.treffer) {
    ton.spielen("krit");
    knopf.firstChild.classList.remove("getroffen");
    void knopf.offsetWidth;
    knopf.firstChild.classList.add("getroffen");
    return;
  }
  drohne = null;
  const r = knopf.getBoundingClientRect();
  knopf.style.animation = "none";
  knopf.style.left = Math.min(innerWidth - r.width, Math.max(0, r.left)) + "px";
  knopf.style.top = r.top + "px";
  knopf.disabled = true;
  knopf.classList.add("ab");
  setTimeout(() => knopf.classList.add("offen"), 500);
  setTimeout(() => knopf.remove(), 2600);
  ton.spielen("jackpot");
  const o = lohnRechnen(taeglich.drohneLohn(), true, "gegner"), ort = { x: Math.min(1, Math.max(0, (r.left / innerWidth) * 1.4 - 0.2)) };
  gutschreiben(o.geld);
  for (const versatz of [0, 0.12, 0.24]) beuteZeigen({ x: ort.x + versatz }, grafik.waehrungBild(zeitalter()), {}, "geld");
  if (o.schluessel) {
    dungeons.schluesselGeben(o.schluessel);
    beuteZeigen(ort, grafik.symbolBild("schluessel"), {}, "schluessel");
  }
  if (o.plaene) {
    const fund = planFund(bauplaene.belohnung(o.plaene));
    if (fund.neu.length || fund.skills.length) beuteZeigen({ x: ort.x + 0.06 }, grafik.bauplanBild(fund.neu.length ? "tech" : "rakete"), {}, "plan");
  }
  sichern();
}
const minSek = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
function eventBandZeichnen(jetzt) {
  const rest = eventRest(jetzt), blitz = taeglich.blitzRest(wahreZeit(jetzt));
  $("event-band").hidden = !!offeneGruppe || (!rest && !blitz);
  $("event-band").textContent = [rest && "12:21 · doppelter Ertrag · " + minSek(rest), blitz && "Blitz-Auftrag " + taeglich.blitzStand() + "/" + daten.einstellungen.taeglich.blitz.ziel + " · " + minSek(blitz)].filter(Boolean).join("\n");
}
function tagZeilen() {
  const jetzt = Date.now(), e = daten.einstellungen.taeglich, box = el("div", "ziel-liste tag");
  const lohn = (l) => loginZeilen(lohnRechnen(l, true)).map(([, menge, name]) => menge + " " + name).join(", ");
  const zeile = (kopf, text, knopf, fertig, aktion, aus) => {
    const z = el("div", "ziel" + (fertig ? " fertig" : ""));
    z.append(el("b", null, kopf), document.createTextNode(text));
    if (knopf) {
      const b = el("button", "knopf klein", knopf);
      b.type = "button";
      b.disabled = !!aus;
      b.addEventListener("click", () => (aktion(), infoZeichnen()));
      z.append(b);
    }
    box.append(z);
    return z;
  };
  const rest = taeglich.blitzRest(wahreZeit(jetzt)), bereit = taeglich.blitzBereit(wahreZeit(jetzt));
  const truhe = zeile("Tages-Truhe · " + taeglich.fertig() + "/12", taeglich.truheGeholt() ? "Heute schon geöffnet. Um 0:00 Uhr gibt es neue Aufgaben." : "Schaffe 10 von 12 Aufgaben: " + lohn(e.truhe) + ".", !taeglich.truheGeholt() && "Truhe öffnen", taeglich.truheGeholt(), () => {
    if (!taeglich.truheBereit()) return;
    const o = lohnRechnen(e.truhe, true);
    taeglich.truheHolen();
    statZaehlen("truhen", 1);
    lohnGeben(o, "Tages-Truhe: ");
  }, !taeglich.truheBereit());
  truhe.classList.add("truhe");
  truhe.append(el("i"));
  truhe.lastChild.style.width = (100 * taeglich.fertig()) / 12 + "%";
  const oeffnen = truhe.querySelector("button");
  if (oeffnen) oeffnen.className = "knopf lk-haupt";
  zeile(
    "Blitz-Auftrag",
    rest ? "Läuft: " + taeglich.blitzStand() + " von " + e.blitz.ziel + " Gegnern, noch " + minSek(rest) + "." : bereit ? "Besiege " + e.blitz.ziel + " Gegner in " + e.blitz.minuten + " Minuten: " + lohn(e.blitz.lohn) + "." : "Geschafft. Der nächste kommt um " + (new Date(jetzt).getHours() < 12 ? "12:00" : "0:00") + " Uhr.",
    bereit && "Starten",
    !rest && !bereit,
    () => {
      if (!taeglich.blitzBereit(wahreZeit())) return;
      taeglich.blitzStarten(wahreZeit());
      sichern();
      infoZu();
    },
  );
  for (const a of taeglich.aufgaben()) {
    const z = el("div", "ziel tag-aufgabe" + (a.n >= a.ziel ? " fertig" : ""));
    const bal = el("i");
    bal.style.width = (100 * a.n) / a.ziel + "%";
    z.append(el("span", null, a.text), el("b", null, a.n >= a.ziel ? "✓" : Math.floor(a.n) + "/" + a.ziel), bal);
    box.append(z);
  }
  if (oeffnen) box.append(oeffnen);
  return box;
}

function rueckfrage(titel, text, knopf, aktion) {
  infoZeigen(() => ({ titel, zeilen: [text], knoepfe: [{ text: knopf, rot: true, halten: true, zu: true, aktion }, { text: "Abbrechen", still: true, zu: true, aktion: () => {} }] }));
}

function hinweis(titel, text, menge) {
  $("hinweis-titel").textContent = titel;
  $("hinweis-text").textContent = text;
  $("hinweis-menge").textContent = menge;
  fensterZeigen("hinweis");
}


function exportDatei() {
  const text = speicher.alsText(stand);
  const datum = new Date().toISOString().slice(0, 10);
  const link = el("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  link.download = "12-21-spielstand-" + datum + ".json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  dateiGemerkt();
  kurzMeldung("Spielstand als Datei gespeichert.");
}

async function exportText() {
  const text = speicher.alsText(stand);
  $("import-text").value = text;
  if ((await kopieren($("export-text"), text, "Bitte unten im Feld kopieren")) === false) $("import-klappe").open = true;
}

function importieren(text) {
  const ergebnis = speicher.ausText(text);
  if (ergebnis.fehler) {
    if (text === $("import-text").value) wackeln($("import-text"));
    kurzMeldung(ergebnis.fehler);
    return;
  }
  rueckfrage("Spielstand laden?", "Der jetzige Spielstand wird durch den geladenen ersetzt. Vorher entsteht eine Sicherung.", "Laden", () => importUebernehmen(ergebnis));
}
function importUebernehmen(ergebnis) {
  if (!speicher.sichern(stand)) return kurzMeldung(KEIN_PLATZ);
  onlineErsetzt();
  stand = ergebnis.stand;
  speichernGesperrt = false;
  upgradeBaenderUebernehmen();
  perma.erstatten();
  punkteUmrechnen();
  letzterTick = Date.now();
  kampf.neuStarten();
  sichern();
  allesZeichnen();
  $("import-text").value = "";
  fensterSchliessen("menue");
  neuBeginnen();
  kurzMeldung("Spielstand importiert.");
  return true;
}

function sicherungInfo(nr = 1) {
  const alt = speicher.sicherungLaden(nr);
  infoZeigen(() => {
    const vorUmbau = [148, 139, 138, 130, 51].filter((v) => speicher.vorUmbauText(v)).map((v) => ({ text: "Stand vor Version " + v + " als Datei", aktion: () => altStandHerunterladen(v) }));
    if (speicher.unlesbarText()) vorUmbau.push({ text: "Nicht lesbaren Stand als Datei", aktion: unlesbarHerunterladen });
    if (!alt) return { titel: "Keine Sicherung", bild: grafik.symbolBild("schloss"), zeilen: ["Es gibt noch keine Sicherung. Sie entsteht beim Löschen und bei jeder Zeitreise."], knoepfe: vorUmbau };
    const s = alt.seiten[alt.aktiveSeite];
    const z = daten.zeitalter.find((x) => x.id === s.zeitalter) || daten.zeitalter[0];
    const wann = new Date(alt.zuletztGespeichert || Date.now()).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" });
    return {
      titel: "Sicherung zurückholen",
      bild: grafik.symbolBild("uhr"),
      zeilen: [
        marken([["Zeitalter " + z.nummer], ["Level " + ((s.kampf && s.kampf.stufe) || 1)], ["Lv " + (s.level || 1)]]),
        "Gespeichert am " + wann + ". Dein jetziger Stand wird dafür zur neuen Sicherung, du kannst also zurücktauschen.",
      ],
      knoepfe: [
        {
          text: "Zurückholen",
          zu: true,
          aktion: () => {
            const jetzt = JSON.parse(JSON.stringify(stand));
            if (!speicher.sichern(jetzt)) return kurzMeldung(KEIN_PLATZ);
            onlineErsetzt();
            stand = alt;
            speicher.speichern(stand);
            location.reload();
          },
        },
        ...(nr === 1 && speicher.sicherungLaden(2) ? [{ text: "Ältere Sicherung ansehen", zu: true, aktion: () => setTimeout(() => sicherungInfo(2)) }] : []),
        ...vorUmbau,
      ],
    };
  });
}

const altStandHerunterladen = (v) => alsDatei(speicher.vorUmbauText(v), "12-21-spielstand-vor-version-" + v + ".json");
const unlesbarHerunterladen = () => alsDatei(speicher.unlesbarText(), "12-21-spielstand-nicht-lesbar.json");
function alsDatei(text, name) {
  if (!text) return kurzMeldung("Diesen alten Spielstand gibt es nicht mehr.");
  const link = el("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function unlesbarHinweis(u) {
  infoZeigen(() => ({
    titel: u.repariert ? "Spielstand repariert" : "Spielstand nicht lesbar",
    bild: grafik.symbolBild("schloss"),
    zeilen: [
      u.repariert ? "Ein Teil deines Spielstands war beschädigt und beginnt neu. Alles andere ist noch da." : u.grund + " Darum startet das Spiel neu.",
      u.gesichert ? "Dein alter Stand ist im Browser gesichert. Du kannst ihn auch als Datei speichern." : "Der Browser-Speicher ist voll. Es wird nichts gespeichert, damit dein alter Stand erhalten bleibt. Speichere ihn jetzt als Datei.",
      u.grund.includes("neueren Version") ? "Lade die Seite neu, um die neueste Version zu holen. Dann kannst du die Datei im Menü mit „Datei laden“ zurückholen." : "",
    ],
    knoepfe: [
      { text: "Alten Stand als Datei speichern", aktion: unlesbarHerunterladen },
      { text: "Weiter", zu: true, aktion: () => {} },
    ],
  }));
}

function mechUmbauHinweis(gesichert) {
  infoZeigen(() => ({
    titel: "Neu: Jetzt zählt dein Mech",
    bild: mechBild || grafik.symbolBild("stern"),
    zeilen: [
      "Ausrüstung, Lager, Sets und Händler gibt es nicht mehr. Haustiere machen Pause, sie bleiben gespeichert.",
      "Als Ausgleich ist jedes Bauteil deines Mechs 1 Level gestiegen. Neue Baupläne für den Mech gibt es alle 10 Level und von Zeitalter-Bossen.",
      gesichert ? "Dein alter Spielstand ist unverändert im Browser gesichert." : "Der Browser-Speicher ist voll, darum konnte dein alter Stand nicht gesichert werden. Speichere ihn jetzt als Datei. Solange du unten nicht zustimmst, wird nichts gespeichert.",
    ],
    knoepfe: [
      { text: "Alten Stand als Datei speichern", aktion: () => altStandHerunterladen(130) },
      gesichert
        ? { text: "Weiter", zu: true, aktion: () => {} }
        : { text: "Ohne Sicherung weiterspielen", zu: true, aktion: () => ((speichernGesperrt = false), sichern()) },
    ],
  }));
}

function bauplanHinweis({ version, gesichert }, geld) {
  infoZeigen(() => ({
    titel: version === 148 ? "Neu: Alles kostet Geld" : "Neu: Baupläne und Raketen",
    bild: mechBild || grafik.symbolBild("stern"),
    zeilen: [
      ...(version === 148
        ? ["Fähigkeiten und Tech-Baum levelst du jetzt mit Geld. Sterne und Forschungspunkte gibt es nicht mehr.", "Der nächste Tech-Baum öffnet sich, wenn alle Knoten des vorigen auf 12/12 stehen. Was du schon erforscht hast, wirkt weiter."]
        : [
      "Jedes Bauteil braucht für jede Evo einen Bauplan. Mech-Baupläne gibt es sicher alle 10 Level und von neuen Zeitalter-Bossen.",
      "Im Tech-Baum schaltet ein Bauplan den Knoten frei, Geld levelt ihn. Fundort der Tech-Baupläne: " + bauplaene.quellenText("tech") + ".",
      "Fähigkeiten sind jetzt 12 Raketen und 12 Verbesserungen. Deine alten sind umgerechnet. Ziehen und Mergen gibt es nicht mehr, Geld levelt sie.",
      ]),
      geld ? "Für deine gesparten Punkte bekommst du " + zahl(geld) + " " + waehrung().name + "." : "",
      "Alles, was du schon hast, bleibt. " + (gesichert ? "Dein alter Spielstand ist unverändert im Browser gesichert." : "Der Browser-Speicher ist voll, darum konnte dein alter Stand nicht gesichert werden. Speichere ihn jetzt als Datei. Solange du unten nicht zustimmst, wird nichts gespeichert."),
    ],
    knoepfe: [
      gesichert
        ? { text: "Weiter", zu: true, aktion: () => {} }
        : { text: "Ohne Sicherung weiterspielen", zu: true, aktion: () => ((speichernGesperrt = false), sichern()) },
      { text: "Alten Stand als Datei speichern", aktion: () => altStandHerunterladen(version) },
    ],
  }));
}

function umbauHinweis() {
  infoZeigen(() => ({
    titel: "Neues Spiel: Version 51",
    bild: grafik.symbolBild("stern"),
    zeilen: [
      "Das Spiel ist umgebaut (Beute statt Schmiede, neue Helden, Gegner und Bosse). Darum startest du neu.",
      "Dein alter Spielstand ist im Browser gesichert. Tippe auf den Knopf, um ihn zusätzlich als Datei zu speichern.",
    ],
    knoepfe: [
      { text: "Alten Stand als Datei speichern", aktion: () => altStandHerunterladen(51) },
      { text: "Los geht's", zu: true, aktion: () => {} },
    ],
  }));
}

const fern = [];
const neuFragen = () =>
  allesLoeschen({
    fern, rangliste: !!ranglisteImProfil, el, zeigen: infoZeigen, offen: (b) => infoBauen === b && !$("info").hidden, schliessen: infoZu, neu: neuAnfangen, melden: kurzMeldung, mail: FEEDBACK_MAIL,
    mailen: () => (location.href = "mailto:" + FEEDBACK_MAIL + "?subject=" + encodeURIComponent(uebersetzt("12:21 Ranglisten-Eintrag löschen")) + "&body=" + encodeURIComponent("Bitte löscht meinen Eintrag in der Rangliste.\n\nMein Spielname: " + (stand.gemeinsam.figur.name || "") + "\nMeine Kampfkraft ungefähr: ")),
  });
function mitStartgeld(neu) {
  const z = daten.zeitalter.find((x) => x.id === neu.seiten.gut.zeitalter);
  if (z) neu.seiten.gut.waehrungen[z.waehrung.id] = 300;
  return neu;
}
function neuAnfangen() {
  if (!speicher.sichern(stand)) return kurzMeldung(KEIN_PLATZ);
  stand = mitStartgeld(speicher.neuerStand(daten.einstellungen.startZeitalter));
  loginGezeigt = 0;
  speichernGesperrt = false;
  letzterTick = Date.now();
  kampf.neuStarten();
  allesZeichnen();
  fensterSchliessen("menue");
  neuBeginnen();
  sichern();
}


const energieTakt = () => (daten.einstellungen.energie.alleSekunden * 1000) / (1 + teile.bonus("energieTempo"));
function energieSchritt(jetzt) {
  const e = daten.einstellungen.energie;
  const en = stand.gemeinsam.energie;
  const takt = energieTakt();
  en.letzter = Math.min(en.letzter, jetzt + e.max * takt);
  if (en.wert >= e.max) {
    en.letzter = jetzt;
    return;
  }
  const n = Math.floor((jetzt - en.letzter) / takt);
  if (n > 0) {
    en.wert = Math.min(e.max, en.wert + n);
    en.letzter += n * takt;
  }
}
const energieMinuten = () => daten.einstellungen.energie.minutenJePunkt;
const tempoRest = () => Math.max(0, ((stand.gemeinsam.energie.tempoBis || 0) - Date.now()) / 1000);
const spielTempo = () => Math.min(zeitreisen() ? 3 : 2, Math.max(1, Math.floor(Number(stand.gemeinsam.einstellungen.tempo)) || 1));
function tempoWechseln() {
  const t = spielTempo(), max = zeitreisen() ? 3 : 2;
  stand.gemeinsam.einstellungen.tempo = t >= max ? 1 : t + 1;
  if (t === 2 && max === 2) kurzMeldung("Tempo 3× gibt es ab der ersten Zeitreise.");
  kampfZeichnen();
  sichern();
}
const tempoDauer = () => (daten.einstellungen.energie.tempo.minuten * 60 + perma.wert("energieZeit")) * (1 + 0.05 * bunkerStufe(2));
function energieKnopf(restSek, anwenden) {
  const en = stand.gemeinsam.energie;
  const proPunkt = energieMinuten() * 60;
  const nutzen = Math.min(en.wert, Math.ceil(Math.max(0, restSek) / proPunkt));
  const gespart = Math.min(Math.max(0, restSek), nutzen * proPunkt);
  return {
    text: nutzen > 0 ? "⚡ " + nutzen + " Energie · −" + dauer(Math.ceil(gespart)) : "⚡ Keine Energie",
    aus: nutzen < 1 || !(restSek > 0),
    aktion: () => {
      en.wert -= nutzen;
      anwenden(gespart);
      kurzMeldung("⚡ " + dauer(Math.ceil(gespart)) + " gespart");
      anzeigeAktualisieren();
      sichern();
    },
  };
}
function schubStarten() {
  const e = daten.einstellungen.energie, en = stand.gemeinsam.energie;
  if (tempoRest() > 0 || en.wert < e.tempo.kosten) return;
  en.wert -= e.tempo.kosten;
  en.tempoBis = Date.now() + tempoDauer() * 1000;
  tagZaehlen("energie", 1);
  sichern();
}
function energieInfo() {
  infoZeigen(() => {
    const e = daten.einstellungen.energie;
    const en = stand.gemeinsam.energie;
    const naechste = en.wert >= e.max ? null : Math.max(0, Math.ceil((en.letzter + energieTakt() - Date.now()) / 1000));
    return {
      titel: "Energie " + en.wert + "/" + e.max,
      bild: grafik.symbolBild("blitz"),
      zeilen: [
        "Alle " + zahl(Math.round(energieTakt() / 6000) / 10) + " Minuten kommt 1 Energie dazu, höchstens " + e.max + ".",
        marken([[tempoRest() > 0 ? "Energie-Schub noch " + dauer(Math.ceil(tempoRest())) : "Energie-Schub lädt"], [naechste === null ? "voll" : "nächste in " + dauer(naechste)]]),
        "Der Energie-Schub startet von selbst, sobald genug Energie da ist (⚡ " + e.tempo.kosten + ").",
        "Energie-Schub: " + dauer(tempoDauer()) + " lang läuft der Kampf ×" + e.tempo.faktor + ", zusätzlich zum Tempo-Knopf oben rechts. Er wirkt nur, solange das Spiel offen ist, und die Zeit läuft auch in der Pause ab.",
      ],
    };
  });
}
function brutInfo(i) {
  infoZeigen(() => {
    const b = seite().tiere.brueten[i];
    if (!b) return null;
    const selten = daten.waffen.seltenheiten[b.ei.seltenheit] || daten.waffen.seltenheiten[0];
    const rest = Math.max(0, (b.fertigUm - Date.now()) / 1000);
    return {
      titel: "Ei im Nest",
      bild: grafik.eiBild(selten.farbe),
      zeilen: [marken([[selten.name, selten.farbe], ["⏱ " + dauer(Math.ceil(rest))]])],
      knoepfe: [energieKnopf(rest, (sek) => (b.fertigUm -= sek * 1000))],
    };
  });
}

const fortschrittZaehlen = () => fortschritt(!!seite().endbossBesiegt && !zeitreisen());
function fortschritt(boss) {
  const bosse = () => Math.floor(stand.gemeinsam.forschung.marke / 11), vorher = bosse();
  forschung.fortschritt(zeitalter().nummer, seite().kampf.stufe, boss);
  if (bosse() > vorher) planFund(bauplaene.boss(bosse() - vorher));
}
const zeitreisePunkte = () => Math.round(forschung.reise().punkte * (1 + tech.wert("zeitreise")));
const gegnerFaktor = (n = perma.durchlaeufe()) => {
  const z = daten.einstellungen.zeitreise;
  return Math.min(z.gegnerHoechstens, z.gegnerJeReise ** n);
};
const naechsterFaktor = () => gegnerFaktor(perma.durchlaeufe() + (forschung.reise().voll ? 1 : 0)) / gegnerFaktor();
function zeitreiseInfo() {
  infoZeigen(() => {
    const p = zeitreisePunkte();
    return {
      titel: "Zeitreise",
      bild: grafik.symbolBild("krone"),
      zeilen: [
        marken([["+" + p + " Perma-Punkte"], [naechsterFaktor() > 1 ? "Gegner ×" + naechsterFaktor().toFixed(2).replace(".", ",") : "Gegner gleich stark"], ["Zeitreise-Level " + perma.levelNach(forschung.reise().exp)]]),
        "Alles bleibt: Level, Geld, Upgrades, Fähigkeiten, Mech, Bunker, Mining, BTC-Handel, Bitcoin, Dungeons und alle Bäume.",
        "Deine Reise beginnt wieder in Zeitalter 1.",
        forschung.reise().voll ? "Du hast den Boss von Zeitalter 12 besiegt: volle Belohnung, und beim nächsten Mal gibt es sie noch einmal." : "Es lohnt sich am meisten nach dem Boss von Zeitalter 12. Erst danach zählt der ganze Weg noch einmal.",
        "Jedes Zeitreise-Level bringt 12 % mehr Geld und Bitcoin.",
      ],
      knoepfe: [{ text: "Zeitreise starten" + (p > 0 ? " · +" + p + " 👑" : ""), zu: true, aktion: zeitreiseMachen }],
    };
  });
}

function zeitreiseMachen() {
  if (!zeitreiseFrei()) return kurzMeldung("Die Zeitreise öffnet sich nach dem Boss von Zeitalter 12.");
  if (!speicher.sichern(stand)) return kurzMeldung(KEIN_PLATZ);
  sammelbuchPruefen();
  const nr = zeitalter().nummer, f = stand.gemeinsam.forschung;
  f.za = Math.max(f.za, nr);
  fortschrittZaehlen();
  ton.spielen("portal");
  kampf.kosmos(false);
  const p = zeitreisePunkte();
  perma.gutschreiben(p, forschung.reise());
  forschung.neueReise();
  zurueckAufAnfang(seite(), waehrung().id, daten.zeitalter[0]);
  letzterTick = Date.now();
  kampf.neuStarten();
  sichern();
  allesZeichnen();
  seiteSchliessen();
  zeitreiseErgebnis({ punkte: p, level: perma.reiseLevel() });
}

let permaReiter = 0;
const PERMA_BILD = {
  schaden: "tech-symbole/schaden", leben: "tech-symbole/leben", beute: "tech-symbole/beute", produktion: "tech-symbole/produktion", bossSchaden: "upgrade-symbole/bossjaeger", rabatt: "tech-symbole/rabatt",
  fruehStaerke: "upgrade-symbole/perma-startstaerke", zeitalterTempo: "upgrade-symbole/perma-zeitalter-tempo", energieZeit: "kleine-symbole/blitz", teilGlueck: "tech-symbole/setSelten", rechenleistung: "tech-symbole/rechenleistung", tradingGewinn: "tech-symbole/tradingGewinn",
};
const rigsOffen = () => !!seite().endbossBesiegt || perma.durchlaeufe() > 0;
function rigsVerdienen(jetzt) {
  if (!rigsOffen()) return;
  const menge = Rig.rigSchritt(stand.gemeinsam.rigs, jetzt, tech.wert("rechenleistung"));
  const b = seite().btc;
  b.menge += Math.max(0, Math.min(menge, daten.bitcoin.maxBtc - b.menge));
}
const GELD_BILD = (x, y) => `url(bilder/ui/geld-klein.webp) ${(x * 100) / 7}% ${(y * 100) / 7}%/800% 800% no-repeat`;
const RIG_BILD = [[0, 2], [0, 7], [1, 7], [1, 2], [2, 7], [2, 2], [3, 7], [3, 2], [4, 7], [4, 2], [5, 7], [5, 2], [7, 6]].map((x) => GELD_BILD(...x));
RIG_BILD.push("url(bilder/familie/mutter.webp) center/contain no-repeat", GELD_BILD(6, 3));
let gWahl = 0, gKarte = null;
function rigsZeichnen() {
  const da = seite().btc.menge, r = stand.gemeinsam.rigs, box = $("rigs-inhalt");
  $("rigs-btc").textContent = "₿ " + btc(da);
  $("rigs-fenster").querySelector(".hinweis").hidden = rigsOffen();
  if (!rigsOffen()) return (gKarte = null), box.replaceChildren(el("div", "tech-ast-name", "Noch gesperrt."));
  const was = (i) => (i < 12 ? "rig" : RIG_EXTRA[i - 12]), lv = (i) => (i < 12 ? r.stufen[i] : r[was(i)]), name = (i) => (i < 12 ? "Rig " + (i + 1) : ["Strom", "Familie", "Signal"][i - 12]);
  if (!gKarte) {
    const ab = el("div", "");
    ab.innerHTML = ausbauHtml("g", RIG_BILD.map((bild, i) => ({ name: name(i), bild })), "quadrat");
    const splitter = el("button", "reiter-knopf", "");
    splitter.id = "rig-splitter";
    splitter.addEventListener("click", () => {
      const r = stand.gemeinsam.rigs, heute = tagHeute(), preis = Rig.splitterPreis(r);
      if (r.splitterTag >= heute || preis > seite().btc.menge) return;
      seite().btc.menge -= preis;
      r.splitter++;
      r.splitterTag = heute;
      stand.gemeinsam.perma.punkte++;
      sichern();
      rigsZeichnen();
    });
    box.replaceChildren(el("div", "tech-ast-name", ""), ab, splitter);
    gKarte = ausbauKarte(ab.firstChild, {
      neu: rigsZeichnen,
      waehlen: (i) => (gWahl = i),
      kaufen() {
        const r = stand.gemeinsam.rigs, art = gWahl < 12 ? "rig" : RIG_EXTRA[gWahl - 12];
        if (Rig.preis(r, art, gWahl) === null) return kurzMeldung("Schon auf höchster Stufe");
        if (bauBelegt("rig")) return kurzMeldung("Erst fertig warten: noch " + restKurz(bauRest("rig")));
        const bezahlt = Rig.kaufen(r, seite().btc.menge, art, gWahl, (von) => wartenAlle.starten("rig", gWahl, von));
        if (bezahlt === null) return kurzMeldung("Zu wenig Bitcoin.");
        seite().btc.menge -= bezahlt;
        ton.spielen("kauf");
        sichern();
      },
    });
  }
  box.firstChild.textContent = "₿ " + btc(Rig.btcJeTag(r, tech.wert("rechenleistung"))) + " je Tag · Strom " + Math.round(Rig.stromAnteil(r) * 100) + " %";
  const i = gWahl, n = lv(i), preis = Rig.preis(r, was(i), i), voll = preis === null;
  const wert = (n) => (i < 12 ? "₿ " + btc(Rig.ertragJeTag(n)) : i === 12 ? Math.round(Rig.stromAnteil({ ...r, strom: n }) * 100) + " %" : "+" + (i === 13 ? 3 : 1) * n + " %");
  gKarte.zeigen({
    art: "rig", i, lauf: ausbauLauf("rig"), geld: da, wahl: i,
    kacheln: RIG_BILD.map((_, k) => { const p = Rig.preis(r, was(k), k); return { text: "Lv " + lv(k), fertig: p === null, up: p !== null && p <= da, zu: !lv(k) }; }),
    name: name(i), zeile: "Stufe " + n + "/" + (i < 12 ? Rig.MAX_STUFE : 12), balken: i < 12 ? (voll ? 12 : n % 12) : n, preis: voll ? 0 : preis, zeit: bauzeit(daten.einstellungen.bauzeit, n),
    wert: wert(n), nachher: voll ? "" : wert(n + 1), grund: voll ? "Fertig" : "", fehlt: "Dir fehlen ₿ " + btc(preis - da),
    info: i < 12 ? "Bitcoin je Tag" : ["So viel von ihrem Strom bekommen deine Rigs", "Je Stufe 3 % mehr Bitcoin, solange das Spiel zu ist, und 5 % mehr Zeitreise-Ertrag", "Je Stufe 1 % mehr Krit-Chance und 2 % mehr Feuerrate für den Mech"][i - 12],
  }, (p) => (p ? "₿ " + btc(p) : "Gratis"));
  const sp = Rig.splitterPreis(r), morgen = r.splitterTag >= tagHeute(), s = $("rig-splitter"), text = morgen ? "Perma-Splitter: morgen wieder" : "1 Perma-Punkt · ₿ " + btc(sp);
  if (s.dataset.t !== text) (s.dataset.t = text), (s.textContent = text);
  s.disabled = morgen;
  grau(s, !morgen && sp > da ? "Dir fehlen ₿ " + btc(sp - da) : "");
}

const handelWahl = { anteil: 0.5, hebel: 1, stopp: 0.1 };
const tagesErtrag = () => Rig.btcJeTag(stand.gemeinsam.rigs, tech.wert("rechenleistung"));
const btcJeGegner = () => (rigsOffen() ? 9e-8 * 2.6 ** (zeitalter().nummer - 1) : 0);
const btcBuchen = (menge) => {
  if (!Number.isFinite(menge)) return;
  const b = seite().btc;
  b.menge = Math.max(0, b.menge + Math.min(menge, daten.bitcoin.maxBtc - b.menge));
};
function handelTick(jetzt) {
  while (farm.positionen().length) farm.schliessen(0);
  if (!rigsOffen()) return;
  const h = stand.gemeinsam.handel, kurs = h.kurs, netto = h.netto;
  btcBuchen(Handel.handelSchritt(h, { jetzt, tag: tagHeute(jetzt), tagesErtrag: tagesErtrag(), bonus: tech.wert("tradingGewinn"), botFrei: perma.wert("tradingGewinn") > 0 }));
  if (!$("handel-fenster").hidden && (kurs !== h.kurs || netto !== h.netto)) handelZeichnen();
}
function handelZeichnen() {
  $("handel-btc").textContent = "₿ " + btc(seite().btc.menge);
  const box = $("handel-inhalt");
  box.replaceChildren();
  if (!rigsOffen()) return box.append(el("div", "tech-ast-name", "Noch gesperrt: erst den Boss von Zeitalter 12 besiegen."));
  const h = stand.gemeinsam.handel;
  const reihe = (liste, aktiv, text, wahl) => {
    const r = el("div", "kachel-raster drei");
    for (const x of liste) {
      const b = el("button", "reiter-knopf" + (x === aktiv ? " an" : ""), text(x));
      b.addEventListener("click", () => (wahl(x), sichern(), handelZeichnen()));
      r.append(b);
    }
    return r;
  };
  const tun = (text, fn) => {
    const b = el("button", "knopf", text);
    b.addEventListener("click", () => {
      const fehler = fn();
      if (fehler) return kurzMeldung(fehler);
      sichern();
      handelZeichnen();
    });
    return b;
  };
  const v = h.verlauf.length ? h.verlauf : [h.kurs], tief = Math.min(...v), hoch = Math.max(...v);
  const kerzen = el("div", "tech-ast-name", v.map((k) => "▁▂▃▄▅▆▇█"[Math.round(((k - tief) / (hoch - tief || 1)) * 7)]).join(""));
  box.append(el("div", "tech-ast-name", "Kurs " + h.kurs.toFixed(2).replace(".", ",") + " · Trades heute " + h.trades + "/" + Handel.MAX_TRADES), kerzen);
  if (h.trade) {
    const g = Handel.gewinn(h);
    box.append(
      el("div", "tech-ast-name", "Einsatz ₿ " + btc(h.trade.einsatz) + " · Hebel " + h.trade.hebel + "× · " + (g < 0 ? "−" : "+") + "₿ " + btc(Math.abs(g))),
      tun("Schließen", () => void btcBuchen(Handel.schliessen(h))),
    );
  } else {
    const einsatz = () => Math.min(seite().btc.menge, tagesErtrag() * handelWahl.anteil);
    box.append(el("div", "hinweis", "Einsatz: Anteil von dem, was deine Rigs an einem Tag verdienen (₿ " + btc(tagesErtrag()) + "), nicht von deinem ganzen Guthaben."));
    const ohneRig = !(tagesErtrag() > 0);
    box.append(
      reihe([0.25, 0.5, 1], handelWahl.anteil, (x) => x * 100 + " % Einsatz", (x) => (handelWahl.anteil = x)),
      reihe(Handel.HEBEL, handelWahl.hebel, (x) => "Hebel " + x + "×", (x) => (handelWahl.hebel = x)),
      reihe(Handel.STOPPS, handelWahl.stopp, (x) => "Stop −" + x * 100 + " %", (x) => (handelWahl.stopp = x)),
      tun(ohneRig ? "Erst ein Rig kaufen" : "Kaufen · ₿ " + btc(einsatz()), () => {
        const n = einsatz();
        const fehler = Handel.eroeffnen(h, n, handelWahl.hebel, handelWahl.stopp, tagesErtrag(), seite().btc.menge);
        if (!fehler) btcBuchen(-n);
        return fehler;
      }),
    );
    if (ohneRig) box.lastElementChild.disabled = true;
  }
  if (perma.wert("tradingGewinn") > 0)
    box.append(el("div", "tech-ast-name", "Auto-Bot (einmal am Tag)"), reihe(Object.keys(Handel.BOTS), h.bot, (x) => x, (x) => (h.bot = x)));
  else box.append(el("div", "tech-ast-name", "Auto-Bot: öffnet mit Stufe 1 „Trading“ im Perma-Baum."));
}

let pWahl = 0, pKarte = null;
function permaSeiteZeichnen() {
  $("perma-punkte").textContent = "👑 " + perma.punkte();
  const box = $("perma-inhalt"), knoten = perma.knoten();
  if (!pKarte) {
    const reiter = el("div", "kachel-raster sechs"), ab = el("div", "");
    for (let r = 0; r < perma.reiter(); r++) {
      const b = el("button", "reiter-knopf", String(r + 1));
      b.addEventListener("click", () => ((permaReiter = r), permaSeiteZeichnen()));
      reiter.append(b);
    }
    ab.innerHTML = ausbauHtml("p", knoten.map((k) => ({ name: k.name, bild: "center/contain no-repeat" })));
    ab.querySelectorAll(".ab-k > i").forEach((e, i) => (e.style.backgroundImage = G(PERMA_BILD[knoten[i].wirkung])));
    box.replaceChildren(el("div", "tech-ast-name", ""), reiter, ab);
    pKarte = ausbauKarte(ab.firstChild, {
      neu: permaSeiteZeichnen,
      waehlen: (i) => (pWahl = i),
      kaufen() {
        if (bauBelegt("perma")) return kurzMeldung("Erst fertig warten: noch " + restKurz(bauRest("perma")));
        const fehler = perma.kaufen(permaReiter, pWahl);
        if (fehler) return kurzMeldung(fehler);
        ton.spielen("kauf");
        sichern();
      },
    });
  }
  box.firstChild.textContent = perma.neustarts() + (perma.neustarts() === 1 ? " Zeitreise bisher" : " Zeitreisen bisher");
  [...box.children[1].children].forEach((b, r) => b.classList.toggle("an", r === permaReiter));
  const r = permaReiter, offen = perma.offen(r), k = knoten[pWahl], st = perma.stufe(r, pWahl), voll = st >= perma.max(), preis = perma.preis(r), da = perma.punkte();
  const je = k.voll / (perma.reiter() * perma.max()), wert = (n) => (k.wirkung === "energieZeit" ? "+" + je * n : (k.wirkung === "rabatt" ? "" : "+") + String(+(je * n * 100).toFixed(2)).replace(".", ",") + " %");
  pKarte.zeigen({
    art: "perma", i: [r, pWahl], lauf: ausbauLauf("perma"), geld: da, wahl: pWahl,
    kacheln: knoten.map((_, i) => { const n = perma.stufe(r, i); return { text: "Lv " + n, fertig: n >= perma.max(), zu: !offen, up: offen && n < perma.max() && da >= preis }; }),
    name: k.name, zeile: "Stufe " + st + "/" + perma.max(), balken: st, preis: voll ? 0 : preis, zeit: bauzeit(daten.einstellungen.bauzeit, st),
    wert: wert(st), nachher: voll ? "" : wert(st + 1), info: k.text, zusatz: offen ? "Bleibt für immer, auch nach jeder Zeitreise." : "Gesperrt: erst alle Knoten im Reiter davor auf 12 bringen.",
    grund: voll ? "Fertig" : offen ? "" : "🔒 Gesperrt", fehlt: fehlen(preis, da, false) + " Perma-Punkte",
  }, (p) => "👑 " + p);
}

function sammelbuchPruefen() {
  const sb = stand.gemeinsam.sammelbuch;
  const merk = (fach, key, rang) => {
    if (!(fach[key] >= rang)) fach[key] = rang;
  };
  const s = seite();
  for (const t of s.tiere.sammlung) merk(sb.tiere, t.id, t.seltenheit);
  for (const r of s.reittiere.sammlung) merk(sb.reittiere, r.id, r.seltenheit);
}
function sammelbuchZeichnen() {
  const sb = stand.gemeinsam.sammelbuch;
  const box = $("sammelbuch-inhalt");
  box.replaceChildren();
  const selten = (rang) => daten.waffen.seltenheiten[rang] || daten.waffen.seltenheiten[0];
  const abschnitt = (titel, eintraege) => {
    const gefunden = eintraege.filter((e) => e.rang !== undefined).length;
    box.append(el("h3", "", titel + " (" + gefunden + "/" + eintraege.length + ")"));
    const raster = el("div", "kachel-raster sammel-raster");
    for (const e of eintraege) {
      const da = e.rang !== undefined;
      raster.append(
        bildKachel({
          leer: !da,
          farbe: da ? selten(e.rang).farbe : "",
          bild: e.bild,
          titel: e.name,
          klick: () =>
            infoZeigen(() => ({
              titel: e.name,
              bild: e.bild,
              farbe: da ? selten(e.rang).farbe : "#cfd3da",
              zeilen: [da ? marken([["Beste: " + selten(e.rang).name, selten(e.rang).farbe], ["Zeitalter " + e.za]]) : "Noch nicht gefunden · Zeitalter " + e.za],
            })),
        })
      );
    }
    box.append(raster);
  };
  const za = (id) => zeitalterVon(id).nummer;
  abschnitt("Haustiere", daten.tiere.tiere.map((t) => ({ name: t.name, bild: grafik.tierBild(t.id), rang: sb.tiere[t.id], za: za(t.zeitalter) })));
  if (false) abschnitt("Reittiere", daten.reittiere.liste.map((t) => ({ name: t.name, bild: grafik.reittierBild(t.id), rang: sb.reittiere[t.id], za: za(t.zeitalter) })));
}


function effekteSetzen(wert) {
  window.EFFEKTE = ["voll", "aus"].includes(wert) ? wert : "sparsam";
  document.documentElement.dataset.effekte = window.EFFEKTE;
  for (const w of document.querySelectorAll(".effekt-wirt")) w.dataset.effekte = window.EFFEKTE;
  try {
    localStorage.setItem("the-game-effekte", window.EFFEKTE);
  } catch {}
  dispatchEvent(new Event("grafik"));
}
function grafikSetzen(teile) {
  window.GRAFIK = teile;
  for (const w of [document.documentElement, ...document.querySelectorAll(".effekt-wirt")]) teile.leuchten === false ? (w.dataset.leuchten = "aus") : delete w.dataset.leuchten;
  try {
    localStorage.setItem("the-game-grafik", JSON.stringify(teile));
  } catch {}
  dispatchEvent(new Event("grafik"));
}
grafikSetzen((() => {
  try {
    return JSON.parse(localStorage.getItem("the-game-grafik")) || {};
  } catch {
    return {};
  }
})());
effekteSetzen((() => {
  try {
    return localStorage.getItem("the-game-effekte");
  } catch {
    return null;
  }
})());

function wetterSetzen(wert) {
  window.WETTER_STUFE = ["keine", "wenig", "viel"].includes(wert) ? wert : "selten";
  try {
    localStorage.setItem("the-game-wetter", window.WETTER_STUFE);
  } catch {}
}
wetterSetzen((() => {
  try {
    return localStorage.getItem("the-game-wetter");
  } catch {
    return null;
  }
})());

function knoepfeVerbinden() {
  $("boss-knopf").addEventListener("click", bossTippen);
  $("chip-held").addEventListener("click", heldInfo);
  $("profil-speichern").addEventListener("click", profilSpeichern);
  $("menue-zu").addEventListener("click", seiteSchliessen);
  const menueTeil = (teil) => {
    for (const k of $("menue-reiter").children) k.classList.toggle("an", k.dataset.teil === teil), k.setAttribute("aria-pressed", k.dataset.teil === teil);
    for (const t of document.querySelectorAll("#menue .tafel")) t.hidden = (t.dataset.teil || "spiel") !== teil;
    $("menue").querySelector(".karte").scrollTop = 0;
  };
  $("menue-reiter").addEventListener("click", (e) => e.target.dataset.teil && menueTeil(e.target.dataset.teil));
  $("menue-speichern").addEventListener("click", () => (sichern(), kurzMeldung("Gespeichert")));
  $("menue-knopf").addEventListener("click", () => (offeneGruppe === "menue" ? seiteSchliessen() : seiteOeffnen("menue")));
  $("chip-geld").addEventListener("click", geldInfo);
  $("chip-zeit").addEventListener("click", zeitalterInfo);
  $("info-zu").addEventListener("click", infoZu);
  $("info").addEventListener("click", (e) => {
    if (e.target === $("info")) infoZu();
  });
  $("zaehler-btc").addEventListener("click", () => seiteOeffnen("geld", "mining-fenster"));
  $("tier-mergen").addEventListener("click", () => {
    const n = tiere.allesMergen();
    kurzMeldung(n + " Mal gemergt.");
    kampf.neuStarten();
    tiereZeichnen();
    sichern();
  });
  $("reittier-mergen").addEventListener("click", () => {
    const n = reittiere.allesMergen();
    kurzMeldung(n + " Mal gemergt.");
    reittierAnzeigen();
    reittiereZeichnen();
    sichern();
  });
  $("ziele-knopf").addEventListener("click", aufgabenZeigen);
  $("export-datei").addEventListener("click", exportDatei);
  $("export-text").addEventListener("click", exportText);
  $("import-knopf").addEventListener("click", () => importieren($("import-text").value));
  $("import-datei").addEventListener("change", async (e) => {
    const datei = e.target.files[0];
    if (datei) importieren(await datei.text());
    e.target.value = "";
  });
  $("neu-anfangen").addEventListener("click", neuFragen);
  $("beute-zu").addEventListener("click", () => {
    $("beute-streifen").hidden = true;
    seiteSchliessen();
  });
  const effekteWahl = $("effekte-wahl");
  effekteWahl.value = window.EFFEKTE;
  const grafikTeile = [...document.querySelectorAll("[data-grafik]")];
  const grafikZeigen = () => {
    for (const k of grafikTeile) (k.checked = window.EFFEKTE !== "aus" && window.GRAFIK[k.dataset.grafik] !== false), (k.disabled = window.EFFEKTE === "aus");
  };
  effekteWahl.addEventListener("change", () => (effekteSetzen(effekteWahl.value), grafikZeigen()));
  for (const k of grafikTeile) k.addEventListener("change", () => grafikSetzen({ ...window.GRAFIK, [k.dataset.grafik]: k.checked }));
  grafikZeigen();
  $("bewegung-hinweis").hidden = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("pilot-wahl").addEventListener("change", (e) => (pilotWaehlen(e.target.value), allesZeichnen()));
  const spracheWahl = $("sprache-wahl");
  spracheWahl.value = sprache;
  spracheWahl.addEventListener("change", () => {
    sichern();
    spracheMerken(spracheWahl.value);
    location.reload();
  });
  const wetterWahl = $("wetter-wahl");
  wetterWahl.value = window.WETTER_STUFE;
  wetterWahl.addEventListener("change", () => wetterSetzen(wetterWahl.value));
  const leuchtWahl = $("leuchten-wahl");
  const leuchtenZeigen = () => {
    const alles = stand.gemeinsam.einstellungen.leuchten !== false;
    leuchtWahl.value = alles ? "alles" : "knopf";
    document.documentElement.style.setProperty("--leuchten", alles ? "block" : "none");
  };
  leuchtWahl.addEventListener("change", () => {
    stand.gemeinsam.einstellungen.leuchten = leuchtWahl.value === "alles";
    sichern();
    leuchtenZeigen();
    lookAnwenden(look());
  });
  leuchtenZeigen();
  const MARKEN = { weiss: "#fff", gruen: "#39d353", gelb: "#ffe14d", cyan: "#2ee6ff", pink: "#ff4fd8", orange: "#ff9a1f", rot: "#ff3b30" };
  for (const [id, feld, css, standard] of [["marke-geht", "markeGeht", "--marke-geht", "weiss"], ["marke-fertig", "markeFertig", "--marke-fertig", "gruen"]]) {
    const w = $(id);
    const setzen = (n) => {
      w.value = Object.hasOwn(MARKEN, n) ? n : standard;
      document.documentElement.style.setProperty(css, MARKEN[w.value]);
    };
    w.addEventListener("change", () => {
      stand.gemeinsam.einstellungen[feld] = w.value;
      sichern();
      setzen(w.value);
    });
    setzen(stand.gemeinsam.einstellungen[feld]);
  }
  const arena = arenaSeite({
    fach: () => (stand.gemeinsam.boss ??= {}),
    sichern,
    jetzt: () => wahreZeit(Date.now()),
    zahl,
    kampf: eventStarten,
    el,
    titel: titelName,
    online: bossDienst({ rufen: (...a) => (serverRufen ? serverRufen(...a) : Promise.resolve(null)) }),
    dabei: () => !!ranglisteDabei() && !istProbe(),
    rufen: (...a) => (serverRufen ? serverRufen(...a) : Promise.resolve(null)),
    name: () => stand.gemeinsam.figur.name || "Du",
    bereit: () => !(eventKampf || kammerOffen || kampf.imDungeon()),
    rangliste: () => (($("arena-fenster").hidden = true), $("kampf-rang").click()),
    preis: {
      geholt: () => (stand.gemeinsam.preise ??= {}),
      preise: () => daten.einstellungen.preise,
      bilder: (o) => [
        o.geld && [grafik.waehrungBild(zeitalter()), o.geld / 60 + " Std.", waehrung().name],
        o.plaene && [grafik.bauplanBild("mech"), String(o.plaene), "Baupläne"],
        o.schluessel && [grafik.symbolBild("schluessel"), String(o.schluessel), "Schlüssel"],
      ].filter(Boolean),
      geben: (offen) => lohnGeben(lohnRechnen(preisSumme(offen, dungeons.schluesselPlatz(), daten.einstellungen.login.ersatzGeld), true), "Wochen-Preise: "),
    },
  });
  $("event-aufgeben").addEventListener("click", () => eventEnde(true));
  kistenZeichnen = kistenSeite($("kisten-inhalt"), {
    kisten,
    seltenheiten: () => daten.waffen.seltenheiten,
    guthaben,
    zahl,
    lauf: () => ausbauLauf("kiste"),
    bauzeit: (lv) => bauzeit(daten.einstellungen.bauzeit, lv),
    meldung: kurzMeldung,
    sichern,
    geoeffnet: (x) => {
      const w = WIRKUNGEN[x.w];
      if (w.id === "leben") kampf.lebenMal(1 + kisten.wert("leben"));
      kisteAuf(x).then(() => {
        ton.spielen("jackpot");
        kurzMeldung(w.name + " " + wirkungText(x) + " für 10 Minuten");
      });
    },
  });
  $("kampf-kiste").addEventListener("click", () => (fensterZeigen("kisten-fenster"), kistenZeichnen()));
  $("kampf-event").addEventListener("click", () => arena.oeffnen());
  const zahlenSchalter = $("zahlen-schalter");
  zahlenSchalter.checked = stand.gemeinsam.einstellungen.schadenszahlen !== false;
  zahlenSchalter.addEventListener("change", () => {
    stand.gemeinsam.einstellungen.schadenszahlen = zahlenSchalter.checked;
    sichern();
  });
  const probe = $("leben-probe");
  for (const [id, key, farben, css] of [["leben-schrift", "lebenSchrift", LEBEN_SCHRIFT, "--s"], ["leben-fluessig", "lebenFarbe", LEBEN_FLUESSIG, "--f"]]) {
    const knoepfe = farben.map(([name, f]) => {
      const k = el("button", "farbknopf", name);
      k.type = "button";
      k.style.setProperty("--c", f);
      k.addEventListener("click", () => {
        stand.gemeinsam.einstellungen[key] = f;
        sichern();
        zeigen();
      });
      return k;
    });
    const zeigen = () => {
      const f = lebenFarbe(stand.gemeinsam.einstellungen[key], farben);
      probe.style.setProperty(css, f);
      knoepfe.forEach((k, i) => k.setAttribute("aria-pressed", farben[i][1] === f));
    };
    $(id).append(...knoepfe);
    zeigen();
  }
  const [schilder, seiten, schriften] = [["schild", SCHILDER.map((s) => [s.name, s.fleck])], ["schildUm", [["Normal"], ["Umgedreht"]]], ["schildSchrift", SCHILD_SCHRIFT.map((s) => [s.name, s.farbe])]].map(([key, farben]) => farben.map(([name, fleck], i) => {
    const k = el("button", "farbknopf", name);
    k.type = "button";
    if (fleck) k.style.setProperty("--c", fleck);
    k.addEventListener("click", () => {
      stand.gemeinsam.einstellungen[key] = i;
      sichern();
      schildZeigen();
      lookAnwenden(look());
    });
    return k;
  }));
  let druck = null;
  const loslassen = () => (druck?.classList.remove("druck"), (druck = null));
  document.addEventListener("pointerdown", (e) => {
    loslassen();
    druck = e.composedPath()[0].closest?.(".ab-bau, #bauen, #mbauen, #schild-probe");
    druck?.classList.add("druck");
  }, true);
  for (const art of ["pointerup", "pointercancel"]) document.addEventListener(art, loslassen, true);
  const schildZeigen = () => {
    const e = stand.gemeinsam.einstellungen, n = schildWahl(e.schild), um = e.schildUm === 1, s = schriftWahl(e.schildSchrift, n, um), teile = schildTeile(n, um), stil = document.documentElement.style;
    stil.setProperty("--schild-wart", "0s");
    setTimeout(() => stil.removeProperty("--schild-wart"), 100);
    for (const [k, w] of [["--schild", (n || um) && `url("${new URL(`bilder/look/schild-${String(n).padStart(2, "0")}${um ? "-um" : ""}.webp`, document.baseURI)}")`], ["--schild-ton", SCHILD_SCHRIFT[s].farbe || teile.schrift], ["--schild-flaeche", teile.flaeche]]) w ? stil.setProperty(k, w) : stil.removeProperty(k);
    seiten.forEach((k, i) => (k.setAttribute("aria-pressed", i === +um), k.style.setProperty("--c", schildTeile(n, !!i).fleck)));
    schilder.forEach((k, i) => k.style.setProperty("--c", schildTeile(i, um).fleck));
    schilder.forEach((k, i) => k.setAttribute("aria-pressed", i === n));
    schriften.forEach((k, i) => (k.setAttribute("aria-pressed", i === s), (k.disabled = !schriftGeht(i, n, um))));
    schriften[0].style.setProperty("--c", teile.schrift);
  };
  $("schild-farbe").append(...schilder);
  $("schild-um").append(...seiten);
  $("schild-schrift").append(...schriften);
  schildZeigen();
  $("login-knopf").addEventListener("click", loginZeigen);
  $("ton-knopf").addEventListener("click", () => tonAendern({ aus: !tonEinst().aus }));
  $("ton-aus").addEventListener("change", (e) => tonAendern({ aus: e.target.checked }));
  for (const k of ["fx", "musik"]) {
    $("ton-" + k).addEventListener("input", (e) => tonAendern({ [k]: +e.target.value }));
    $("ton-" + k + "-an").addEventListener("change", (e) => tonAendern({ [k + "Aus"]: !e.target.checked }));
  }
  $("ton-fx").addEventListener("change", () => ton.spielen("fund"));
  $("vibration").addEventListener("change", (e) => tonAendern({ vibration: e.target.checked }));
  tonZeichnen();
  $("geschichte-zu").addEventListener("click", () => geschichteZeigen(GESCHICHTE.length));
  $("einfuehrung-zu").addEventListener("click", () => (einstiegId ? einfuehrungSetzen(4) : ((vaterStill = true), einfuehrungSchritt())));
  $("einfuehrung-weiter").addEventListener("click", () => einstiegErledigt(einstiegId));
  $("einstieg-knopf").addEventListener("click", einstiegNeu);
  $("auto-kaufen").addEventListener("click", () => autoSchalten("reihe"));
  $("auto-stark").addEventListener("click", () => autoSchalten("stark"));
  haltenEinrichten($("upgrades"));
  autoZeichnen();
  $("profil-statistik").addEventListener("click", statistikZeigen);
  $("profil-erfolge").addEventListener("click", erfolgeZeigen);
  $("statistik-knopf").addEventListener("click", statistikZeigen);
  ranglisteStarten();
  onlineStarten();
  meldungenStarten();
  $("erfolge-knopf").addEventListener("click", erfolgeZeigen);
  neuListe(document.querySelector("#menue .karte"), () => ({ evo: bauteile.evo(), za: zeitalter().nummer }));
  $("menue-reiter").firstElementChild.click();
  let karten = {};
  json("data/karten.json").then((k) => (karten = k)).catch(() => {});
  kartenGeladen = () => !!karten[1];
  kartenQuelle((nr) => karten[nr] || []);
  $("neuigkeiten-knopf").addEventListener("click", neuigkeitenZeigen);
  $("geschichte-knopf").addEventListener("click", () => geschichteZeigen());
  $("feedback-knopf").addEventListener("click", feedbackZeigen);
  $("recht-knopf").hidden = !rechtBereit();
  $("recht-knopf").addEventListener("click", () => infoZeigen(() => ({ titel: "Impressum & Datenschutz", zeilen: rechtText(VERANTWORTLICH, ONLINE_FREI), knoepfe: [{ text: "Schließen", still: true, zu: true, aktion: () => {} }] })));
  $("syndikat-knopf").addEventListener("click", syndikatZeigen);
  $("login-holen").addEventListener("click", loginHolen);
  $("login-zu").addEventListener("click", () => ($("login").hidden = true));
  $("zurueck-knopf").addEventListener("click", () => (($("zurueck").hidden = true), willkommenFilm()));
  $("zurueck-film").addEventListener("playing", (e) => e.target.classList.add("an"));
  const filmWeiter = () => !$("zurueck").hidden && $("zurueck-film").paused && willkommenFilm();
  document.addEventListener("pointerup", filmWeiter);
  document.addEventListener("visibilitychange", filmWeiter);
  $("version").textContent = daten.neuigkeiten[0].name;
  $("sicherung-knopf").addEventListener("click", () => sicherungInfo());
  $("energie-chip").addEventListener("click", () => {
    energieInfo();
    einstiegErledigt("energie");
  });
  $("aufstieg-balken").addEventListener("click", bossTippen);
  for (const knopf of document.querySelectorAll("[data-schliessen]")) {
    knopf.addEventListener("click", () => fensterSchliessen(knopf.dataset.schliessen));
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) sichern();
    else tick(), versionBeiRueckkehr();
  });
  window.addEventListener("pagehide", sichern);
  speicherWache();
}

function upgradeBaenderUebernehmen() {
  for (const seiteStand of Object.values(stand.seiten)) {
    if (!seiteStand || !seiteStand.upgrades) continue;
    if (!daten.zeitalter.some((z) => z.id === seiteStand.zeitalter)) seiteStand.zeitalter = daten.zeitalter[stand.gemeinsam.forschung.za - 1].id;
    geldUmstellen(seiteStand, daten.zeitalter);
    abwehrErstatten(seiteStand, (daten.zeitalter.find((z) => z.id === seiteStand.zeitalter) || daten.zeitalter[0]).waehrung.id);
    if (seiteStand.upgrades._baender === 2) continue;
    const alt = seiteStand.upgrades._baender === 1;
    const nr = (daten.zeitalter.find((z) => z.id === seiteStand.zeitalter) || daten.zeitalter[0]).nummer;
    for (const u of daten.upgrades) {
      if (u.zeitalter) continue;
      const ab = u.abZeitalter || 1;
      const vorher = Math.round((seiteStand.upgrades[u.id] || 0) / 10);
      seiteStand.upgrades[u.id] = alt ? vorher : vorher + (nr > ab ? u.maxStufe * (nr - ab) : 0);
    }
    seiteStand.upgrades._baender = 2;
  }
}

const istProbe = () => !!stand.gemeinsam.probe || speichernGesperrt;

let onlineErsetzt = () => {};
let onlineSicherung = null;
function onlineStarten() {
  if (!ablage) return;
  const zu = () => istProbe() || woanders;
  const dienst = onlineDienst({ stand: () => stand, zu, uebernehmen: (neu) => importUebernehmen({ stand: neu }) === true });
  if (!dienst.aktiv) return;
  const konto = kontoDienst({ zu });
  onlineErsetzt = dienst.ersetzt;
  onlineSicherung = dienst;
  fern.push({ name: "Online-Stand", da: () => !!dienst.daten().code, loeschen: () => allesOnlineLoeschen(dienst, konto) });
  const box = el("div", "online-teil");
  $("import-klappe").after(box);
  const { zeigen, vonSelbst } = onlineSeite({ box, dienst, konto, el, stand: () => stand, zu, nummer: (id) => (daten.zeitalter.find((z) => z.id === id) || {}).nummer, melden: kurzMeldung, zahl, warten: () => !!$("intro") });
  $("menue-knopf").addEventListener("click", () => zeigen());
  setTimeout(vonSelbst, 8000);
  setInterval(() => document.hidden || vonSelbst(), 10 * 60 * 1000);
  document.addEventListener("visibilitychange", () => document.hidden && vonSelbst());
}

function meldungenStarten() {
  if (!ablage) return;
  const zu = () => istProbe() || woanders;
  const liste = () => [
    ...Object.values(laeufe()).map((a) => [a.rest, AUSBAU_NAME[a.art]]),
    ...Object.entries(bauLauf()).map(([id, rest]) => [rest, upgradeName(daten.upgrades.find((u) => u.id === id) || { name: "Waffe und Werte" })]),
    ...(kisten.laeuft() ? [[kisten.laeuft().rest, "Kiste"]] : []),
    ...Object.values(stand.gemeinsam.tech?.laeuft || {}).filter(Boolean).map((l) => [(l.bis - Date.now()) / 1000, "Forschung"]),
  ];
  const dienst = meldungenDienst({ liste, zu, t: uebersetzt });
  if (!dienst.aktiv) return;
  fern.push({ name: "Meldungen", da: dienst.an, loeschen: dienst.ausschalten });
  const box = el("section", "tafel");
  box.dataset.teil = "ton";
  document.querySelector('#menue section[data-teil="ton"]').after(box);
  const zeigen = meldungenSeite({ box, dienst, el, zu });
  $("menue-knopf").addEventListener("click", () => zeigen());
  document.addEventListener("visibilitychange", () => (document.hidden ? dienst.verlassen() : dienst.zurueck()));
  dienst.zurueck();
}

function ranglisteStarten() {
  if (!ablage) return;
  const spiel = () => (/^[0-9a-f]{32}$/.test(stand.gemeinsam.spiel) ? stand.gemeinsam.spiel : (stand.gemeinsam.spiel = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("")));
  const spieler = () => ({ power: staerke(), avatar: stand.gemeinsam.figur.avatar || bauteile.evo(), titel: stand.gemeinsam.figur.titel, fahne: stand.gemeinsam.figur.fahne, spiel: spiel(), probe: istProbe() });
  const dienst = ranglisteDienst({ spieler });
  if (!dienst.aktiv) return;
  const fig = () => stand.gemeinsam.figur, alt = dienst.daten();
  if (alt.ja && !fig().name) (fig().name = alt.name), (fig().avatar = avatarErlaubt(alt.avatar || 0));
  const teile = { dienst, el, zahl, spieler, evo: () => bauteile.evo(), name: () => fig().name, avatar: () => fig().avatar, titel: titelName, online: () => onlineSicherung };
  spiel();
  const zeigen = ranglisteSeite({ fahne: () => stand.gemeinsam.figur.fahne, ...teile, box: $("rangliste-inhalt"), profil: () => (fensterSchliessen("rangliste-fenster"), heldInfo(), ($("profil-rangliste-titel").open = true), $("profil-rangliste-titel").scrollIntoView()) });
  ranglisteImProfil = ranglisteSeite({ fahne: () => stand.gemeinsam.figur.fahne, ...teile, box: $("profil-rangliste") });
  ranglisteDabei = () => dienst.daten().ja;
  serverRufen = dienst.rufen;
  serverOffen = dienst.offen;
  if (EVENTS_FREI.nachrichten) {
    const holen = () => document.hidden || istProbe() || !(ranglisteDabei() || onlineSicherung?.daten().code) || nachrichtenLaden();
    setTimeout(holen, 12000);
    setInterval(holen, 60 * 60 * 1000);
  }
  fern.push({ name: "Ranglisten-Eintrag", da: () => !!dienst.daten().ja, loeschen: dienst.loeschen });
  ranglisteAendern = () => dienst.beitreten(fig().name, fig().avatar || bauteile.evo()).catch(() => {}).then(() => ranglisteImProfil());
  $("profil-rangliste-titel").hidden = false;
  $("rangliste-knopf").hidden = false;
  for (const id of ["rangliste-knopf", "kampf-rang"]) $(id).addEventListener("click", () => (fensterZeigen("rangliste-fenster"), zeigen()));
  $("kampf-rang").hidden = false;
  const senden = () => document.hidden || dienst.senden().catch(() => {});
  setTimeout(senden, 5000);
  setInterval(senden, 10 * 60 * 1000);
}

function ladeFehler(fehler) {
  const neu = el("button", "knopf", "Neu laden");
  neu.addEventListener("click", () => location.reload());
  $("lade-fehler").replaceChildren("Das Spiel konnte nicht geladen werden: " + fehler.message, neu);
  $("lade-fehler").hidden = false;
}

async function start() {
  versionPruefen();
  buehneStarten($("szene"), (b) => {
    b.KLANG = (name) => ton.spielen(name);
    mechBildFuer = 0;
  });
  try {
    daten = geldDaten(await datenLaden());
  } catch (fehler) {
    return ladeFehler(fehler);
  }
  fenster.nehmen();
  testEnde(ablage, daten.zeitalter);
  stand = speicher.laden() || mitStartgeld(speicher.neuerStand(daten.einstellungen.startZeitalter));
  const altErsetzt = speicher.altWurdeGesichert();
  const unlesbar = speicher.unlesbarerStand();
  const mechUmbau = speicher.mechUmbau(), bauplanUmbau = speicher.bauplanUmbau();
  if ([mechUmbau, bauplanUmbau].some((u) => u && !u.gesichert)) speichernGesperrt = true;
  if (unlesbar && !unlesbar.gesichert) speichernGesperrt = true;
  upgradeBaenderUebernehmen();
  letzterTick = stand.zuletztGespeichert;
  bauteile = bauteilSystem({ stand: () => stand.gemeinsam.mech, guthaben, bezahlen, rabatt: () => tech.wert("rabatt"), plaene: () => stand.gemeinsam.bauplaene.mech, muniPlaene: () => bauplaene.munition(), ...wartenAlle });
  erfolge = erfolgeSystem({
    stand: () => stand.gemeinsam.erfolge,
    daten: () => daten.einstellungen.erfolge,
    wert: (id) => {
      const g = stand.gemeinsam, summe = (l) => l.reduce((a, b) => a + b, 0);
      if (id === "tech") return summe(g.forschung.stufen.flat());
      if (id === "plaene") return bauplaene.mech() + bauplaene.tech();
      if (id === "drohne") return g.drohne.stufe - 1;
      if (id === "bauteile") return mechLevel(g.mech);
      if (id === "raketen") return summe(((seite().faehigkeiten.raketen || {}).stufe || []).map((n) => n + 1));
      if (id === "munition") return summe(g.mech.muni) - 12;
      if (id === "zeitreisen") return perma.mitPunkten();
      return g.statistik[id];
    },
  });
  sammelDrohne = drohnenSystem({ stand: () => stand.gemeinsam.drohne, daten: () => daten.einstellungen.drohne, kosten: (l, evo) => bauteile.basisKosten(l, evo), plaene: () => bauplaene.drohnen(), bezahlen, ...warten("drohne") });
  zielDrohne = zielSystem({ stand: () => stand.gemeinsam.ziel2, schildDa: () => schild.hatPlan(), schildStufe: () => schild.stufe(), kosten: (n) => 2 * daten.einstellungen.tech.kosten[n - 1], bezahlen, ...warten("ziel") });
  schild = schildSystem({ stufe: () => stand.gemeinsam.schild, setzen: (n) => (stand.gemeinsam.schild = n), daten: () => daten.einstellungen.schild, schneller: () => zielDrohne.schild(), hoechstes: () => hoechstes(), guthaben, bezahlen, ...warten("schild") });
  lookAnwenden(look());
  kisten = kistenSystem({ stand: () => stand.gemeinsam.kisten, kosten: () => daten.einstellungen.tech.kosten, bezahlen, ...wartenAlle });
  kampf = kampfSystem({
    zeitreisen,
    schild: () => schild.werte(),
    beuteMal: () => 1 + sammelDrohne.beute(),
    heute: () => tagNummer(uhrSicher(uhr(), Date.now())),
    ziel: () => zielDrohne,
    seite,
    seitenName: () => stand.aktiveSeite,
    gegnerDaten,
    schaden: () => schaden() * (1 + kisteWert("schaden")),
    maxLeben: () => maxLeben() * (1 + kisteWert("leben")),
    bossKraft: () => schaden() * (1 + angriffsTempo()) * (1 + kampfWerte().krit * (1 + kampfWerte().kritSchaden)),
    schlagZeit: () => daten.einstellungen.kampf.sekundenProSchlag,
    gegnerFaktor,
    ertrag: () => perma.ertrag(),
    einstellungen: () => daten.einstellungen,
    lauf: () => daten.einstellungen.kampf.lauf,
    tempo: kampfTempo,
    ueberLaden,
    heiss: (lohnt) => {
      if (!neuAn("ueberladung")) return 1;
      if (lohnt && ueberZuenden() && ueberErstesMal()) kurzMeldung("Überladung! 6 Sekunden lang schießen deine Waffen doppelt so schnell. Sie zündet von selbst.");
      return ueberStand().heiss ? 2 : 1;
    },
    kampfWerte: () => kampfMit(kampfWerte(), kisteWert),
    wellen: () => daten.einstellungen.kampf.wellen,
    gutschreiben: (m) => gutschreiben(m * eventMal() * beuteBonus() * tempoFaktor() * (1 + kisteWert("geld"))),
    schutz: () => (1 - bauteile.anteil(3)) * (1 - summe("panzer")) * (1 - kisteWert("ruestung")),
    bossRegeln: () => daten.einstellungen.kampf.boss,
    bossSchaden: () => (1 + kisteWert("boss")) * (1 + bossPlus()) - 1,
    zeitalterNummer: () => zeitalter().nummer,
    xpGeben,
    ereignis: kampfEreignis,
    trank: () => daten.dungeons.heiltrank,
    faehigkeiten: () => faehigkeiten,
    hinweis: (text) => imKampf() && $("bunker-fenster").hidden && kampfHinweis(text),
    tierAngriff: () => {
      const k = frei("tiere") && tiere.werte(tiere.finde(seite().tiere.kaempfer));
      if (!k) return null;
      const a = daten.tiere.tierAngriff;
      return { alle: a.alle, schaden: k.schaden * (a.grund + a.jeStern * k.sterne) * (1 + tech.wert("schaden")) };
    },
  });
  tech = techSystem({
    daten: () => daten.tech,
    techStand: () => stand.gemeinsam.tech,
    zeitalterNummer: hoechstes,
    systemOffen: (name) =>
      name === "immer" ||
      (name === "dungeons" && frei("dungeons")) ||
      (name === "farm" && frei("trading")),
  });
  perma = permaSystem({ daten: () => daten.perma, permaStand: () => stand.gemeinsam.perma, ...wartenAlle });
  bauplaene = bauplanSystem({
    daten: () => daten.einstellungen.bauplaene,
    stand: () => stand.gemeinsam.bauplaene,
    zeitalter: hoechstes,
    dungeonsOffen: () => frei("dungeons"),
    bauplanMal: () => bauplanMal(),
    baum: () => forschung.baum(),
    geldJeMinute: () => 60 * einkommen(),
    geldGeben: (n) => gutschreiben(n),
    skills: { suche: (za) => faehigkeiten.suche(za), alleDa: () => faehigkeiten.alleDa(), bauplan: (i) => faehigkeiten.bauplan(i) },
    teile: { suche: (za) => teile.suche(za), alleDa: () => teile.alleDa(), bauplan: (id) => teile.bauplan(id), bonus: (w) => teile.bonus(w) },
  });
  bauplaene.mechSchritt(hoechstes(), 1);
  forschung = forschungSystem({ hoechstes: () => hoechstes(), stand: () => stand.gemeinsam.forschung, hatPlan: bauplaene.hatTech, kosten: (z) => daten.einstellungen.tech.start[z], guthaben, bezahlen, ...warten("tech") });
  const techWert = tech.wert;
  bunker = bunkerSystem({ stand: () => stand.gemeinsam.bunker, wehr: () => stand.gemeinsam.wehr, hoechstes: () => hoechstes(), kosten: (s) => daten.einstellungen.tech.kosten[s], bezahlen, ...wartenAlle });
  teile = teileSystem({ daten: () => daten, stand: () => stand, guthaben, bezahlen, ...wartenAlle });
  const bunkerWert = { tradingGewinn: () => 0.02 * bunkerStufe(8), rechenleistung: () => 0.02 * bunkerStufe(9), teilGlueck: () => 0.083 * bunkerStufe(12) };
  tech.wert = (id) => techWert(id) + forschung.wert(id) + perma.wert(id) + teile.bonus(id) + (bunkerWert[id]?.() || 0) + (rigBonus[id]?.() || 0);
  const rigBonus = { fernKrit: () => Rig.boni(stand.gemeinsam.rigs).krit, feuerrate: () => Rig.boni(stand.gemeinsam.rigs).feuerrate };
  const reiseErtrag = perma.ertrag;
  perma.ertrag = () => reiseErtrag() * (1 + Rig.boni(stand.gemeinsam.rigs).zeitreise);
  haushalt = haushaltSystem({
    tagesEinkommen: () => 86400 * einkommen(),
    daten: () => daten.haushaltIn(hoechstes()),
    seite,
    zeitalterId: () => daten.zeitalter[hoechstes() - 1].id,
    ertrag: () => perma.ertrag(),
    tech: (id) => tech.wert(id),
    guthaben,
    gutschreiben,
    bezahlen,
    aussehen: () => stand.gemeinsam.figur.aussehen,
    ...wartenAlle,
    offen: frei,
  });
  farm = farmSystem({
    tagesEinkommen: () => 86400 * einkommen(),
    daten: () => daten.farmIn(hoechstes()),
    seite,
    zeitalterNummer: hoechstes,
    endspiel: () => rigsOffen(),
    ertrag: () => perma.ertrag() * (1 + erfolge.bonus("btc")),
    tech: (id) => tech.wert(id),
    jetzt: () => Date.now(),
    guthaben,
    bezahlen,
    ...wartenAlle,
    gutschreiben,
    btcOffen: () => frei("bitcoin"),
    eventStunden: (von, bis) => eventSekunden(von, bis) / 3600,
    btcVerteilt: () => seite().btc.menge,
    maxBtc: () => daten.bitcoin.maxBtc,
    btcGeben: (menge) => {
      const b = seite().btc;
      b.menge += Math.max(0, Math.min(menge, daten.bitcoin.maxBtc - b.menge));
    },
  });
  const seitenApi = {
    zahlRuhig,
    raketenBild: () => grafik.faehigkeitBild(faehigkeiten.werte(0)),
    raketenPlatz,
    bauteile, bauplaene, drohne: sammelDrohne, forschung, haushalt, farm, teile, zahl, btc, guthaben, frei, zeitreisen, zeitreiseFrei,
    abZeitalter: (name) => daten.einstellungen.freischalten[name].zeitalter,
    zeitalterNummer: hoechstes,
    geldBild: () => grafik.waehrungBild(zeitalter()),
    zeitalterName: (nr) => daten.zeitalter[nr - 1].name,
    stand: () => seite().haushalt,
    farbe: (q) => daten.waffen.seltenheiten[q].farbe,
    qualitaet: (q) => daten.waffen.seltenheiten[q].name,
    permaPunkte: () => perma.punkte(),
    neuePunkte: zeitreisePunkte,
    gegnerFaktor: naechsterFaktor,
    zeitreisen,
    zeitreise: zeitreiseInfo,
    reise: () => ({ level: perma.reiseLevel(), ertrag: perma.ertrag() }),
    meldung: (t) => kurzMeldung(t),
    ausbauLauf,
    bauzeit: (von) => bauzeit(daten.einstellungen.bauzeit, von),
    zaehlen: tagZaehlen,
    geaendert: () => {
      anzeigeAktualisieren();
      sichern();
    },
  };
  kampfAnzeigen = kampfAnzeige($("szene"), {
    eventName: () => eventKampf?.name,
    boss: bossTippen,
    tempo: spielTempo,
    tempoWechseln,
    levelWeiter: () => {
      seite().kampf.halten = false;
      sichern();
      anzeigeAktualisieren();
    },
    ...seitenApi,
    zeitalterNummer: () => zeitalter().nummer,
    schildTon,
    lebenFarben: () => ({ schrift: lebenFarbe(stand.gemeinsam.einstellungen.lebenSchrift, LEBEN_SCHRIFT), fluessig: lebenFarbe(stand.gemeinsam.einstellungen.lebenFarbe, LEBEN_FLUESSIG) }),
    ziele: aufgabenZeigen,
    zieleNeu: () => $("ziele-knopf").classList.contains("neu"),
    schluessel: () => dungeons.schluessel(),
    fortschritt: () => {
      const f = upgradeFortschritt();
      return f.max ? f.hat / f.max : 0;
    },
    skills: () =>
      (frei("faehigkeiten") ? faehigkeiten.feuernd() : []).map((i) => {
        const w = faehigkeiten.werte(i);
        return { key: i, bild: grafik.faehigkeitBild(w), rest: faehigkeiten.rest(i) };
      }),
    ueberladung: () => {
      const s = ueberStand();
      return neuAn("ueberladung") ? { heiss: s.heiss, voll: s.heiss ? s.rest / UEBER.heiss : 1 - s.rest / UEBER.laden } : null;
    },
  });
  mechZeichnen = mechSeite($("mech-fenster"), {
    ...seitenApi,
    fremd: { waffe: [$("upgrades"), $("auto-kaufen"), $("auto-stark")], raketen: [$("faehigkeiten-box")] },
    waffe: () => ({ stufe: stufe(daten.upgrades.find((u) => u.wirkung === "schaden")), bezahlbar: werteBezahlbar() }),
    raketen: () => {
      if (!frei("faehigkeiten")) return { offen: false, anzahl: 0 };
      const an = faehigkeiten.aktive(), i = raketeBillig(), w = i === undefined ? null : faehigkeiten.werte(i);
      return { offen: true, voll: false , frei: !!freieRakete(), anzahl: an.length, bild: an.length ? grafik.faehigkeitBild(faehigkeiten.werte(an[0])) : "", ziel: w && { name: w.name, level: w.level, vorher: w.wirkung, nachher: w.naechste, preis: faehigkeiten.levelKosten(i) } };
    },
    waehrung: () => waehrung().name,
    oeffnet: () => raketenWahl(null),
    schildFarbe: schildTon,
    zielDrohne,
    schild,
    schildLeben: (anteil) => maxLeben() * anteil,
    ansicht: aussehenEvo,
    malen: (c) => buehnenFenster()?.BUEHNE?.fertig(aussehenEvo()) && buehnenFenster().MECHBILD(c),
    schildMalen: (c, dt) => buehnenFenster()?.BUEHNE?.fertig(aussehenEvo()) && buehnenFenster().SCHILDBILD(c, schildTon(), dt),
    skin: mechSkin,
    lookFarbe: (art, n) => (art === "metall" ? metallFarbe(n) : art === "rahmen" ? daten.look[n - 1] : NEON_FARBEN[n - 1].farbe),
    lookWahl: (art) => {
      const w = lookNr(stand.gemeinsam.figur[art === "metall" ? "rahmen" : art], bauteile.evo(), 0);
      return art === "metall" ? Math.max(0, w - 12) : w > 12 ? -1 : w;
    },
    lookSetzen: (art, n) => {
      const figur = stand.gemeinsam.figur;
      if (n > bauteile.evo() || (art === "metall" && !n && figur.rahmen <= 12)) return;
      figur[art === "metall" ? "rahmen" : art] = art === "metall" && n ? 12 + n : n;
      lookAnwenden(look());
      sichern();
    },
    schmuck: () => stand.gemeinsam.figur.schmuck || [],
    schmuckSetzen: (liste) => {
      stand.gemeinsam.figur.schmuck = liste;
      sichern();
    },
    schmuckMalen: (c, id) => !!buehnenFenster()?.SCHMUCK && (buehnenFenster().SCHMUCK.bild(c, id), true),
    muniBild: () => stand.gemeinsam.figur.muniBild,
    mechName,
    muniBildSetzen: (n) => {
      stand.gemeinsam.figur.muniBild = n;
      sichern();
    },
    skinSetzen: (n) => {
      stand.gemeinsam.figur.skin = n === bauteile.evo() ? 0 : n;
      lookAnwenden(look());
      sichern();
    },
    werte: () => {
      const w = kampfWerte(), prosek = (schaden() * (1 + angriffsTempo()) * (1 + w.krit * (1 + w.kritSchaden))) / daten.einstellungen.kampf.sekundenProSchlag;
      return { dps: prosek, kraft: staerke() };
    },
    kernwerte,
  });
  techZeichnen = techSeite($("tech-fenster"), seitenApi);
  haushaltZeichnen = haushaltSeite($("haushalt-fenster"), seitenApi);
  tradingZeichnen = tradingSeite($("trading-fenster"), seitenApi);
  miningZeichnen = miningSeite($("mining-fenster"), seitenApi);
  bunkerZeichnen = bunkerSeite($("bunker-fenster"), bunker, { ueberfall: () => letzterUeberfall, drohne: () => sammelDrohne.nr(), stand: () => stand.gemeinsam.bunker, wehr: () => stand.gemeinsam.wehr, za: () => zeitalter().nummer, evo: () => bauteile.evo(), zahl, guthaben, gekauft: () => sichern(), ausbauLauf, bauzeit: seitenApi.bauzeit, meldung: kurzMeldung });
  zeitreiseZeichnen = zeitreiseSeite($("zeitmaschine-fenster"), seitenApi);
  tiere = tierSystem({
    daten: () => daten.tiere,
    seltenheiten: () => daten.waffen.seltenheiten,
    seite,
    zeitalterId: () => zeitalter().id,
    zeitalterNummer: () => zeitalter().nummer,
    zeitalterStaerke: (id) => (daten.zeitalter.find((z) => z.id === id) || {}).staerke || 1,
    level: () => seite().level,
    schluepfFaktor: () => 1 - Math.min(0.75, tech.wert("schluepfen")),
    eiChanceFaktor: () => (1 + tech.wert("eier") + reittierBonus("eier")) * (1 + (((daten.einstellungen.beute.stufenBonus || {}).jeStufe) || 0) * (seite().kampf.stufe - 1)),
    lagerPlus: () => 0,
    brutPlaetze: () => 1 + Math.floor(tech.wert("brutplatz") + 1e-9),
    offen: () => frei("tiere"),
    sterneOffen: () => frei("sterne"),
    supporterFaktor: () => 1 + tech.wert("supporter"),
    reittierAusEi: (ei) => (frei("reittiere") ? reittiere.ausEi(ei) : null),
    haendlerFaktor: () => 1,
  });
  reittiere = reittierSystem({
    daten: () => daten.reittiere,
    seltenheiten: () => daten.waffen.seltenheiten,
    seite,
    zeitalterNummerVon: (id) => (daten.zeitalter.find((z) => z.id === id) || { nummer: 1 }).nummer,
    zeitalterNummer: () => zeitalter().nummer,
    sterneOffen: () => frei("sterne"),
    haendlerFaktor: () => 1,
  });
  faehigkeiten = faehigkeitenSystem({
    hoechstes: () => hoechstes(),
    werkstattKosten: (n) => 6 * daten.einstellungen.tech.kosten[n - 1],
    daten: () => daten.faehigkeiten,
    seltenheiten: () => daten.waffen.seltenheiten,
    seite,
    seitenName: () => stand.aktiveSeite,
    level: () => seite().level,
    lagerPlus: () => forschung.wert("lager"),
    angriffPlaetze: () => daten.faehigkeiten.plaetzeAngriff.filter((z) => forschung.voll(z - 1, 0)).length,
    bezahlen,
    ...wartenAlle,
    grundSchaden: () => schaden() * (1 + summe("rakete")) * (1 + kisteWert("schaden")) * (1 + kisteWert("raketen")),
    takt: (art) => (1 + (art === "schaden" ? bauteile.anteil(7) : 0)) / (1 + bauteile.anteil(9)),
    dauer: () => 1 + bauteile.anteil(8),
  });
  dungeons = dungeonSystem({
    daten: () => daten.dungeons,
    seite,
    spieler: () => ({ schaden: schaden(), leben: maxLeben() }),
    gegnerBasis: (zId) => {
      const typen = (daten.gegner[zId] || gegnerDaten()).typen;
      return { leben: typen.elite.leben, schaden: typen.elite.schaden };
    },
    teilGlueck: () => tech.wert("setSelten") + tech.wert("teilGlueck"),
    bauplanMal: bauplaene.dungeonMal,
    schluesselPlus: () => tech.wert("schluesselPlatz"),
    gratis: () => stand.gemeinsam.taeglich,
  });
  taeglich = taeglichSystem({
    daten: () => daten.einstellungen.taeglich,
    stand: () => stand.gemeinsam.taeglich,
    geht: (was) =>
      was === "dungeon" ? frei("dungeons")
      : was === "mech" ? bauteile.plan(null, 12).length >= 3
      : was === "forschung" ? frei("tech") && forschung.moeglich()
      : upgradeFortschritt().max - upgradeFortschritt().hat >= 3,
  });
  perma.erstatten();
  const punkteGeld = punkteUmrechnen();
  knoepfeVerbinden();
  neuBeginnen();
  allesZeichnen();
  setInterval(tick, 150);
  $("lade-fehler").hidden = true;
  try {
    tick();
  } catch (fehler) {
    ladeFehler(fehler);
    setTimeout(() => (tick(), ($("lade-fehler").hidden = true)), 1000);
  }
  if (altErsetzt) {
    sichern();
    umbauHinweis();
  }
  if (mechUmbau) {
    sichern();
    mechUmbauHinweis(mechUmbau.gesichert);
  }
  if (bauplanUmbau) {
    sichern();
    bauplanHinweis(bauplanUmbau, punkteGeld);
  }
  if (unlesbar) unlesbarHinweis(unlesbar);
}

start();

nachGegnern.then(() => { for (let i = 0; i < 24; i++) new Image().src = "bilder/faehigkeiten/" + i + ".webp"; });
