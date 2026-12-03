import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/resume';
import { ProjectMockup } from './ProjectMockup';

interface WorkShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Enterprise & FinTech',
  'Business & Travel',
  'Mobile',
  'AI & IoT',
];

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="work" className="no-print w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <Layers className="h-3.5 w-3.5" />
            Selected Shots
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Featured Engineering Work
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            Production financial systems, B2B travel &amp; ERP platforms, mobile attendance tools, and
            real-time AI/IoT safety systems. Click any shot for the full breakdown.
          </p>
        </div>

        {/* Dribbble-style Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-zinc-950 text-white shadow-sm dark:bg-white dark:text-zinc-950'
                    : 'border border-black/8 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-white/8'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Shots Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => (
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            className={`group flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white p-4 shadow-[0_8px_30px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(15,17,21,0.1)] cursor-pointer dark:border-white/10 dark:bg-zinc-900 dark:hover:border-white/20 ${
              index === 0 && selectedCategory === 'All' ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <div>
              {/* Dribbble Shot Visual Stage */}
              <div
                className={`relative flex min-h-[215px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${project.accentGradient} p-5 transition-transform duration-300 group-hover:scale-[1.01]`}
              >
                <div className="w-full max-w-md transition-transform duration-300 group-hover:-translate-y-0.5">
                  <ProjectMockup type={project.mockupType} />
                </div>
              </div>

              {/* Shot Metadata */}
              <div className="mt-4 px-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${project.badgeColor}`}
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
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-100 px-1 pt-3.5 dark:border-white/8">
              {project.tech.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-700 dark:bg-white/6 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
              {project.tech.length > 4 && (
                <span className="rounded-lg bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-500 dark:bg-white/6 dark:text-zinc-400">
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

