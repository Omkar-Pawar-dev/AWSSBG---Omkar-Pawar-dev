import { useState, type CSSProperties } from 'react';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { INTRO_PILLARS } from '../data/siteData';

interface IntroSectionProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

const PILLAR_ICONS = [Compass, Layers, Sparkles];
const PILLAR_ACCENTS = ['#FF6200', '#B052FF', '#44B9D6'] as const;
const PILLAR_TILTS = [
  'sbg-deck-tilt-left',
  'sbg-deck-tilt-mid',
  'sbg-deck-tilt-right',
] as const;

export function IntroSection({ onOpenJoin }: IntroSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-transparent py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="sbg-deck-frame p-6 sm:p-8 lg:p-10"
          style={{ '--deck-accent': '#FF6200' } as CSSProperties}
        >
          {/* Deck Header Strip */}
          <div className="flex flex-col gap-6 border-b border-[#3B3B3B] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#FF6200] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#080808]">
                  Deck 01
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF6200]">
                  01 / About AWS SBG
                </p>
              </div>
              <h2
                id="about-heading"
                className="font-mono text-2xl font-normal tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl"
              >
                Not another college club.{' '}
                <span className="text-[#A3A3A3]">A workshop floor for student builders.</span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[#A3A3A3]">
                <strong className="font-medium text-white">
                  AWS Student Build Guild (AWS SBG) @ RMDSTIC
                </strong>{' '}
                is our campus&apos;s founding student-led community dedicated to practical cloud
                computing, modern AI systems, and shipping real software together in Pune.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <span className="border border-[#3B3B3B] bg-[#161616] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                {INTRO_PILLARS.length} Cards
              </span>
              <button
                type="button"
                onClick={() => onOpenJoin('membership')}
                className="sbg-btn-secondary inline-flex cursor-pointer items-center gap-2 border border-[#3B3B3B] bg-[#080808] px-4 py-2 text-sm font-medium text-white hover:border-white hover:bg-[#121212]"
              >
                About Our Chapter &amp; Membership
                <ArrowRight className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Fanned 3-Card Deck */}
          <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-7">
            {INTRO_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Compass;
              const accent = PILLAR_ACCENTS[index] ?? '#FF6200';
              const tilt = PILLAR_TILTS[index] ?? '';
              const isActive = activeIndex === index;

              return (
                <article
                  key={pillar.title}
                  onClick={() => setActiveIndex(index)}
                  style={{ '--card-accent': accent } as CSSProperties}
                  className={`sbg-deck-card ${tilt} ${
                    isActive ? 'sbg-deck-card-active' : ''
                  } flex h-full cursor-pointer flex-col`}
                >
                  {/* Colored Card Tab Bar */}
                  <div
                    className="flex items-center justify-between border-b border-[#3B3B3B] px-4 py-2"
                    style={{ backgroundColor: accent }}
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#080808]">
                      Card 0{index + 1} / 0{INTRO_PILLARS.length}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#080808]">
                      {isActive ? 'FRONT' : 'PEEK'}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <div
                      className="inline-flex h-11 w-11 items-center justify-center border bg-[#161616]"
                      style={{ borderColor: accent, color: accent }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-mono text-lg font-normal text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A3A3A3]">{pillar.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
