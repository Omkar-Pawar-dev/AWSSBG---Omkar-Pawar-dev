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
      className="border-t border-[#E1E1E1] bg-[#F9F9F9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0073BB]">
                06 / Community &amp; Chapter Preview
              </p>
              <h2
                id="chapter-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl"
              >
                Built by students across{' '}
                <span className="text-[#6B7280]">every year &amp; branch.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#4B5563]">
                Our founding chapter roster is being finalized. Here is how our leadership,
                functional squads, and open builder community operate together.
              </p>
            </div>

            <button
              type="button"
              onClick={onMeetChapter}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-[#C5CBD3] bg-white px-4 py-2.5 text-sm font-semibold text-[#080808] transition-colors hover:border-[#0073BB] hover:text-[#0073BB]"
            >
              Meet Our Chapter
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER_ROLES.map((item) => (
              <article
                key={item.id}
                className="builder-card builder-card-hover rounded-lg p-5 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${item.accent} font-display text-sm font-bold`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                      {item.team}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#080808] truncate">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0073BB]">{item.role}</p>
                  <p className="text-sm leading-relaxed text-[#4B5563]">{item.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
