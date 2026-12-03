import { useEffect, useLayoutEffect, useRef, useState } from "react";

/** One easing curve for the whole product. */
export const ease = [0.22, 1, 0.36, 1] as const;

/** Counts down once per second from `initial`, stopping at zero. */
export function useCountdown(initial: number) {
  const [remaining, setRemaining] = useState(initial);
  useEffect(() => {
    const id = window.setInterval(() => setRemaining((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => window.clearInterval(id);
  }, []);
  return remaining;
}

/** Tracks an element's content width. */
export function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}
