import { type CSSProperties } from 'react';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { INTRO_PILLARS } from '../data/siteData';

interface IntroSectionProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

const PILLAR_ICONS = [Compass, Layers, Sparkles];
const PILLAR_ACCENTS = ['#FF6200', '#B052FF', '#44B9D6'] as const;
const STAGGER_OFFSETS = ['lg:mr-10', 'lg:mx-5', 'lg:ml-10'] as const;

export function IntroSection({ onOpenJoin }: IntroSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-paper-cream border-y-2 border-[#080808] py-20 text-[#080808] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Open Editorial Manifesto Column (no outer box) */}
          <div className="space-y-5 lg:col-span-5 lg:sticky lg:top-24">
            <p className="inline-block bg-[#080808] px-2 py-0.5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF6200]">
              01 / About AWS SBG
            </p>
            <h2
              id="about-heading"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#080808] sm:text-4xl"
            >
              Not another college club.{' '}
              <span className="bg-[#FF6200] px-1.5 text-[#080808]">A workshop floor</span> for
              student builders.
            </h2>
            <p className="text-base leading-relaxed text-[#333333]">
              <strong className="font-semibold text-[#080808]">
                AWS Student Build Guild (AWS SBG) @ RMDSTIC
              </strong>{' '}
              is our campus&apos;s founding student-led community dedicated to practical cloud
              computing, modern AI systems, and shipping real software together in Pune.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenJoin('membership')}
                className="sbg-btn-primary inline-flex cursor-pointer items-center gap-2 border border-[#080808] bg-[#080808] px-5 py-2.5 text-sm font-medium text-white hover:border-[#080808] hover:bg-[#FF6200] hover:text-[#080808]"
              >
                About Our Chapter &amp; Membership
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: 3 Staggered Horizontal Index Slips with Bold Left Spines */}
          <div className="space-y-5 lg:col-span-7">
            {INTRO_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Compass;
              const accent = PILLAR_ACCENTS[index] ?? '#FF6200';
              const offset = STAGGER_OFFSETS[index] ?? '';

              return (
                <article
                  key={pillar.title}
                  style={{ '--card-accent': accent } as CSSProperties}
                  className={`sbg-deck-card ${offset} flex items-stretch overflow-hidden`}
                >
                  {/* Colored Left Index Spine */}
                  <div
                    className="flex w-16 shrink-0 flex-col items-center justify-between py-5 sm:w-20"
                    style={{ backgroundColor: accent }}
                  >
                    <span className="font-mono text-lg font-bold text-[#080808]">
                      0{index + 1}
                    </span>
                    <Icon className="h-5 w-5 text-[#080808]" aria-hidden="true" />
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-center gap-2 p-6 sm:p-7">
                    <h3 className="font-mono text-xl font-normal text-white">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                      {pillar.body}
                    </p>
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
