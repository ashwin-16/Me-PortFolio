import { Cpu } from 'lucide-react';
import { SKILL_GROUPS } from '../data/resume';

export function SkillsSection() {
  return (
    <section id="skills" className="no-print w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div>
        <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          <Cpu className="h-3.5 w-3.5" />
          Capabilities
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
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
            data-cursor={`${group.items.length} Skills`}
            className={`liquid-card liquid-card-hover rounded-3xl p-6 ${
              idx === SKILL_GROUPS.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                {group.title}
              </h3>
              <span className="liquid-pill rounded-full px-2.5 py-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-300">
                {group.items.length}
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{group.subtitle}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="liquid-inner rounded-xl px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-indigo-500/40 hover:bg-indigo-500/12 hover:text-indigo-700 dark:text-zinc-200 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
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
