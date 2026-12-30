import { useEffect, useRef, useState } from 'react';

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [usesFallback] = useState(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined' || !CSS.supports) {
      return false;
    }
    return !CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  });
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return reduced || !usesFallback;
  });

  useEffect(() => {
    if (!usesFallback || visible) return;
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [usesFallback, visible]);

  const className = usesFallback
    ? `reveal-block reveal-pending${visible ? ' is-visible' : ''}`
    : 'reveal-block';

  return { ref, className };
}
