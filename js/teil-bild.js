export const teilBild = (i) => `<u class="tb t${i} g1" style="--z:${i}" aria-hidden="true"><u class="tb-b"><u></u></u><u class="tb-c"><u></u></u><u class="tb-g"></u></u>`;
export const guete = (level) => (level < 5 ? 1 : level < 9 ? 2 : 3);
export function teilZeigen(e, i, level, gesperrt) {
  const k = `tb t${i} g${guete(level)}${gesperrt ? " zu" : level >= 12 ? " voll" : ""}`;
  if (e.className !== k) (e.className = k), e.style.setProperty("--z", i);
}
export const teilKlein = (i, level, px) => [2, 1, 0].map((s) => `url(bilder/bauteile/stufe-${guete(level)}.webp) ${-px * s}px ${-px * i}px/${px * 3}px ${px * 12}px no-repeat`).join(", ");
