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

const TRACK_ICONS: Record<TrackItem['icon'], LucideIcon> = {
  cloud: Cloud,
  sparkles: Sparkles,
  wrench: Wrench,
  trophy: Trophy,
  code: Code2,
  mic: Mic,
  users: Users,
};

const TRACK_HEX: Record<string, string> = {
  'cloud-aws': '#FF6200',
  'ai-emerging': '#B052FF',
  workshops: '#34D399',
  hackathons: '#FFFFFF',
  projects: '#44B9D6',
  'expert-sessions': '#D8B4FE',
  community: '#44B9D6',
};

export function TracksSection() {
  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="border-t border-[#3B3B3B] bg-zine-dots py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B052FF]">
              02 / What We Do
            </p>
            <h2
              id="tracks-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl"
            >
              Seven hands-on tracks.{' '}
              <span className="text-[#A3A3A3]">One builder mindset.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3]">
            Whether you are opening the AWS Console for the first time or automating CI/CD
            pipelines, pick a focused track and start shipping.
          </p>
        </div>

        {/* Asymmetric Poster Bento: Track 01 is a bold solid-orange anchor card */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[track.icon];
            const isHeroTrack = idx === 0;
            const hex = TRACK_HEX[track.id] ?? '#FF6200';

            if (isHeroTrack) {
              return (
                <article
                  key={track.id}
                  className="sm:col-span-2 flex flex-col justify-between gap-6 border border-[#080808] bg-[#FF6200] p-7 text-[#080808] shadow-[6px_6px_0_0_#FFFFFF] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center border border-[#080808] bg-[#080808] text-[#FF6200]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="border border-[#080808] px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider">
                        Track 01 • Core Pillar
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#080808] sm:text-3xl">
                        {track.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#080808]/80">
                        {track.subtitle}
                      </p>
                    </div>

                    <p className="max-w-xl text-sm leading-relaxed text-[#080808]/90 sm:text-base">
                      {track.description}
                    </p>
                  </div>

                  <ul
                    className="flex flex-wrap gap-2 border-t border-[#080808]/25 pt-4"
                    aria-label={`${track.title} highlights`}
                  >
                    {track.highlights.map((item) => (
                      <li
                        key={item}
                        className="bg-[#080808] px-2.5 py-1 font-mono text-[11px] font-medium text-[#FFFFFF]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            }

            return (
              <article
                key={track.id}
                style={{ borderLeftColor: hex, borderLeftWidth: '4px' }}
                className="sbg-tile flex h-full flex-col justify-between gap-5 border border-[#3B3B3B] bg-[#080808]/95 p-5 hover:bg-[#121212]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ color: hex }}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-mono text-lg font-normal text-white">{track.title}</h3>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A3A3A3]">{track.subtitle}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#A3A3A3]">{track.description}</p>
                </div>

                <ul
                  className="flex flex-wrap gap-1.5 pt-1"
                  aria-label={`${track.title} highlights`}
                >
                  {track.highlights.map((item) => (
                    <li
                      key={item}
                      className="bg-[#1B1B1B] px-2 py-0.5 font-mono text-[10px] text-[#E5E5E5]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
