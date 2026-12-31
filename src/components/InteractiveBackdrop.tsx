import { useEffect, useRef } from 'react';

const FLOATING_SHARDS = [
  { id: 's1', x: '8%', y: '18%', size: 10, color: '#FF6200', depth: 0.035, anim: 'animate-drift-a', hollow: false },
  { id: 's2', x: '88%', y: '14%', size: 14, color: '#B052FF', depth: -0.04, anim: 'animate-drift-b', hollow: true },
  { id: 's3', x: '14%', y: '62%', size: 12, color: '#44B9D6', depth: 0.045, anim: 'animate-drift-c', hollow: true },
  { id: 's4', x: '91%', y: '56%', size: 9, color: '#34D399', depth: -0.03, anim: 'animate-drift-a', hollow: false },
  { id: 's5', x: '46%', y: '24%', size: 8, color: '#FF6200', depth: 0.025, anim: 'animate-drift-b', hollow: true },
  { id: 's6', x: '74%', y: '80%', size: 13, color: '#B052FF', depth: 0.05, anim: 'animate-drift-c', hollow: false },
  { id: 's7', x: '26%', y: '84%', size: 10, color: '#34D399', depth: -0.035, anim: 'animate-drift-b', hollow: true },
  { id: 's8', x: '62%', y: '44%', size: 7, color: '#44B9D6', depth: -0.025, anim: 'animate-drift-a', hollow: false },
  { id: 's9', x: '34%', y: '38%', size: 11, color: '#FFFFFF', depth: 0.02, anim: 'animate-drift-c', hollow: true },
  { id: 's10', x: '81%', y: '32%', size: 8, color: '#FF6200', depth: 0.04, anim: 'animate-drift-a', hollow: false },
];

export function InteractiveBackdrop() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shardsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window.navigator !== 'undefined' && /jsdom/i.test(window.navigator.userAgent)) {
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      container.style.setProperty('--mx', `${currentX.toFixed(1)}px`);
      container.style.setProperty('--my', `${currentY.toFixed(1)}px`);

      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.5;
      const dx = currentX - cx;
      const dy = currentY - cy;

      FLOATING_SHARDS.forEach((shard, idx) => {
        const el = shardsRef.current[idx];
        if (!el) return;
        const tx = dx * shard.depth;
        const ty = dy * shard.depth;
        el.style.setProperty('--px', `${tx.toFixed(1)}px`);
        el.style.setProperty('--py', `${ty.toFixed(1)}px`);
      });

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="sbg-mouse-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Illuminated mouse-tracking grid spotlight */}
      <div className="sbg-mouse-grid absolute inset-0" />

      {/* Subtle chromatic glow following pointer */}
      <div className="sbg-mouse-glow absolute inset-0" />

      {/* Continuously drifting + mouse-parallax sharp 0px shards */}
      {FLOATING_SHARDS.map((shard, idx) => (
        <span
          key={shard.id}
          ref={(el) => {
            shardsRef.current[idx] = el;
          }}
          style={{
            left: shard.x,
            top: shard.y,
            width: `${shard.size}px`,
            height: `${shard.size}px`,
          }}
          className="sbg-shard-wrap absolute block"
        >
          <span
            style={{
              backgroundColor: shard.hollow ? 'transparent' : shard.color,
              border: shard.hollow ? `1.5px solid ${shard.color}` : 'none',
              opacity: shard.hollow ? 0.5 : 0.38,
            }}
            className={`block h-full w-full ${shard.anim}`}
          />
        </span>
      ))}
    </div>
  );
}
