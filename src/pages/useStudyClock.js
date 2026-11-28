import { useEffect, useState } from "react";

export function useStudyClock() {
  const [instant, setInstant] = useState(() => new Date());
  useEffect(() => {
    const refresh = () => setInstant(new Date());
    let timer;
    const tick = () => {
      refresh();
      timer = setTimeout(tick, 60_000 - Date.now() % 60_000);
    };
    // Class ends are minute-based. Align refreshes to the minute boundary.
    timer = setTimeout(tick, 60_000 - Date.now() % 60_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return instant;
}
