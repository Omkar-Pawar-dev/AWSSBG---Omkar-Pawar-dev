import { ShieldCheck } from 'lucide-react';
import { COMMUNITY_STATS } from '../data/siteData';
import { Reveal } from './Reveal';

export function CommunityStats() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="border-b border-[#E1E1E1] bg-[#F9F9F9] py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2
              id="stats-heading"
              className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4B5563]"
            >
              Community Snapshot
            </h2>
            <p className="inline-flex items-center gap-1.5 rounded border border-[#0D7A5F]/25 bg-[#EBF7F4] px-2.5 py-1 font-mono text-[11px] text-[#0D7A5F]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Verified numbers only — live counts publish after launch
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {COMMUNITY_STATS.map((stat) => (
              <div
                key={stat.id}
                className="builder-card rounded-md p-4 transition-colors hover:border-[#0073BB]"
              >
                <dt className="text-xs font-medium text-[#4B5563]">{stat.label}</dt>
                <dd className="mt-1.5 font-display text-2xl font-bold text-[#080808] sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-1 font-mono text-[10px] text-[#6B7280]">{stat.note}</p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
