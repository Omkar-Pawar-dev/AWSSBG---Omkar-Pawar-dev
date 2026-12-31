import {
  Cloud,
  Code2,
  Mic,
  Sparkles,
  Trophy,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { TRACKS, type TrackItem } from '../data/siteData';
import { Reveal } from './Reveal';

const TRACK_ICONS: Record<TrackItem['icon'], LucideIcon> = {
  cloud: Cloud,
  sparkles: Sparkles,
  wrench: Wrench,
  trophy: Trophy,
  code: Code2,
  mic: Mic,
  users: Users,
};

export function TracksSection() {
  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="border-t border-[#3B3B3B] bg-zine-dots py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="from-left">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B052FF]">
              02 / What We Do
            </p>
            <h2
              id="tracks-heading"
              className="font-mono text-2xl font-normal tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl"
            >
              Seven hands-on tracks.{' '}
              <span className="text-[#A3A3A3]">One builder mindset.</span>
            </h2>
            <p className="text-base leading-relaxed text-[#A3A3A3]">
              Whether you are opening the AWS Console for the first time or automating CI/CD
              pipelines, there is a focused track designed to get you shipping quickly.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px bg-[#3B3B3B] border border-[#3B3B3B] sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[track.icon];
            const isWide = idx === 0;
            const dirs = ['from-left', 'from-top', 'from-right', 'from-left', 'pop-in', 'tilt-snap', 'from-right'] as const;
            return (
              <Reveal
                key={track.id}
                variant={dirs[idx % dirs.length]}
                delay={idx * 55}
                className={`bg-[#080808]/92 ${isWide ? 'sm:col-span-2' : ''}`}
              >
                <article className="sbg-tile h-full bg-[#080808]/92 p-5 hover:bg-[#121212] flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center border ${track.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                        Track {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-mono text-lg font-normal text-white">
                        {track.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#A3A3A3]">{track.subtitle}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#A3A3A3]">{track.description}</p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={`${track.title} highlights`}>
                    {track.highlights.map((item) => (
                      <li
                        key={item}
                        className="bg-[#242424] px-2 py-0.5 font-mono text-[11px] text-[#F9F9F9]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
