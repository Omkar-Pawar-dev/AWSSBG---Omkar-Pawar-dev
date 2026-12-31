import { useState } from 'react';
import { ArrowRight, FolderGit2, GitBranch, Terminal } from 'lucide-react';
import { STUDENT_PROJECTS, type ProjectItem } from '../data/siteData';
import { FanDeck } from './FanDeck';

type ProjectFilter = 'All' | ProjectItem['category'];

interface ProjectsSectionProps {
  onViewProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectFilter[] = ['All', 'Cloud', 'AI/ML', 'Web', 'DevOps'];

const CATEGORY_ACCENT: Record<ProjectItem['category'], string> = {
  Cloud: '#FF6200',
  'AI/ML': '#B052FF',
  Web: '#44B9D6',
  DevOps: '#34D399',
};

export function ProjectsSection({ onViewProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectFilter>('All');

  const visibleProjects =
    category === 'All'
      ? STUDENT_PROJECTS
      : STUDENT_PROJECTS.filter((project) => project.category === category);

  const deckItems = visibleProjects.map((project, idx) => {
    const accent = CATEGORY_ACCENT[project.category] ?? '#FF6200';
    return {
      id: project.id,
      accent,
      label: project.name,
      render: (isActive: boolean) => (
        <article className="flex flex-col">
          {/* Landscape Repo / Browser Window Titlebar */}
          <div className="flex items-center justify-between gap-2 border-b border-[#3B3B3B] bg-[#161616] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <Terminal className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span className="truncate font-mono text-[11px] text-[#E5E5E5]">
                ~/projects/{project.id}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden items-center gap-1 font-mono text-[10px] text-[#A3A3A3] sm:inline-flex">
                <GitBranch className="h-3 w-3" aria-hidden="true" />
                main
              </span>
              <span
                className="px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#080808]"
                style={{ backgroundColor: accent }}
              >
                {project.category}
              </span>
            </div>
          </div>

          {/* Preview Banner Strip */}
          <div
            className={`relative flex h-24 items-end justify-between bg-gradient-to-br ${project.gradient} border-b border-[#2A2A2A] px-5 py-3.5`}
          >
            <div className="inline-flex h-10 w-10 items-center justify-center border border-[#3B3B3B] bg-[#080808]">
              <FolderGit2 className="h-5 w-5" style={{ color: accent }} aria-hidden="true" />
            </div>
            <span className="border border-[#3B3B3B] bg-[#080808]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A3A3A3]">
              Build {String(idx + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}
            </span>
          </div>

          {/* Window Body */}
          <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="space-y-2">
              <h3 className="font-mono text-xl font-normal text-white">{project.name}</h3>
              <p className="text-sm leading-relaxed text-[#A3A3A3]">{project.description}</p>
              <p className="font-mono text-[11px] text-[#737373]">{project.builders}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] pt-3">
              <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="border border-[#3B3B3B] bg-[#161616] px-2 py-0.5 font-mono text-[11px] text-[#F9F9F9]"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                tabIndex={isActive ? 0 : -1}
                onClick={() => onViewProject(project)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-white bg-white px-3.5 py-1.5 text-sm font-medium text-[#080808] transition-colors hover:border-[#FF6200] hover:bg-[#FF6200]"
              >
                View Project
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      ),
    };
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-paper-zine border-y-2 border-[#080808] py-20 text-[#080808] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="inline-block bg-[#080808] px-2 py-0.5 font-mono text-xs uppercase tracking-[0.2em] text-[#FF6200]">
              05 / Student Project Showcase
            </p>
            <h2
              id="projects-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-[#080808] sm:text-4xl"
            >
              Proof of work over{' '}
              <span className="text-[#525252]">certificates on paper.</span>
            </h2>
            <p className="text-base leading-relaxed text-[#404040]">
              Repo-window builds popping off the blueprint grid. Filter by track and swipe
              through what our squads are shipping.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter student projects by category"
            className="flex shrink-0 items-center gap-1 overflow-x-auto no-scrollbar border-b border-[#080808]/25"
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
                  className={`sbg-tab shrink-0 cursor-pointer px-3.5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                    selected ? 'text-[#080808]' : 'text-[#525252] hover:text-[#080808]'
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
          className="mt-8"
        >
          <FanDeck
            items={deckItems}
            ariaLabel="Student project showcase deck"
            accent="#FF6200"
            minHeightClass="min-h-[340px]"
            cardWidthClass="max-w-[40rem]"
            resetKey={category}
            tone="light"
          />
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setCategory('All')}
            className="sbg-btn-primary inline-flex cursor-pointer items-center gap-2 border border-[#080808] bg-[#080808] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#FF6200] hover:text-[#080808]"
          >
            Explore All Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
