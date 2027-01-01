const AUFTRITT = 3000, WARTEN = 2500;
const DE = "Tippen zum Starten", EN = "Tap to start";
export const LOGO = '<div class="st-logo"><img src="bilder/startseiten/gemeinsam/logo-aus.webp" alt=""><div class="st-an voll"><img src="bilder/startseiten/gemeinsam/logo.webp" alt="12:21"><img class="st-rad oben" src="bilder/startseiten/gemeinsam/rad-oben.webp" alt=""><img class="st-rad unten" src="bilder/startseiten/gemeinsam/rad-unten.webp" alt=""><img class="st-punkt" src="bilder/startseiten/gemeinsam/logo-aus.webp" alt=""></div></div>';
export const mech = (klasse = "", gesicht = 1, koerper = "mech") =>
  `<div class="st-mech ${klasse}"><img src="bilder/startseiten/mech/${koerper}.webp" alt=""><i class="st-kette"></i><i class="st-licht"></i><div class="st-gesicht"><img src="bilder/startseiten/mech/miene${gesicht}.webp" alt=""></div></div>`;

const laden = (url) => new Promise((ok) => {
  const b = new Image();
  b.onload = b.onerror = ok;
  b.src = url;
});
export const ruhig = () => {
  try {
    if (localStorage.getItem("the-game-effekte") === "aus") return true;
  } catch {}
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
};

export function startseite(seite, { nr, en = false, still = ruhig(), fertig }) {
  const k = document.createElement("div");
  k.className = "st s" + nr;
  k.tabIndex = 0;
  k.setAttribute("role", "button");
  k.setAttribute("aria-label", "12:21. " + (en ? EN : DE));
  k.innerHTML = seite.html + `<div class="st-tipp"><span>${en ? EN : DE}</span></div>`;
  document.body.append(k);
  let zustand = "", uhr = 0, ende = null;
  const setzen = (z) => {
    if (zustand) k.classList.remove(zustand);
    k.classList.add((zustand = z));
  };
  const los = () => {
    if (zustand === "weg") return;
    if (still) return setzen("still");
    setzen("auf");
    ende = seite.los?.(k);
    uhr = setTimeout(() => setzen("los"), AUFTRITT);
  };
  Promise.race([Promise.all(seite.bilder.map(laden)), new Promise((ok) => setTimeout(ok, WARTEN))]).then(los);
  const tipp = () => {
    if (zustand === "weg") return fertig();
    clearTimeout(uhr);
    ende?.();
    if (still) return (zustand = "weg"), fertig();
    k.classList.add((zustand = "weg"));
    setTimeout(fertig, seite.weg);
  };
  k.addEventListener("click", tipp);
  k.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && tipp());
  return k;
}
