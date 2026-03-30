import { useState, useEffect, useRef } from 'react';

export function useContainerWidth<T extends HTMLElement>() {
  const [width, setWidth] = useState(0);
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        setWidth(Math.floor(entries[0].contentRect.width));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return { containerRef, width };
}
