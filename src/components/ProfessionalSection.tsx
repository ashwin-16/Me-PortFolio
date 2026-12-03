import { Award, Briefcase, CheckCircle2, FileText, GraduationCap, Printer } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from '../data/resume';

interface ProfessionalSectionProps {
  onOpenResumeModal: () => void;
}

export function ProfessionalSection({ onOpenResumeModal }: ProfessionalSectionProps) {
  return (
    <section id="professional" className="no-print w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <Briefcase className="h-3.5 w-3.5" />
            Professional Profile
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Experience &amp; Credentials
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            3 years of full-stack software delivery across enterprise FinTech, B2B travel &amp; ERP
            platforms, and applied AI/IoT systems.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenResumeModal}
          className="inline-flex items-center gap-2 self-start rounded-2xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-600 sm:self-auto dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>Full Resume / Save PDF</span>
        </button>
      </div>

      {/* Professional Summary Bento */}
      <div className="mt-8 rounded-3xl border border-black/8 bg-white p-6 shadow-[0_8px_30px_rgba(15,17,21,0.04)] sm:p-8 dark:border-white/10 dark:bg-zinc-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <FileText className="h-3.5 w-3.5" />
              Professional Summary
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              {PROFILE.summary}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-black/6 bg-zinc-50 p-4 dark:border-white/8 dark:bg-white/5">
            <img
              src={PROFILE.avatarUrl}
              alt="Ashwin developer avatar"
              className="h-16 w-16 rounded-xl object-contain"
            />
            <div>
              <div className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                {PROFILE.availability}
              </div>
              <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {PROFILE.location}
              </div>
              <div className="mt-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                Ready for Full-Time Roles
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="mt-8 space-y-5">
        {EXPERIENCE.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-3xl border border-black/8 bg-white p-6 shadow-[0_8px_30px_rgba(15,17,21,0.04)] transition hover:border-indigo-500/30 sm:p-8 dark:border-white/10 dark:bg-zinc-900"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white dark:bg-white dark:text-zinc-950">
                    0{idx + 1} • {item.type}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {item.location}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-bold text-zinc-950 sm:text-2xl dark:text-white">
                  {item.role}
                </h3>
                <p className="font-medium text-indigo-600 dark:text-indigo-400">{item.company}</p>
              </div>

              <span className="inline-flex shrink-0 items-center self-start rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
                {item.period}
              </span>
            </div>

            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{item.summary}</p>

            <ul className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 rounded-2xl bg-zinc-50/80 p-3 text-sm leading-relaxed text-zinc-700 dark:bg-white/[0.03] dark:text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-4 dark:border-white/8">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:bg-white/6 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education & Certifications */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Education */}
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-[0_8px_30px_rgba(15,17,21,0.04)] sm:p-7 lg:col-span-7 dark:border-white/10 dark:bg-zinc-900">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <GraduationCap className="h-4 w-4" />
            Education
          </div>

          <div className="mt-4 space-y-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-black/6 bg-zinc-50 p-4 dark:border-white/8 dark:bg-white/[0.03]"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300">{edu.institution}</p>
                  </div>
                  <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 ring-1 ring-black/6 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-white/10">
                    {edu.period}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-500/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {edu.gpa}
                  </span>
                  {edu.distinction && (
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
                      ★ {edu.distinction}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-6 shadow-[0_8px_30px_rgba(15,17,21,0.04)] sm:p-7 lg:col-span-5 dark:border-white/10 dark:bg-zinc-900">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Award className="h-4 w-4" />
              Certifications
            </div>

            <div className="mt-4 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border border-black/6 bg-zinc-50 p-4 dark:border-white/8 dark:bg-white/[0.03]"
                >
                  <div className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                    {cert.title}
                  </div>
                  <div className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    Issued by {cert.issuer}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white">
            <div className="font-mono text-[11px] uppercase tracking-wider opacity-80">
              Academic Excellence
            </div>
            <div className="mt-1 font-display text-base font-bold">
              MCA Fifth Rank Holder — 2024
            </div>
            <p className="mt-1 text-xs text-indigo-100">
              Saintgits College of Engineering, KTU • Graduated with 8.64 / 10 GPA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

