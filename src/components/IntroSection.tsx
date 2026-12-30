import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { INTRO_PILLARS } from '../data/siteData';
import { Reveal } from './Reveal';

interface IntroSectionProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

const PILLAR_ICONS = [Compass, Layers, Sparkles];

export function IntroSection({ onOpenJoin }: IntroSectionProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0073BB]">
                01 / About AWS SBG
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl"
              >
                Not another college club.{' '}
                <span className="text-[#6B7280]">A workshop floor for student builders.</span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[#4B5563]">
                <strong className="font-semibold text-[#080808]">
                  AWS Student Build Guild (AWS SBG) @ RMDSTIC
                </strong>{' '}
                is our campus&apos;s founding student-led community dedicated to practical cloud
                computing, modern AI systems, and shipping real software together in Pune.
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenJoin('membership')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#C5CBD3] bg-white px-4 py-2.5 text-sm font-semibold text-[#080808] transition-colors hover:border-[#0073BB] hover:text-[#0073BB]"
              >
                About Our Chapter &amp; Membership
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {INTRO_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Compass;
              return (
                <article
                  key={pillar.title}
                  className="builder-card builder-card-hover rounded-lg p-6 flex flex-col gap-3.5"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#0073BB]/25 bg-[#0073BB]/8 text-[#0073BB]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#080808]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5563]">{pillar.body}</p>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
