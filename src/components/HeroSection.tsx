import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/resume';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export function HeroSection({ onOpenResumeModal }: HeroSectionProps) {
  return (
    <section id="top" className="no-print w-full px-4 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Editorial Card */}
        <div className="animate-fade-up relative overflow-hidden rounded-3xl border border-black/8 bg-white p-7 shadow-[0_12px_40px_rgba(15,17,21,0.05)] sm:p-10 lg:col-span-8 dark:border-white/10 dark:bg-zinc-900">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/20" />

          <div className="relative flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <MapPin className="h-3.5 w-3.5 text-indigo-500" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.08] dark:text-white">
            Building enterprise{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400">
              .NET, Angular &amp; React
            </span>{' '}
            products that scale.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
            I&apos;m <strong className="font-semibold text-zinc-900 dark:text-white">{PROFILE.name}</strong> — a{' '}
            {PROFILE.title} with 3 years of experience shipping B2B financial platforms, travel &amp; ERP
            applications, and AI-powered mobile/IoT solutions.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-2xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-zinc-950"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white dark:border-white/12 dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/10 cursor-pointer"
            >
              <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>View / Export CV</span>
            </button>

            <div className="flex items-center gap-2 sm:ml-auto">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-indigo-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-indigo-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.emailHref}
                aria-label="Email Ashwin"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:text-indigo-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Portrait & Identity Bento Card */}
        <div className="animate-fade-up flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-zinc-900 p-5 text-white shadow-[0_12px_40px_rgba(15,17,21,0.12)] lg:col-span-4 dark:border-white/10">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-zinc-200">
              <Sparkles className="h-3 w-3 text-amber-400" />
              Full Stack Engineer
            </span>
            <span className="font-mono text-[11px] text-zinc-400">v2.0 • 2026</span>
          </div>

          <div className="relative my-4 overflow-hidden rounded-2xl bg-gradient-to-b from-zinc-800/80 via-zinc-900 to-zinc-950 pt-4 ring-1 ring-white/10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-radial from-indigo-500/20 to-transparent" />
            <img
              src={PROFILE.portraitUrl}
              alt="Portrait of Ashwin Kumar S"
              className="relative mx-auto h-64 w-full object-contain object-bottom drop-shadow-[0_10px_25px_rgba(0,0,0,0.45)] sm:h-72"
            />
          </div>

          <div className="mb-3">
            <div className="font-display text-lg font-bold tracking-tight text-white">
              {PROFILE.name}
            </div>
            <div className="font-mono text-xs text-zinc-400">{PROFILE.tagline}</div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['Angular 18', 'ASP.NET Core', 'React', 'TypeScript', 'SQL Server'].map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[11px] text-zinc-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Stats Strip */}
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {PROFILE.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-black/8 bg-white px-5 py-4 shadow-[0_4px_20px_rgba(15,17,21,0.03)] dark:border-white/10 dark:bg-zinc-900"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </div>
            <div className="mt-1 font-display text-xl font-bold text-zinc-950 sm:text-2xl dark:text-white">
              {stat.value}
            </div>
            <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{stat.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

