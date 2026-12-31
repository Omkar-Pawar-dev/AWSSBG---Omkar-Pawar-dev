import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { INTRO_PILLARS } from '../data/siteData';
import { Reveal } from './Reveal';

interface IntroSectionProps {
  onOpenJoin: (intent?: 'join' | 'volunteer' | 'membership') => void;
}

const PILLAR_ICONS = [Compass, Layers, Sparkles];

export function IntroSection({ onOpenJoin }: IntroSectionProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-transparent py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal variant="from-left" className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF6200]">
              01 / About AWS SBG
            </p>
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
          </Reveal>

          <Reveal variant="from-right" delay={80} className="lg:col-span-5 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenJoin('membership')}
              className="sbg-btn-secondary inline-flex cursor-pointer items-center gap-2 border border-[#3B3B3B] bg-[#080808] px-4 py-2 text-sm font-medium text-white hover:border-white hover:bg-[#121212]"
            >
              About Our Chapter &amp; Membership
              <ArrowRight className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-px bg-[#3B3B3B] border border-[#3B3B3B] md:grid-cols-3">
          {INTRO_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? Compass;
            const dirs = ['from-left', 'pop-in', 'from-right'] as const;
            return (
              <Reveal key={pillar.title} variant={dirs[index % dirs.length]} delay={index * 70} className="bg-[#080808]/92">
                <article className="sbg-tile h-full bg-[#080808]/92 p-6 hover:bg-[#121212] flex flex-col gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center border border-[#3B3B3B] bg-[#242424] text-[#FF6200]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-mono text-lg font-normal text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A3A3A3]">{pillar.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
