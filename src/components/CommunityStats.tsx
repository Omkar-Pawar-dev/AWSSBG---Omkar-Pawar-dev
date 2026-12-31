import { ShieldCheck } from 'lucide-react';
import { COMMUNITY_STATS } from '../data/siteData';
import { Reveal } from './Reveal';

export function CommunityStats() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="border-b border-[#3B3B3B] bg-[#080808]/75 py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="wipe">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2
              id="stats-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A3A3]"
            >
              Community Snapshot
            </h2>
            <p className="inline-flex items-center gap-1.5 bg-[#242424] px-2.5 py-1 font-mono text-xs text-[#F9F9F9]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
              Verified numbers only — live counts publish after launch
            </p>
          </div>
        </Reveal>

        <dl className="grid grid-cols-2 gap-px bg-[#3B3B3B] border border-[#3B3B3B] sm:grid-cols-3 lg:grid-cols-6">
          {COMMUNITY_STATS.map((stat, idx) => {
            const dirs = ['from-left', 'from-top', 'pop-in', 'tilt-snap', 'from-top', 'from-right'] as const;
            return (
              <Reveal
                key={stat.id}
                variant={dirs[idx % dirs.length]}
                delay={idx * 45}
                className="bg-[#080808]/90 p-4 transition-colors hover:bg-[#121212]"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#A3A3A3]">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-mono text-2xl font-normal text-white sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-1 font-mono text-[10px] text-[#737373]">{stat.note}</p>
              </Reveal>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
