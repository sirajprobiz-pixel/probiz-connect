import { useCallback, useLayoutEffect, useState } from "react";

/** Measure a marquee frame or content copy without an additional dependency. */
export default function useElementMeasure() {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  const ref = useCallback((node: HTMLDivElement | null) => setElement(node), []);
  useLayoutEffect(() => {
    if (!element) return;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      setBounds(previous => previous.width === width && previous.height === height ? previous : { width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  return [ref, bounds] as const;
}
