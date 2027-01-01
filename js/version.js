export const nummer = (text) => /js\/main\.js\?v=(\w+)/.exec(text)?.[1];

let zuletzt = Date.now();
export const versionBeiRueckkehr = (jetzt = Date.now(), pruefen = versionPruefen) => jetzt - zuletzt >= 600000 && ((zuletzt = jetzt), pruefen());

export async function versionPruefen({ holen = fetch, merk, neuLaden = () => location.reload(), seite = location.pathname + location.search, meine = new URL(import.meta.url).searchParams.get("v") } = {}) {
  try {
    merk ??= sessionStorage;
    const neu = nummer(await (await holen(seite, { cache: "reload" })).text());
    if (!neu || neu === meine || merk.getItem("neu-geladen") === neu) return false;
    merk.setItem("neu-geladen", neu);
    neuLaden();
    return true;
  } catch {
    return false;
  }
}
