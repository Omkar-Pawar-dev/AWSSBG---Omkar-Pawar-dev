import { useState } from 'react';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { STUDENT_PROJECTS, type ProjectItem } from '../data/siteData';
import { Reveal } from './Reveal';

type ProjectFilter = 'All' | ProjectItem['category'];

interface ProjectsSectionProps {
  onViewProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectFilter[] = ['All', 'Cloud', 'AI/ML', 'Web', 'DevOps'];

export function ProjectsSection({ onViewProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectFilter>('All');

  const visibleProjects =
    category === 'All'
      ? STUDENT_PROJECTS
      : STUDENT_PROJECTS.filter((project) => project.category === category);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9900]">
                05 / Student Project Showcase
              </p>
              <h2
                id="projects-heading"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Proof of work over{' '}
                <span className="text-slate-400">certificates on paper.</span>
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Preview starter kits and concept builds our squads are shipping. Student
                submissions open with the Founding Chapter kickoff.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter student projects by category"
              className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-slate-800"
            >
              {CATEGORIES.map((item) => {
                const selected = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    id={`project-tab-${item}`}
                    aria-selected={selected}
                    onClick={() => setCategory(item)}
                    className={`sbg-tab shrink-0 cursor-pointer px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      selected ? 'text-[#FFB84D]' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`project-tab-${category}`}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="builder-card builder-card-hover overflow-hidden rounded-2xl flex flex-col"
              >
                <div
                  className={`h-32 bg-gradient-to-br ${project.gradient} border-b border-slate-800/80 p-5 flex items-end justify-between`}
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-slate-950/60 text-white backdrop-blur-sm">
                    <FolderGit2 className="h-5 w-5 text-[#FF9900]" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-white/15 bg-slate-950/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 gap-5">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>
                    <p className="font-mono text-[11px] text-slate-400">{project.builders}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onViewProject(project)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-amber-500/50 hover:text-[#FFB84D]"
                    >
                      View Project
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setCategory('All')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-700/90 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/50 hover:text-white"
            >
              Explore All Projects
              <ArrowRight className="h-4 w-4 text-[#FF9900]" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
