import { useEffect, useState } from 'react';

type CurtainPhase = 'hold' | 'drop' | 'done';

const PANELS = [
  { id: 'panel-1', delay: '0ms', accent: '#FF6200' },
  { id: 'panel-2', delay: '70ms', accent: '#B052FF' },
  { id: 'panel-3', delay: '140ms', accent: '#44B9D6' },
  { id: 'panel-4', delay: '210ms', accent: '#34D399' },
];

export function CurtainIntro() {
  const [phase, setPhase] = useState<CurtainPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'hold';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const dropTimer = window.setTimeout(() => setPhase('drop'), 680);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1480);

    return () => {
      window.clearTimeout(dropTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase('drop')}
      className={`fixed inset-0 z-[100] overflow-hidden ${
        phase === 'drop' ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* 4 staggered vertical curtain panels that fall downward */}
      <div className="grid h-full w-full grid-cols-4">
        {PANELS.map((panel) => (
          <div
            key={panel.id}
            style={{
              transitionDelay: phase === 'drop' ? panel.delay : '0ms',
            }}
            className={`relative h-full w-full border-r border-[#242424] bg-[#080808] last:border-r-0 sbg-curtain-panel ${
              phase === 'drop' ? 'sbg-curtain-panel-drop' : ''
            }`}
          >
            {/* Sharp bottom accent edge matching the 4 builder tracks */}
            <div
              className="absolute inset-x-0 bottom-0 h-1.5"
              style={{ backgroundColor: panel.accent }}
            />
          </div>
        ))}
      </div>

      {/* Centered AWS SBG wordmark lockup that drops away right before panels */}
      <div
        className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center sbg-curtain-brand ${
          phase === 'drop' ? 'sbg-curtain-brand-exit' : ''
        }`}
      >
        <div className="mb-4 flex items-center gap-3">
          <svg width="42" height="42" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" fill="#080808" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="6" y="6" width="8" height="8" fill="#FF6200" />
            <rect x="18" y="6" width="8" height="8" fill="#B052FF" />
            <rect x="6" y="18" width="8" height="8" fill="#44B9D6" />
            <rect x="18" y="18" width="8" height="8" fill="#34D399" />
          </svg>
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#FF6200]">
          Pune // Founding Chapter
        </p>
        <p className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
          AWS SBG <span className="text-[#FF6200]">@ RMDSTIC</span>
        </p>

        {/* Crisp 2px loading bar */}
        <div className="mt-6 h-[2px] w-48 overflow-hidden bg-[#242424] sm:w-64">
          <div className="h-full w-full origin-left bg-[#FF6200] sbg-curtain-bar" />
        </div>
      </div>
    </div>
  );
}
