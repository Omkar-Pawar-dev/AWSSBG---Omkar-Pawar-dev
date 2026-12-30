import { ShieldCheck } from 'lucide-react';
import { COMMUNITY_STATS } from '../data/siteData';
import { Reveal } from './Reveal';

export function CommunityStats() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="border-b border-slate-800/70 bg-[#0A101E]/75 py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2
              id="stats-heading"
              className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-400"
            >
              Community Snapshot
            </h2>
            <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Verified numbers only — live counts publish after launch
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
            {COMMUNITY_STATS.map((stat) => (
              <div
                key={stat.id}
                className="builder-card rounded-2xl p-4 transition-colors hover:border-amber-500/30"
              >
                <dt className="text-xs font-medium text-slate-400">{stat.label}</dt>
                <dd className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-1 font-mono text-[10px] text-slate-500">{stat.note}</p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
