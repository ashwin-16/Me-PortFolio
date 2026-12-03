import { Cpu } from 'lucide-react';
import { SKILL_GROUPS } from '../data/resume';

export function SkillsSection() {
  return (
    <section id="skills" className="no-print w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Cpu className="h-3.5 w-3.5" />
          Capabilities
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          Technical Skills Matrix
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
          Full-stack engineering toolkit spanning frontend frameworks, .NET APIs, SQL databases,
          DevOps pipelines, and applied AI/ML &amp; IoT.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => (
          <div
            key={group.id}
            className={`rounded-3xl border border-black/8 bg-white p-6 shadow-[0_6px_24px_rgba(15,17,21,0.03)] transition hover:-translate-y-0.5 hover:border-indigo-500/30 dark:border-white/10 dark:bg-zinc-900 ${
              idx === SKILL_GROUPS.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                {group.title}
              </h3>
              <span className="font-mono text-xs text-zinc-400">{group.items.length}</span>
            </div>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{group.subtitle}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-indigo-500/40 hover:bg-indigo-50 hover:text-indigo-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

