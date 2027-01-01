import { fehlen } from "./antwort.js?v=215";
import { restKurz } from "./bauzeit.js?v=215";

export function laufText(lauf, art, i = 0) {
  if (!lauf) return null;
  const hier = lauf.art === art && String(lauf.i) === String(i);
  return { hier, text: (hier ? "Läuft · " : "Erst fertig warten · ") + restKurz(lauf.rest), anteil: hier && lauf.ganz ? Math.round(100 * (1 - lauf.rest / lauf.ganz)) : 0 };
}
export function knopfUhr(knopf, l) {
  knopf.classList.toggle("laeuft", !!l?.hier);
  knopf.style.setProperty("--f", (l?.anteil || 0) + "%");
}

export const karteHtml = (id, kacheln, klasse = "") =>
  `<div class="ab" id="${id}-ab"><div class="ab-regal">${kacheln.map((k) => `<button class="ab-k ${klasse}" type="button" aria-label="${k.name}"><i style="background:${k.bild}"></i><b></b></button>`).join("")}</div>` +
  '<div class="ab-kopf"><b></b><span><span></span> <em></em></span></div><div class="ab-zeile"><span></span><div aria-hidden="true">' + "<i></i>".repeat(12) + '</div></div><p class="ab-info"></p>' +
  `<button class="ab-bau" id="${id}bauen" type="button"><span></span><small></small></button></div>`;

export function karte(box, { waehlen, kaufen, neu }) {
  const [regal, kopf, zeile, info, bau] = box.children;
  [...regal.children].forEach((k, i) => k.addEventListener("click", () => (waehlen?.(i), neu())));
  bau.addEventListener("click", () => (kaufen(), neu()));
  const setzen = (e, t) => e.textContent !== t && (e.textContent = t);
  return {
    zeigen(d, zahl) {
      d.kacheln.forEach((k, i) => {
        const e = regal.children[i];
        setzen(e.lastChild, k.text);
        for (const c of ["up", "zu", "fertig"]) e.classList.toggle(c, !!k[c] && !(c === "up" && d.lauf));
        e.hidden = !!k.weg;
        e.classList.toggle("wahl", i === d.wahl);
        e.setAttribute("aria-pressed", i === d.wahl);
      });
      const geht = !d.grund, teuer = geht && d.geld < d.preis;
      setzen(kopf.firstChild, d.name);
      setzen(kopf.lastChild.firstChild, d.wert);
      setzen(kopf.lastChild.lastChild, geht && d.nachher ? "› " + d.nachher : "");
      setzen(zeile.firstChild, d.zeile || d.was + ", Stufe " + d.stufe);
      const an = d.balken ?? d.stufe;
      [...zeile.lastChild.children].forEach((s, i) => (s.className = i < an ? "an" : geht && i === an ? "neu" : ""));
      const [jetzt, danach] = [].concat(d.info || ""), stuecke = [jetzt, danach && (jetzt ? " › " : "› "), danach, ...[].concat(d.zusatz || "").filter(Boolean).flatMap((z, i) => [(jetzt || danach || i) && " · ", z])].filter(Boolean), alles = stuecke.join("|");
      if (info.dataset.t !== alles) (info.dataset.t = alles), info.replaceChildren(...stuecke.map((t) => (/^\W+$/.test(t) ? t : Object.assign(document.createElement("span"), { textContent: t }))));
      const l = laufText(d.lauf, d.art, d.i);
      setzen(bau.firstChild, l?.hier || geht ? d.knopf || "Ausbauen" : d.grund);
      setzen(bau.lastChild, l && (l.hier || geht) ? l.text : !geht ? "" : teuer ? d.fehlt || fehlen(d.preis, d.geld) : zahl(d.preis) + (d.zeit ? " · Bauzeit " + restKurz(d.zeit) : ""));
      bau.classList.toggle("arm", !geht || teuer || !!l);
      knopfUhr(bau, l);
    },
  };
}
