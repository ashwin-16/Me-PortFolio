import { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Eye,
  EyeOff,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/resume';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

const FOCUS_PILLARS = [
  {
    icon: Layers,
    title: 'Enterprise FinTech & Healthcare',
    detail: 'Loan lifecycles, bookings, tokens & RBAC',
  },
  {
    icon: Code2,
    title: 'Frontend Architecture',
    detail: 'Angular 18, React, TypeScript & Figma-to-UI',
  },
  {
    icon: Database,
    title: 'Backend, SQL & DevOps',
    detail: 'ASP.NET Core Web API, SQL Server & Docker CI/CD',
  },
];

export function HeroSection({ onOpenResumeModal }: HeroSectionProps) {
  const [showPhoto, setShowPhoto] = useState(false);

  return (
    <section
      id="top"
      className="no-print w-full px-4 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Editorial Liquid Glass Card */}
        <div
          data-cursor="Full Stack • .NET & React"
          className="liquid-card animate-fade-up relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:col-span-8"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/18 blur-3xl dark:bg-indigo-500/25" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-60 w-60 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/15" />

          <div className="relative flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-medium text-emerald-700 backdrop-blur-md dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {PROFILE.availability}
            </span>
            <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs text-zinc-700 dark:text-zinc-200">
              <MapPin className="h-3.5 w-3.5 text-indigo-500" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="relative mt-6 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.08] dark:text-white">
            Building enterprise{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400">
              .NET, Angular &amp; React
            </span>{' '}
            products that scale.
          </h1>

          <p className="relative mt-5 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
            I&apos;m <strong className="font-semibold text-zinc-950 dark:text-white">{PROFILE.name}</strong> — a{' '}
            {PROFILE.title} with 3 years of experience shipping B2B financial &amp; healthcare platforms,
            travel &amp; ERP applications, and AI-powered mobile/IoT solutions.
          </p>

          {/* Primary Actions */}
          <div className="relative mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              data-cursor="Explore Work ↗"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(79,70,229,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(79,70,229,0.45)]"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResumeModal}
              data-cursor="Open Resume CV"
              className="liquid-pill inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:-translate-y-0.5 hover:border-indigo-500/40 dark:text-zinc-100 cursor-pointer"
            >
              <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>View / Export CV</span>
            </button>

            <div className="flex items-center gap-2 sm:ml-auto">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="LinkedIn ↗"
                aria-label="LinkedIn Profile"
                className="liquid-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl text-zinc-700 transition hover:-translate-y-0.5 hover:text-indigo-600 dark:text-zinc-200 dark:hover:text-indigo-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="GitHub ↗"
                aria-label="GitHub Profile"
                className="liquid-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl text-zinc-700 transition hover:-translate-y-0.5 hover:text-indigo-600 dark:text-zinc-200 dark:hover:text-indigo-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.emailHref}
                data-cursor="Email Ashwin"
                aria-label="Email Ashwin"
                className="liquid-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl text-zinc-700 transition hover:-translate-y-0.5 hover:text-indigo-600 dark:text-zinc-200 dark:hover:text-indigo-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Engineering Snapshot + Optional On-Click Photo Card */}
        <div
          data-cursor={showPhoto ? 'Ashwin Kumar S' : 'Engineering Focus'}
          className="animate-fade-up relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-zinc-900/88 p-5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_18px_48px_rgba(15,23,42,0.28)] backdrop-blur-2xl lg:col-span-4"
        >
          <div className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-indigo-500/25 blur-3xl" />

          {/* Header Bar with View / Hide Photo Toggle */}
          <div className="relative flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-zinc-100 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-amber-400" />
              Engineering Profile
            </span>

            <button
              type="button"
              onClick={() => setShowPhoto((prev) => !prev)}
              data-cursor={showPhoto ? 'Hide Photo' : 'View Photo'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-md transition hover:border-indigo-400/50 hover:bg-indigo-500/25 cursor-pointer"
            >
              {showPhoto ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              <span>{showPhoto ? 'Hide Photo' : 'View Photo'}</span>
            </button>
          </div>

          {showPhoto ? (
            <div className="animate-fade-up relative my-4 overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-zinc-800/75 via-zinc-900/85 to-zinc-950/95 pt-4 shadow-inner">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-radial from-indigo-500/25 to-transparent" />
              <img
                src={PROFILE.portraitUrl}
                alt="Portrait of Ashwin Kumar S"
                className="relative mx-auto h-60 w-full object-contain object-bottom drop-shadow-[0_12px_26px_rgba(0,0,0,0.5)] sm:h-64"
              />
            </div>
          ) : (
            <div className="relative my-4 space-y-2.5">
              {/* Compact Monogram Header */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-500 font-display text-sm font-extrabold text-white shadow-md">
                  AK
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-bold text-white">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-400">{PROFILE.tagline}</div>
                </div>
              </div>

              {/* High-Signal Engineering Focus Pillars */}
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/8 bg-white/[0.04] p-3 transition hover:border-indigo-400/35 hover:bg-white/[0.07]"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-zinc-100">{pillar.title}</div>
                      <div className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                        {pillar.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Core Stack Strip */}
          <div className="relative flex flex-wrap gap-1.5">
            {['Angular 18', 'ASP.NET Core', 'React', 'TypeScript', 'SQL Server'].map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/10 bg-white/8 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Liquid Glass Bento Stats Strip */}
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {PROFILE.stats.map((stat) => (
          <div
            key={stat.label}
            data-cursor={stat.value}
            className="liquid-card liquid-card-hover rounded-2xl px-5 py-4"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </div>
            <div className="mt-1 font-display text-xl font-bold text-zinc-950 sm:text-2xl dark:text-white">
              {stat.value}
            </div>
            <div className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">{stat.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
