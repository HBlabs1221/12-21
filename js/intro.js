
const PAUSE = 30 * 60 * 1000;
const lies = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const merke = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

const faellig = lies("intro-aus") !== "1" && Date.now() - (+lies("intro-zuletzt") || 0) > PAUSE;
merke("intro-zuletzt", Date.now());
document.addEventListener("visibilitychange", () => merke("intro-zuletzt", Date.now()));

const neben = document.getElementById("zahlen-schalter")?.closest("label");
if (neben) {
  const l = document.createElement("label");
  l.className = "schalter";
  l.innerHTML = '<input id="intro-schalter" type="checkbox"> Intro beim Start';
  const haken = l.firstChild;
  haken.checked = lies("intro-aus") !== "1";
  haken.addEventListener("change", () => merke("intro-aus", haken.checked ? "0" : "1"));
  neben.after(l);
}

if (faellig) {
  const nr = window.STARTSEITE;
  if (nr) merke("startseite", nr);
  if (/"pilot":"mutter"/.test(lies("the-game-spielstand"))) document.documentElement.setAttribute("data-pilot", "mutter");
  const s = document.createElement("div");
  s.id = "intro";
  s.setAttribute("role", "button");
  s.tabIndex = 0;
  s.style.cssText = "position:fixed;inset:0;z-index:100000;background-color:#0b1220;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 2.5vh) 0 calc(env(safe-area-inset-bottom,0px) + 4vh);box-sizing:border-box;text-shadow:0 2px 8px #000,0 0 3px #000;cursor:pointer;color:#7ff3ff;font:600 18px system-ui;letter-spacing:.08em";
  document.body.append(s);
  let laeuft = false, film = "";
  const bild = new Image();
  bild.src = "bilder/ui/hb-labs.webp";
  import("./buehne.js?v=240").then(({ nachStart }) => nachStart.then(() => !laeuft && fetch("bilder/video/intro-hb-labs.mp4"))).then((a) => a && a.ok && a.blob()).then((b) => b && (film = URL.createObjectURL(b))).catch(() => {});
  const ende = () => {
    s.style.pointerEvents = "none";
    s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
    setTimeout(() => s.remove(), 400);
  };
  const logo = () => {
    if (!bild.naturalWidth) return ende();
    const i = bild;
    i.alt = "HB Labs";
    i.style.cssText = "width:min(78vw,360px);border-radius:18px";
    s.replaceChildren(i);
    i.animate([{ transform: "scale(3.5) rotate(-6deg)", opacity: 0, filter: "blur(14px)" }, { transform: "scale(1)", opacity: 1, filter: "none", offset: 0.35 }, { transform: "scale(1.06)", opacity: 1 }], { duration: 2600, fill: "forwards", easing: "ease-out" });
    setTimeout(ende, 2800);
  };
  const v = document.createElement("video");
  v.playsInline = true;
  const tipp = () => {
    if (laeuft) return ende();
    laeuft = true;
    s.className = "";
    Object.assign(s.style, { justifyContent: "center", padding: 0 });
    if (!film) return logo();
    v.muted = !!document.getElementById("ton-aus")?.checked;
    v.style.cssText = "width:100%;height:100%;object-fit:contain";
    v.onended = ende;
    let weg = false;
    const ersatz = () => { if (!weg && s.isConnected) { weg = true; logo(); } };
    v.onerror = ersatz;
    if (v.src !== film) v.src = film;
    s.replaceChildren(v);
    v.play().catch(ersatz);
  };
  s.addEventListener("click", tipp);
  s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") tipp(); });

  const freigeben = () => {
    if (!film || v.src) return;
    v.muted = !!document.getElementById("ton-aus")?.checked;
    v.src = film;
    v.play().catch(() => {});
    v.pause();
  };
  const alt = () => {
    s.className = "titelbild";
    s.innerHTML = '<b style="font-size:44px;line-height:1">12:21</b><span>Tippen zum Starten</span>';
  };
  const mein = +nr >= 6;
  const stil = [`css/startseite${mein ? "" : "-w"}.css?v=240`, `css/startseite-${nr}.css?v=240`].map((href) => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    return l;
  });
  const da = (l) => new Promise((ok, nein) => { l.onload = ok; l.onerror = nein; document.head.append(l); });
  const aufraeumen = () => stil.forEach((l) => l.remove());
  const zeigen = async () => {
    const [kern, seite] = await Promise.all([mein ? import("./startseite.js?v=240") : import("./startseite-w.js?v=240"), import(`./startseite-${nr}.js?v=240`), ...stil.map(da)]);
    if (laeuft) return aufraeumen();
    const wahl = lies("the-game-sprache"), en = wahl === "en" || (wahl !== "de" && !/^de\b/i.test(navigator.language || "de"));
    let kasten;
    const fertig = () => {
      if (laeuft) return;
      kasten?.remove();
      aufraeumen();
      tipp();
    };
    if (mein) kasten = kern.startseite(seite.default, { nr: String(nr).padStart(2, "0"), en, fertig });
    else kern.start(seite.default({ englisch: en }), { englisch: en, fertig });
    const oben = kasten || document.getElementById("start");
    oben.addEventListener("click", freigeben, true);
    oben.addEventListener("keydown", freigeben, true);
    oben.focus({ preventScroll: true });
  };
  if (nr) zeigen().catch((f) => { console.warn("Startseite", nr, f); aufraeumen(); if (!laeuft) alt(); });
  else alt();
}
