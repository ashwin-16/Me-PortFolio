import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../data/resume';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/15 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${project.badgeColor}`}
            >
              {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-extrabold text-zinc-950 dark:text-white"
            >
              {project.title}
            </h3>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {project.subtitle} • {project.scope}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 transition hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Stage */}
        <div
          className={`mt-5 flex items-center justify-center rounded-2xl bg-gradient-to-br ${project.accentGradient} p-6`}
        >
          <div className="w-full max-w-md">
            <ProjectMockup type={project.mockupType} />
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-black/6 bg-zinc-50 p-3 text-center dark:border-white/8 dark:bg-white/5"
            >
              <div className="font-display text-sm font-bold text-zinc-950 sm:text-base dark:text-white">
                {m.value}
              </div>
              <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Description & Highlights */}
        <div className="mt-5 space-y-4">
          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.description}
          </p>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Key Deliverables
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Technologies Used
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

