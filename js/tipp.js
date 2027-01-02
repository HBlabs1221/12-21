export const steht = (teil) => ruhig() || window.GRAFIK?.[teil] === false;
export const ruhig = () => window.EFFEKTE === "aus" || !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

globalThis.document?.addEventListener?.("pointerdown", (e) => {
  const b = e.composedPath().find((n) => n.tagName === "BUTTON");
  if (!b || b.disabled || ruhig() || ["drohne", "arm", "grau"].some((k) => b.classList.contains(k))) return;
  b.animate([{ scale: 1 }, { scale: 0.95, offset: 0.3 }, { scale: 1 }], { duration: 190, easing: "ease-out" });
}, { capture: true, passive: true });

let zuletzt = -1e9;
export const geradeGekauft = () => performance.now() - zuletzt < 200;
export function blitzen(b) {
  if (document.getElementById("info")?.hidden === false) b = document.getElementById("info-bild");
  if (!b) return;
  zuletzt = performance.now();
  if (ruhig()) return;
  b.animate([{ transform: "none" }, { transform: "scale(1.06)", offset: 0.35 }, { transform: "none" }], { duration: 420, easing: "ease-out" });
  const r = b.getBoundingClientRect();
  if (!r.width || b.id === "mechbild") return;
  const f = document.createElement("i");
  f.className = "tipp gekauft";
  f.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(b).borderRadius}`;
  document.body.append(f);
  f.animate([{ backgroundPosition: "100% 0", opacity: 1 }, { backgroundPosition: "0% 0", opacity: 1, offset: 0.75 }, { backgroundPosition: "0% 0", opacity: 0 }], { duration: 560, easing: "ease-in-out" }).onfinish = () => f.remove();
}

export function funken(b, n = 4) {
  if (!b || ruhig()) return;
  const r = b.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const f = document.createElement("i"), w = Math.random() * 6.283, weit = 26 + Math.random() * 34;
    f.className = "tipp funke";
    f.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`;
    document.body.append(f);
    f.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(w) * weit}px,${Math.sin(w) * weit - 14}px) scale(0.3)`, opacity: 0 }], { duration: 380 + Math.random() * 180, easing: "ease-out" }).onfinish = () => f.remove();
  }
}

const DAUER = 350, laeufe = new WeakMap();
export function zaehlen(e, wert, text, sofort) {
  const l = laeufe.get(e) || { jetzt: wert };
  laeufe.set(e, l);
  if (!sofort && e.dataset.wert === String(wert) && l.bild) return;
  e.dataset.wert = wert;
  const setze = (t) => {
    if (!e.classList?.contains("zellen")) return e.textContent !== t && (e.textContent = t);
    if (e.textContent !== t) e.replaceChildren(...[...t].map((z) => (/\d/.test(z) ? Object.assign(document.createElement("i"), { textContent: z }) : z)));
  };
  const riesig = Math.max(wert, l.jetzt) > 1000 * Math.min(wert, l.jetzt) + 1000;
  Object.assign(l, { von: l.jetzt, ziel: wert, start: performance.now() });
  if (sofort || riesig || ruhig() || document.hidden || text(l.jetzt) === text(wert)) {
    cancelAnimationFrame(l.bild);
    Object.assign(l, { jetzt: wert, bild: 0 });
    return setze(text(wert));
  }
  if (l.bild) return;
  const schritt = (zeit) => {
    const u = Math.min(1, Math.max(0, (zeit - l.start) / DAUER));
    l.jetzt = u < 1 ? l.von + (l.ziel - l.von) * (1 - (1 - u) ** 3) : l.ziel;
    setze(text(l.jetzt));
    l.bild = u < 1 ? requestAnimationFrame(schritt) : 0;
  };
  l.bild = requestAnimationFrame(schritt);
}
