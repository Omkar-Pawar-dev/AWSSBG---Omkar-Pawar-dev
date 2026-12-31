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
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#3B3B3B] bg-transparent py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="from-left">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF6200]">
                05 / Student Project Showcase
              </p>
              <h2
                id="projects-heading"
                className="font-mono text-2xl font-normal tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl"
              >
                Proof of work over{' '}
                <span className="text-[#A3A3A3]">certificates on paper.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#A3A3A3]">
                Preview starter kits and concept builds our squads are shipping. Student
                submissions open with the Founding Chapter kickoff.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter student projects by category"
              className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#3B3B3B]"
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
                    className={`sbg-tab shrink-0 cursor-pointer px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                      selected ? 'text-white' : 'text-[#A3A3A3] hover:text-white'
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
            className="mt-10 grid gap-px bg-[#3B3B3B] border border-[#3B3B3B] md:grid-cols-2"
          >
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="bg-[#080808] transition-colors hover:bg-[#121212] flex flex-col"
              >
                <div
                  className={`h-28 bg-gradient-to-br ${project.gradient} border-b border-[#3B3B3B] p-5 flex items-end justify-between`}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center border border-[#3B3B3B] bg-[#080808] text-white">
                    <FolderGit2 className="h-5 w-5 text-[#FF6200]" aria-hidden="true" />
                  </div>
                  <span className="bg-[#242424] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#F9F9F9]">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 gap-5">
                  <div className="space-y-2">
                    <h3 className="font-mono text-lg font-normal text-white">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A3A3A3]">{project.description}</p>
                    <p className="font-mono text-[11px] text-[#737373]">{project.builders}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="bg-[#242424] px-2 py-0.5 font-mono text-[11px] text-[#F9F9F9]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onViewProject(project)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#3B3B3B] bg-[#080808] px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:border-white"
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
              className="inline-flex cursor-pointer items-center gap-2 border border-[#3B3B3B] bg-[#080808] px-5 py-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-[#121212]"
            >
              Explore All Projects
              <ArrowRight className="h-4 w-4 text-[#FF6200]" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
