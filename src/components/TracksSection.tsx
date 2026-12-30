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
      className="border-t border-[#E1E1E1] bg-[#F9F9F9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0073BB]">
              02 / What We Do
            </p>
            <h2
              id="tracks-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl"
            >
              Seven hands-on tracks.{' '}
              <span className="text-[#6B7280]">One builder mindset.</span>
            </h2>
            <p className="text-base leading-relaxed text-[#4B5563]">
              Whether you are opening the AWS Console for the first time or automating CI/CD
              pipelines, there is a focused track designed to get you shipping quickly.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRACKS.map((track, idx) => {
              const Icon = TRACK_ICONS[track.icon];
              const isWide = idx === 0;
              return (
                <article
                  key={track.id}
                  className={`builder-card builder-card-hover rounded-lg p-5 flex flex-col justify-between gap-5 ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded border ${track.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                        Track {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#080808]">
                        {track.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[#6B7280]">{track.subtitle}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4B5563]">{track.description}</p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={`${track.title} highlights`}>
                    {track.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-[#E1E1E1] bg-[#F9F9F9] px-2 py-0.5 text-[11px] font-medium text-[#374151]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
