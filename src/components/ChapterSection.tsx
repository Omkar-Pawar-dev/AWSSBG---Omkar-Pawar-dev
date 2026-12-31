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
      className="border-t border-[#3B3B3B] bg-zine-dots py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="from-right">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B052FF]">
                06 / Community &amp; Chapter Preview
              </p>
              <h2
                id="chapter-heading"
                className="font-mono text-2xl font-normal tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl"
              >
                Built by students across{' '}
                <span className="text-[#A3A3A3]">every year &amp; branch.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#A3A3A3]">
                Our founding chapter roster is being finalized. Here is how our leadership,
                functional squads, and open builder community operate together.
              </p>
            </div>

            <button
              type="button"
              onClick={onMeetChapter}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 border border-[#3B3B3B] bg-[#080808] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-[#121212]"
            >
              Meet Our Chapter
              <ArrowRight className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-px bg-[#3B3B3B] border border-[#3B3B3B] sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER_ROLES.map((item) => (
              <article
                key={item.id}
                className="sbg-tile bg-[#080808] p-5 hover:bg-[#121212] flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center ${item.accent} font-mono text-sm font-medium`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                      {item.team}
                    </p>
                    <h3 className="font-mono text-base font-normal text-white truncate">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-xs text-[#FF6200]">{item.role}</p>
                  <p className="text-sm leading-relaxed text-[#A3A3A3]">{item.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
