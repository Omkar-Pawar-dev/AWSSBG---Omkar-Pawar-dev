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
      className="border-t border-slate-800/70 bg-[#0A101E]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
              02 / What We Do
            </p>
            <h2
              id="tracks-heading"
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Seven hands-on tracks.{' '}
              <span className="text-slate-400">One builder mindset.</span>
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Whether you are opening the AWS Console for the first time or automating CI/CD
              pipelines, there is a focused track designed to get you shipping quickly.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRACKS.map((track, idx) => {
              const Icon = TRACK_ICONS[track.icon];
              const isWide = idx === 0;
              return (
                <article
                  key={track.id}
                  className={`builder-card builder-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5 ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${track.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        Track {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {track.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-slate-400">{track.subtitle}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300">{track.description}</p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={`${track.title} highlights`}>
                    {track.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300"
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
