const SCHLUESSEL = "the-game-fenster";
export function fensterWache(ablage, nr = Date.now().toString(36) + Math.random().toString(36).slice(2)) {
  let hatte = false;
  const schreiben = () => {
    try {
      ablage.setItem(SCHLUESSEL, nr);
      return (hatte = true);
    } catch {
      return false;
    }
  };
  return {
    nehmen() {
      if (schreiben()) return;
      try {
        ablage.removeItem(SCHLUESSEL);
      } catch {}
      schreiben();
    },
    meins() {
      try {
        const wer = ablage.getItem(SCHLUESSEL);
        return wer ? wer === nr : !hatte || schreiben();
      } catch {
        return true;
      }
    },
  };
}
