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
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-[#E1E1E1] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0073BB]">
                05 / Student Project Showcase
              </p>
              <h2
                id="projects-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#080808] sm:text-4xl"
              >
                Proof of work over{' '}
                <span className="text-[#6B7280]">certificates on paper.</span>
              </h2>
              <p className="text-base leading-relaxed text-[#4B5563]">
                Preview starter kits and concept builds our squads are shipping. Student
                submissions open with the Founding Chapter kickoff.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter student projects by category"
              className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#E1E1E1]"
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
                      selected ? 'text-[#0073BB] font-semibold' : 'text-[#6B7280] hover:text-[#080808]'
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
            className="mt-10 grid gap-5 md:grid-cols-2"
          >
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="builder-card builder-card-hover overflow-hidden rounded-lg flex flex-col"
              >
                <div
                  className={`h-28 bg-gradient-to-br ${project.gradient} border-b border-[#E1E1E1] p-5 flex items-end justify-between`}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#D1D5DB] bg-white text-[#080808]">
                    <FolderGit2 className="h-5 w-5 text-[#0073BB]" aria-hidden="true" />
                  </div>
                  <span className="rounded border border-[#D1D5DB] bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#374151]">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 gap-5">
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-semibold text-[#080808]">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B5563]">{project.description}</p>
                    <p className="font-mono text-[11px] text-[#6B7280]">{project.builders}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded border border-[#E1E1E1] bg-[#F9F9F9] px-2 py-0.5 font-mono text-[11px] text-[#374151]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onViewProject(project)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#C5CBD3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#080808] transition-colors hover:border-[#0073BB] hover:text-[#0073BB]"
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
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#C5CBD3] bg-white px-5 py-2.5 text-sm font-semibold text-[#080808] transition-colors hover:border-[#080808] hover:bg-[#F9F9F9]"
            >
              Explore All Projects
              <ArrowRight className="h-4 w-4 text-[#0073BB]" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
