import { type CSSProperties } from 'react';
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
        <article className="flex h-full flex-col">
          {/* Colored Header Bar */}
          <div
            className="flex items-center justify-between border-b border-[#3B3B3B] px-4 py-2"
            style={{ backgroundColor: accent }}
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#080808]">
              Guide 0{idx + 1} / 0{LEARNING_HUB.length}
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#080808]">
              {item.level} {isActive ? '• FRONT' : ''}
            </span>
          </div>

          {/* Card Body */}
          <div className="flex flex-1 flex-col justify-between gap-5 p-6">
            <div className="space-y-3.5">
              <div className="flex items-center gap-3">
                <div
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border bg-[#161616]"
                  style={{ borderColor: accent, color: accent }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF6200]">
                  {item.category} • {item.duration}
                </p>
              </div>

              <h3 className="font-mono text-xl font-normal text-white">{item.title}</h3>

              <p className="text-sm leading-relaxed text-[#A3A3A3]">{item.description}</p>
            </div>

            <ul
              className="flex flex-wrap gap-2 border-t border-[#242424] pt-3"
              aria-label={`${item.title} topics`}
            >
              {item.topics.map((topic) => (
                <li
                  key={topic}
                  className="border border-[#3B3B3B] bg-[#161616] px-2 py-0.5 font-mono text-[11px] text-[#F9F9F9]"
                >
                  #{topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ),
    };
  });

  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="border-t border-[#3B3B3B] bg-zine-dots py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="sbg-deck-frame p-6 sm:p-8 lg:p-10"
          style={{ '--deck-accent': '#44B9D6' } as CSSProperties}
        >
          <div className="flex flex-col gap-6 border-b border-[#3B3B3B] pb-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#44B9D6] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#080808]">
                  Fan Stack 01
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#44B9D6]">
                  04 / Learning Hub Preview
                </p>
              </div>
              <h2
                id="learning-heading"
                className="font-mono text-2xl font-normal tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl"
              >
                Zero-fluff guides written{' '}
                <span className="text-[#A3A3A3]">by builders, for builders.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#A3A3A3]">
                Everything a student needs to go from opening an AWS account safely to deploying
                real cloud workloads and preparing for certifications.
              </p>
            </div>

            <button
              type="button"
              onClick={onExploreHub}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 border border-white bg-white px-4 py-2 text-sm font-medium text-[#080808] transition-colors hover:bg-[#FF6200] hover:border-[#FF6200]"
            >
              Explore Learning Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6">
            <FanDeck
              items={deckItems}
              ariaLabel="Learning Hub guides deck"
              accent="#44B9D6"
              minHeightClass="min-h-[340px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
