export const FORMEN = ["Rechteck", "Wimpel", "Schwalbe", "Schild"];
export const MUSTER = ["Einfarbig", "Quer", "Längs", "Halb", "Kreuz", "Schräg", "Karo", "Rand"];
export const ZEICHEN = ["Ohne", "Stern", "Blitz", "Herz", "Ring", "Krone"];
export const FARBEN = ["#ffffff", "#15171c", "#d0202e", "#f08020", "#ffd21a", "#2e9e44", "#0f7d7d", "#38a8ff", "#1c3f94", "#7b3fb5", "#ee5fa7", "#8b5a2b"];
const UMRISS = ["M0 0H60V40H0Z", "M0 0L60 20L0 40Z", "M0 0H60L46 20L60 40H0Z", "M6 0H54V20Q54 33 30 40Q6 33 6 20Z"];
const malen = [
  () => "",
  (b, c) => `<path fill="${b}" d="M0 13.3H60V26.7H0Z"/><path fill="${c}" d="M0 26.7H60V40H0Z"/>`,
  (b, c) => `<path fill="${b}" d="M20 0H40V40H20Z"/><path fill="${c}" d="M40 0H60V40H40Z"/>`,
  (b) => `<path fill="${b}" d="M0 20H60V40H0Z"/>`,
  (b, c) => `<path stroke="${b}" stroke-width="12" d="M18 0V40M0 20H60"/><path stroke="${c}" stroke-width="5" d="M18 0V40M0 20H60"/>`,
  (b, c) => `<path fill="${b}" d="M60 0V40H0Z"/><path stroke="${c}" stroke-width="6" d="M0 40L60 0"/>`,
  (b) => `<path fill="${b}" d="M30 0H60V20H30ZM0 20H30V40H0Z"/>`,
  (b, c) => `<path fill="none" stroke="${b}" stroke-width="12" d="M0 0H60V40H0Z"/><path fill="none" stroke="${c}" stroke-width="3" d="M8 8H52V32H8Z"/>`,
];
const FIGUR = ["", "M30 9L33 17H41L35 22L37 30L30 25L23 30L25 22L19 17H27Z", "M33 7L21 23H29L26 33L39 17H31Z", "M30 31C14 21 20 8 30 15C40 8 46 21 30 31Z", "M30 10a10 10 0 1 0 .01 0ZM30 15a5 5 0 1 1-.01 0Z", "M19 28L18 12L25 19L30 10L35 19L42 12L41 28Z"];
const GRENZEN = [FORMEN.length, MUSTER.length, FARBEN.length, FARBEN.length, FARBEN.length, ZEICHEN.length];

export const LAENDER = "ad ae af ag ai al am ao aq ar as at au aw ax az ba bb bd be bf bg bh bi bj bl bm bn bo bq br bs bt bv bw by bz ca cc cd cf cg ch ci ck cl cm cn co cp cr cu cv cw cx cy cz de dg dj dk dm do dz ec ee eg eh er es et eu fi fj fk fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gs gt gu gw gy hk hm hn hr ht hu ic id ie il im in io iq ir is it je jm jo jp ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz om pa pc pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tf tg th tj tk tl tm tn to tr tt tv tw tz ua ug um un us uy uz va vc ve vg vi vn vu wf ws xk ye yt za zm zw".split(" ");
export const land = (code) => (/^l-[a-z]{2}$/.test(code) && LAENDER.includes(code.slice(2)) ? code.slice(2) : "");
export const STANDARD = [0, 0, 8, 4, 0, 1];
export function fahneTeile(code) {
  const t = String(code || "").split("-");
  if (t.length !== 7 || t[0] !== "e") return null;
  const n = t.slice(1).map((x) => (/^\d{1,2}$/.test(x) ? Number(x) : -1));
  return n.every((x, i) => x >= 0 && x < GRENZEN[i]) ? n : null;
}
export const fahneCode = (teile) => "e-" + teile.join("-");
export function fahneBild(code) {
  if (land(code)) return "bilder/flaggen/" + land(code) + ".svg";
  const t = fahneTeile(code);
  if (!t) return "";
  const [f, m, a, b, c, z] = t, F = FARBEN;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 62 42" width="62" height="42"><clipPath id="u"><path d="${UMRISS[f]}"/></clipPath><g clip-path="url(#u)"><path fill="${F[a]}" d="M0 0H60V40H0Z"/>${malen[m](F[b], F[c])}${z ? `<path fill="${F[c]}" fill-rule="evenodd" stroke="${c === 1 ? "#ffffff" : "#15171c"}" stroke-width="1.2" d="${FIGUR[z]}"/>` : ""}</g><path fill="none" stroke="#8a93a6" stroke-width="1.5" d="${UMRISS[f]}"/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
