import { buehnenFenster, nachGegnern } from "./buehne.js?v=222";

export async function ohneNetz({ nav = navigator, fenster = [window, buehnenFenster()], sicher = location.protocol === "https:", installiert = nav.standalone || matchMedia("(display-mode: standalone)").matches } = {}) {
  try {
    if (!nav.serviceWorker || !sicher) return;
    const an = await nav.serviceWorker.register("sw.js?v=222"), dienst = an.installing || an.waiting || an.active;
    while (dienst.state !== "activated") {
      if (dienst.state === "redundant") return;
      await new Promise((ok) => dienst.addEventListener("statechange", ok, { once: true }));
    }
    dienst.postMessage([...new Set(fenster.filter(Boolean).flatMap((w) => [w.location.href, ...w.performance.getEntriesByType("resource").map((e) => e.name)]))]);
    if (installiert) await nav.storage?.persist?.();
  } catch {}
}
if (typeof document !== "undefined") {
  performance.setResourceTimingBufferSize?.(2000);
  nachGegnern.then(() => setTimeout(ohneNetz, 15000));
}
