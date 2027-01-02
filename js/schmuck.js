const HOECHSTENS = 2;
export const SCHMUCK = [
  ["huetchen", "Partyhut", "kopf"], ["krone", "Krone", "kopf"], ["katzenohren", "Katzenohren", "kopf"], ["blumenkranz", "Blumenkranz", "kopf"],
  ["sonnenbrille", "Herzbrille", "gesicht"], ["schleife", "Schleife", "hals"], ["gloeckchen", "Glöckchen", "hals"], ["schal", "Schal", "hals"],
  ["stern", "Sheriffstern", "brust"], ["wimpel", "Wimpel", "antenne"], ["herzballon", "Herzballon", "rucksack"], ["blume", "Blumen-Aufkleber", "kette"],
];
const platz = (id) => SCHMUCK.find((s) => s[0] === id)?.[2];
export const schmuckPruefen = (roh) => (Array.isArray(roh) ? roh : []).filter((id, i, alle) => platz(id) && alle.findIndex((x) => platz(x) === platz(id)) === i).slice(-HOECHSTENS);
export const schmuckTippen = (liste, id) => (liste.includes(id) ? liste.filter((x) => x !== id) : [...liste.filter((x) => platz(x) !== platz(id)), id].slice(-HOECHSTENS));
