import { ArrowRight, Award, BookOpen, Compass, FileCode2, Layers } from 'lucide-react';
import { LEARNING_HUB } from '../data/siteData';
import { Reveal } from './Reveal';

interface LearningHubSectionProps {
  onExploreHub: () => void;
}

const HUB_ICONS = [BookOpen, Compass, FileCode2, Layers, Award];

export function LearningHubSection({ onExploreHub }: LearningHubSectionProps) {
  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="border-t border-[#3B3B3B] bg-zine-dots py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="from-right">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#44B9D6]">
                04 / Learning Hub Preview
              </p>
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

          <div className="mt-10 grid gap-px bg-[#3B3B3B] border border-[#3B3B3B] sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_HUB.map((item, idx) => {
              const Icon = HUB_ICONS[idx] ?? BookOpen;
              return (
                <article
                  key={item.id}
                  className="sbg-tile bg-[#080808] p-5 hover:bg-[#121212] flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-9 w-9 items-center justify-center border border-[#3B3B3B] bg-[#242424] text-[#44B9D6]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <span className="bg-[#242424] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#F9F9F9]">
                        {item.level}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF6200]">
                        {item.category} • {item.duration}
                      </p>
                      <h3 className="mt-1 font-mono text-lg font-normal text-white">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#A3A3A3]">{item.description}</p>
                  </div>

                  <ul className="flex flex-wrap gap-2" aria-label={`${item.title} topics`}>
                    {item.topics.map((topic) => (
                      <li
                        key={topic}
                        className="font-mono text-[11px] text-[#F9F9F9]"
                      >
                        #{topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
