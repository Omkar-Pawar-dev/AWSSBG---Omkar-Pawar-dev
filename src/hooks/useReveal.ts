import { useEffect, useRef, useState } from 'react';

export type RevealVariant =
  | 'up'
  | 'wipe'
  | 'tilt-snap'
  | 'from-left'
  | 'from-right'
  | 'from-top'
  | 'pop-in';

export function useReveal<T extends HTMLElement>(variant: RevealVariant = 'up') {
  const ref = useRef<T | null>(null);
  const [usesFallback] = useState(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined' || !CSS.supports) {
      return false;
    }
    return !CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  });
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return Boolean(reduced) || !usesFallback;
  });

  useEffect(() => {
    if (!usesFallback || visible) return;
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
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
      isMobile
        ? { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
        : { rootMargin: '0px 0px -22% 0px', threshold: 0.18 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [usesFallback, visible]);

  const variantClass = `reveal-${variant}`;
  const className = usesFallback
    ? `reveal-block ${variantClass} reveal-pending${visible ? ' is-visible' : ''}`
    : `reveal-block ${variantClass}`;

  return { ref, className };
}
