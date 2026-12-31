import { useState, type CSSProperties } from 'react';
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

const DECK_TILTS = [
  'sbg-deck-tilt-left-soft',
  'sbg-deck-tilt-right-soft',
  'sbg-deck-tilt-left-soft',
  'sbg-deck-tilt-right-soft',
  'sbg-deck-tilt-left-soft',
  'sbg-deck-tilt-mid',
  'sbg-deck-tilt-right-soft',
] as const;

export function TracksSection() {
  const [activeId, setActiveId] = useState<string>(TRACKS[0]?.id ?? 'cloud-aws');

  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="border-t border-[#3B3B3B] bg-zine-dots py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="sbg-deck-frame p-6 sm:p-8 lg:p-10"
          style={{ '--deck-accent': '#B052FF' } as CSSProperties}
        >
          {/* Deck Header Strip */}
          <div className="flex flex-col gap-5 border-b border-[#3B3B3B] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#B052FF] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#080808]">
                  Deck 02
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B052FF]">
                  02 / What We Do
                </p>
              </div>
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

            <div className="flex shrink-0 items-center gap-2">
              <span className="border border-[#3B3B3B] bg-[#161616] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F9F9F9]">
                {TRACKS.length} Track Cards
              </span>
            </div>
          </div>

          {/* Collectible 7-Card Builder Deck */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRACKS.map((track, idx) => {
              const Icon = TRACK_ICONS[track.icon];
              const isWide = idx === 0;
              const hex = TRACK_HEX[track.id] ?? '#FF6200';
              const tilt = DECK_TILTS[idx % DECK_TILTS.length] ?? '';
              const isActive = activeId === track.id;

              return (
                <article
                  key={track.id}
                  onClick={() => setActiveId(track.id)}
                  style={{ '--card-accent': hex } as CSSProperties}
                  className={`sbg-deck-card ${tilt} ${
                    isActive ? 'sbg-deck-card-active' : ''
                  } ${isWide ? 'sm:col-span-2' : ''} flex h-full cursor-pointer flex-col justify-between`}
                >
                  {/* Colored Card Header Bar */}
                  <div
                    className="flex items-center justify-between border-b border-[#3B3B3B] px-4 py-2"
                    style={{ backgroundColor: hex }}
                  >
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#080808]">
                      Track {String(idx + 1).padStart(2, '0')} / 0{TRACKS.length}
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#080808]">
                      {isActive ? 'ACTIVE' : 'CARD'}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border ${track.accent}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                          {track.subtitle}
                        </p>
                      </div>

                      <h3 className="font-mono text-lg font-normal text-white">
                        {track.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#A3A3A3]">{track.description}</p>
                    </div>

                    <ul
                      className="flex flex-wrap gap-1.5 border-t border-[#242424] pt-3"
                      aria-label={`${track.title} highlights`}
                    >
                      {track.highlights.map((item) => (
                        <li
                          key={item}
                          className="border border-[#3B3B3B] bg-[#161616] px-2 py-0.5 font-mono text-[11px] text-[#F9F9F9]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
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
