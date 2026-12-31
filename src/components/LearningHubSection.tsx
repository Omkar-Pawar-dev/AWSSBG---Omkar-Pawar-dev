import { ArrowRight, Award, BookOpen, Compass, FileCode2, Layers } from 'lucide-react';
import { LEARNING_HUB } from '../data/siteData';
import { FanDeck } from './FanDeck';

interface LearningHubSectionProps {
  onExploreHub: () => void;
}

const HUB_ICONS = [BookOpen, Compass, FileCode2, Layers, Award];
const HUB_ACCENTS = ['#44B9D6', '#FF6200', '#34D399', '#B052FF', '#FFFFFF'] as const;

export function LearningHubSection({ onExploreHub }: LearningHubSectionProps) {
  const deckItems = LEARNING_HUB.map((item, idx) => {
    const Icon = HUB_ICONS[idx] ?? BookOpen;
    const accent = HUB_ACCENTS[idx % HUB_ACCENTS.length] ?? '#44B9D6';

    return {
      id: item.id,
      accent,
      label: item.title,
      render: (isActive: boolean) => (
        <article className="relative flex min-h-[340px] flex-col justify-between overflow-hidden">
          {/* Oversized Chapter Watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-2 top-8 font-mono text-[7rem] font-bold leading-none opacity-[0.06]"
            style={{ color: accent }}
          >
            0{idx + 1}
          </span>

          {/* Thin Accent Top Rule + Pocket Manual Metadata */}
          <div style={{ borderTopColor: accent }} className="border-t-4 px-5 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-b-[#242424]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: accent }}>
              Field Guide 0{idx + 1}
            </span>
            <span className="border border-[#3B3B3B] bg-[#161616] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F9F9F9]">
              {item.level}
            </span>
          </div>

          {/* Portrait Body */}
          <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
            <div className="space-y-3">
              <div
                className="inline-flex h-11 w-11 items-center justify-center border bg-[#141414]"
                style={{ borderColor: accent, color: accent }}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  {item.category} • {item.duration}
                </p>
                <h3 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-white">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#A3A3A3]">{item.description}</p>
            </div>

            <div className="space-y-3">
              <ul
                className="flex flex-wrap gap-1.5"
                aria-label={`${item.title} topics`}
              >
                {item.topics.map((topic) => (
                  <li
                    key={topic}
                    className="font-mono text-[11px] text-[#E5E5E5]"
                  >
                    #{topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                  </li>
                ))}
              </ul>

              {/* Pocket-Handbook Progress Segments */}
              <div className="flex gap-1 pt-1" aria-hidden="true">
                {LEARNING_HUB.map((seg, segIdx) => (
                  <span
                    key={seg.id}
                    className="h-1 flex-1"
                    style={{
                      backgroundColor: segIdx <= idx ? accent : '#242424',
                      opacity: isActive ? 1 : 0.65,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </article>
      ),
    };
  });

  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Open Centered Header — no outer deck frame box */}
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#44B9D6]">
            04 / Learning Hub Preview
          </p>
          <h2
            id="learning-heading"
            className="text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl"
          >
            Zero-fluff guides written{' '}
            <span className="text-[#44B9D6]">by builders, for builders.</span>
          </h2>
          <p className="text-base leading-relaxed text-[#A3A3A3]">
            Swipe through our pocket field guides covering AWS fundamentals, cloud roadmaps,
            tutorials, service cheatsheets, and certification prep.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={onExploreHub}
              className="sbg-btn-secondary inline-flex cursor-pointer items-center gap-2 border border-white bg-white px-5 py-2 text-sm font-medium text-[#080808] hover:border-[#44B9D6] hover:bg-[#44B9D6]"
            >
              Explore Learning Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10">
          <FanDeck
            items={deckItems}
            ariaLabel="Learning Hub guides deck"
            accent="#44B9D6"
            minHeightClass="min-h-[380px]"
            cardWidthClass="max-w-[26rem]"
          />
        </div>
      </div>
    </section>
  );
}
