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
      className="border-t border-[#E1E1E1] bg-[#F9F9F9] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0073BB]">
                04 / Learning Hub Preview
              </p>
              <h2
                id="learning-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl"
              >
                Zero-fluff guides written{' '}
                <span className="text-[#6B7280]">by builders, for builders.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#4B5563]">
                Everything a student needs to go from opening an AWS account safely to deploying
                real cloud workloads and preparing for certifications.
              </p>
            </div>

            <button
              type="button"
              onClick={onExploreHub}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-[#0073BB] bg-white px-4 py-2.5 text-sm font-semibold text-[#0073BB] transition-colors hover:bg-[#0073BB] hover:text-white"
            >
              Explore Learning Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_HUB.map((item, idx) => {
              const Icon = HUB_ICONS[idx] ?? BookOpen;
              return (
                <article
                  key={item.id}
                  className="builder-card builder-card-hover rounded-lg p-5 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#0073BB]/25 bg-[#0073BB]/8 text-[#0073BB]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <span className="rounded border border-[#E1E1E1] bg-[#F9F9F9] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                        {item.level}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#0073BB]">
                        {item.category} • {item.duration}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#080808]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4B5563]">{item.description}</p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5" aria-label={`${item.title} topics`}>
                    {item.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded border border-[#E1E1E1] bg-[#F9F9F9] px-2 py-0.5 font-mono text-[11px] text-[#374151]"
                      >
                        {topic}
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
