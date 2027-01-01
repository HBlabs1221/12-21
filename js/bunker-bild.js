import { stufenBild, bildHolen } from "./stufenbild.js?v=229";
const BILD = Array.from({ length: 12 }, (_, i) => "bilder/bunker/raum-" + String(i + 1).padStart(2, "0") + ".webp");
const stufe = (k) => +(k.querySelector("span")?.textContent.match(/\d+/) || [0])[0];

function malen() {
  const karte = document.querySelector(".bunker-raster")?.closest(".karte");
  if (!karte) return;
  karte.querySelectorAll(".bunker-raster .bunker-modul").forEach((k) => {
    const s = stufe(k), i = +k.dataset.i, hell = String(Math.min(1.25, 0.85 + s * 0.035));
    k.classList.toggle("bild", !!BILD[i] && s > 0);
    const b = BILD[i] && s > 0 ? stufenBild(BILD[i], s) : "";
    if (b && b !== k.dataset.bild) {
      const zeigen = (p) => p === k.dataset.bild && k.style.setProperty("--raum", `url("../${p}")`);
      const direkt = !k.dataset.bild;
      k.dataset.bild = b;
      direkt ? zeigen(b) : bildHolen(b, zeigen);
    }
    k.style.setProperty("--hell", hell);
  });
  const q = karte.querySelector('.bunker-modul[data-i="0"]');
  karte.querySelector(".bunker-raster").classList.toggle("schild", !!q && stufe(q) > 0);
}

setInterval(() => document.querySelector(".bunker-raster")?.offsetParent && malen(), 400);
