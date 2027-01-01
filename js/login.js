const ganz = (x) => Math.max(0, Math.floor(Number(x)) || 0);
export const loginPruefen = (roh) => ({ tag: ganz(roh && roh.tag), serie: Math.min(12, ganz(roh && roh.serie)) });

export function loginTag(stand, heute) {
  if (heute <= stand.tag) return 0;
  return stand.tag && heute - stand.tag === 1 ? (stand.serie % 12) + 1 : 1;
}
