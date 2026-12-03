import { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Compass,
  Cpu,
  Layers,
  LayoutGrid,
  Smartphone,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/resume';
import { ProjectMockup } from './ProjectMockup';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORY_TABS: {
  id: ProjectCategory;
  label: string;
  icon: typeof LayoutGrid;
}[] = [
  { id: 'All', label: 'All Shots', icon: LayoutGrid },
  { id: 'Enterprise & B2B', label: 'Enterprise & B2B', icon: Building2 },
  { id: 'Business & Travel', label: 'Travel & Tourism', icon: Compass },
  { id: 'Mobile', label: 'Mobile Apps', icon: Smartphone },
  { id: 'AI & IoT', label: 'AI & IoT', icon: Cpu },
];

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const getCount = (cat: ProjectCategory) =>
    cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="work" className="no-print w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <Layers className="h-3.5 w-3.5" />
            Selected Shots
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Featured Engineering Work
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            Production financial, healthcare, B2B travel &amp; ERP platforms, mobile attendance tools,
            and real-time AI/IoT safety systems. Click any shot for the full breakdown.
          </p>
        </div>

        {/* Liquid Glass Segmented Category Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="liquid-card inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5 self-start xl:self-auto"
        >
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = selectedCategory === tab.id;
            const count = getCount(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-cursor={`Filter • ${tab.label}`}
                onClick={() => setSelectedCategory(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-[0_6px_18px_rgba(79,70,229,0.32)]'
                    : 'text-zinc-600 hover:bg-white/60 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-black/6 text-zinc-500 dark:bg-white/10 dark:text-zinc-300'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Liquid Glass Shots Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            data-cursor="View Case Study ↗"
            data-cursor-active="true"
            className="liquid-card liquid-card-hover group flex flex-col justify-between overflow-hidden rounded-3xl p-4 cursor-pointer"
          >
            <div>
              {/* Dribbble Shot Visual Stage */}
              <div
                className={`relative flex min-h-[215px] items-center justify-center overflow-hidden rounded-2xl border border-white/40 bg-gradient-to-br ${project.accentGradient} p-5 transition-transform duration-300 group-hover:scale-[1.01] dark:border-white/10`}
              >
                <div className="w-full max-w-md transition-transform duration-300 group-hover:-translate-y-0.5">
                  <ProjectMockup type={project.mockupType} />
                </div>
              </div>

              {/* Shot Metadata */}
              <div className="mt-4 px-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium backdrop-blur-md ${project.badgeColor}`}
                  >
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 transition group-hover:text-indigo-600 dark:text-zinc-400 dark:group-hover:text-indigo-400">
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {project.subtitle}
                </p>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Tech Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/6 px-1 pt-3.5 dark:border-white/10">
              {project.tech.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="liquid-inner rounded-lg px-2 py-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
              {project.tech.length > 4 && (
                <span className="liquid-inner rounded-lg px-2 py-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  +{project.tech.length - 4}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
