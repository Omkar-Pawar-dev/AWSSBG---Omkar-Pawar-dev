import { ArrowRight } from 'lucide-react';
import { CHAPTER_ROLES } from '../data/siteData';
import { Reveal } from './Reveal';

interface ChapterSectionProps {
  onMeetChapter: () => void;
}

export function ChapterSection({ onMeetChapter }: ChapterSectionProps) {
  return (
    <section
      id="chapter"
      aria-labelledby="chapter-heading"
      className="border-t border-slate-800/70 bg-[#0A101E]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
                06 / Community &amp; Chapter Preview
              </p>
              <h2
                id="chapter-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Built by students across{' '}
                <span className="text-slate-400">every year &amp; branch.</span>
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Our founding chapter roster is being finalized. Here is how our leadership,
                functional squads, and open builder community operate together.
              </p>
            </div>

            <button
              type="button"
              onClick={onMeetChapter}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-amber-500/50 hover:bg-slate-800"
            >
              Meet Our Chapter
              <ArrowRight className="h-4 w-4 text-[#FF9900]" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER_ROLES.map((item) => (
              <article
                key={item.id}
                className="builder-card builder-card-hover rounded-2xl p-6 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} font-display text-sm font-bold text-slate-950 shadow-lg`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {item.team}
                    </p>
                    <h3 className="font-display text-base font-semibold text-white truncate">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#FFB84D]">{item.role}</p>
                  <p className="text-sm leading-relaxed text-slate-300">{item.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
