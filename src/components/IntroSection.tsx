import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { INTRO_PILLARS } from '../data/siteData';
import { Reveal } from './Reveal';

interface IntroSectionProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

const PILLAR_ICONS = [Compass, Layers, Sparkles];

export function IntroSection({ onOpenJoin }: IntroSectionProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900]">
                01 / About AWS SBG
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Not another college club.{' '}
                <span className="text-slate-400">A workshop floor for student builders.</span>
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                <strong className="font-semibold text-white">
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
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-amber-500/50 hover:bg-slate-800"
              >
                About Our Chapter &amp; Membership
                <ArrowRight className="h-4 w-4 text-[#FF9900]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {INTRO_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Compass;
              return (
                <article
                  key={pillar.title}
                  className="builder-card builder-card-hover rounded-2xl p-6 flex flex-col gap-4"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-[#FFB84D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{pillar.body}</p>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
