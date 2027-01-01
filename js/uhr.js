const zahl = (x) => Math.min(1e15, Math.max(0, Number(x) || 0));

export const uhrPruefen = (roh) => ({ gesehen: zahl(roh?.gesehen), schuld: Math.min(1e7, zahl(roh?.schuld)), echt: zahl(roh?.echt), seit: zahl(roh?.seit), versatz: Math.min(1e13, Math.max(-1e13, Number(roh?.versatz) || 0)) });

export function uhrSchritt(u, vorher, jetzt, bezahlt = 0) {
  const neu = Math.min(bezahlt, Math.max(0, (jetzt - Math.max(vorher, u.gesehen)) / 1000));
  u.gesehen = Math.max(u.gesehen, jetzt);
  const ab = Math.min(u.schuld, neu);
  u.schuld -= ab;
  u.seit += neu;
  return neu - ab;
}

export function uhrEcht(u, jetzt, echt) {
  if (!(echt > 0)) return;
  if (u.echt && echt >= u.echt) u.schuld = Math.min(1e7, u.schuld + Math.max(0, u.seit - (echt - u.echt) / 1000 - 5));
  Object.assign(u, { gesehen: jetzt, echt, seit: 0, versatz: jetzt - echt });
}

export const uhrZeit = (u, jetzt) => (u?.echt > 0 && Math.abs(u.versatz) >= 60000 ? jetzt - u.versatz : jetzt);
export const OHNE_NETZ = 3 * 86400000;
export const uhrSicher = (u, jetzt) => (u?.echt > 0 ? Math.min(uhrZeit(u, jetzt), u.echt + OHNE_NETZ) : jetzt);

export async function uhrFragen(uhr, { holen = fetch, seite = location.pathname, jetzt = Date.now } = {}) {
  try {
    const u = uhr(), seit = u.seit, ab = jetzt();
    const echt = Date.parse((await holen(seite, { method: "HEAD", cache: "no-store" })).headers.get("date"));
    if (uhr() === u && u.seit === seit && Math.abs(jetzt() - ab) < 30000) uhrEcht(u, jetzt(), echt);
  } catch {}
}
