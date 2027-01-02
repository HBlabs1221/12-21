const ANFANG = "12-21-v", FACH = ANFANG + new URL(self.location).searchParams.get("v"), GRENZE = 150e6, EGAL = { ignoreVary: true };
const seite = self.registration.scope;
let voll = false;

const passt = (u) => u.startsWith(seite) && !/\.mp4(\?|$)/.test(u);
const altesWeg = async () => {
  for (const n of await caches.keys()) if (n.startsWith(ANFANG) && n !== FACH) await caches.delete(n);
};
async function platzDa() {
  const { usage = 0, quota = Infinity } = (await self.navigator.storage?.estimate?.()) || {};
  return usage < GRENZE && quota - usage > GRENZE;
}
async function merken(adresse, antwort) {
  if (voll || antwort.status !== 200 || !(await platzDa())) return;
  try {
    await (await caches.open(FACH)).put(adresse, antwort);
  } catch (f) {
    if (f.name !== "QuotaExceededError") return;
    voll = true;
    await caches.delete(FACH);
  }
}
async function fuellen(dateien) {
  if (!(await platzDa())) await altesWeg();
  const c = await caches.open(FACH);
  for (const u of dateien) if (passt(u) && u !== seite && !(await c.match(u, EGAL))) await fetch(u).then((a) => merken(u, a)).catch(() => {});
  await merken(seite, await fetch(seite));
  if (voll || (await c.match(seite, EGAL))) await altesWeg();
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) => e.waitUntil(fuellen(e.data).catch(() => {})));
self.addEventListener("fetch", (e) => {
  const r = e.request, start = r.url.split("?")[0].replace(/index\.html$/, "") === seite;
  if (r.method !== "GET" || !passt(r.url) || r.headers.has("range")) return;
  const netz = fetch(r);
  e.respondWith(netz.catch(async (fehler) => (await caches.match(start ? seite : r, EGAL)) || Promise.reject(fehler)));
  if (!start) e.waitUntil(netz.then(async (a) => {
    const kopie = a.clone();
    if (await (await caches.open(FACH)).match(r, EGAL)) await kopie.body?.cancel();
    else await merken(r, kopie);
  }).catch(() => {}));
});

self.addEventListener("push", (e) => e.waitUntil((async () => {
  const d = await caches.open("12-21-meldungen").then((c) => c.match("liste")).then((a) => a.json()).catch(() => ({}));
  const namen = [...new Set((d.liste || []).filter(([wann]) => wann <= Date.now() + 5000).map((x) => x[1]))];
  await self.registration.showNotification(d.titel || "12:21", { body: namen.length ? d.fertig + namen.join(", ") : d.sonst || "Etwas ist fertig.", tag: "fertig", renotify: true, icon: seite + "bilder/symbol-1221-192.png" });
})()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((l) => {
    const offen = l.find((c) => c.url.startsWith(seite));
    return offen ? offen.focus() : self.clients.openWindow(seite);
  }));
});
