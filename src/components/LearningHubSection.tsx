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
      className="border-t border-slate-800/70 bg-[#0A101E]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
                04 / Learning Hub Preview
              </p>
              <h2
                id="learning-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Zero-fluff guides written{' '}
                <span className="text-slate-400">by builders, for builders.</span>
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Everything a student needs to go from opening an AWS account safely to deploying
                real cloud workloads and preparing for certifications.
              </p>
            </div>

            <button
              type="button"
              onClick={onExploreHub}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-5 py-2.5 text-sm font-semibold text-sky-200 transition-all hover:bg-sky-500/20"
            >
              Explore Learning Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNING_HUB.map((item, idx) => {
              const Icon = HUB_ICONS[idx] ?? BookOpen;
              return (
                <article
                  key={item.id}
                  className="builder-card builder-card-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-slate-700 bg-slate-900/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                        {item.level}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300/80">
                        {item.category} • {item.duration}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300">{item.description}</p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5" aria-label={`${item.title} topics`}>
                    {item.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-md bg-slate-900/85 px-2 py-1 font-mono text-[11px] text-slate-300 border border-slate-800"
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
