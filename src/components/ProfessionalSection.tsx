import { useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  LayoutList,
  Printer,
} from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from '../data/resume';

interface ProfessionalSectionProps {
  onOpenResumeModal: () => void;
}

type ProfessionalTab = 'all' | 'experience' | 'education' | 'certifications';

const PROFESSIONAL_TABS: {
  id: ProfessionalTab;
  label: string;
  icon: typeof LayoutList;
  count?: number;
}[] = [
  { id: 'all', label: 'Complete Profile', icon: LayoutList },
  { id: 'experience', label: 'Experience', icon: Briefcase, count: EXPERIENCE.length },
  { id: 'education', label: 'Education', icon: GraduationCap, count: EDUCATION.length },
  { id: 'certifications', label: 'Certifications', icon: Award, count: CERTIFICATIONS.length },
];

export function ProfessionalSection({ onOpenResumeModal }: ProfessionalSectionProps) {
  const [activeTab, setActiveTab] = useState<ProfessionalTab>('all');

  const showExperience = activeTab === 'all' || activeTab === 'experience';
  const showEducation = activeTab === 'all' || activeTab === 'education';
  const showCertifications = activeTab === 'all' || activeTab === 'certifications';

  return (
    <section
      id="professional"
      className="no-print w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12"
    >
      {/* Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <Briefcase className="h-3.5 w-3.5" />
            Professional Profile
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Experience &amp; Credentials
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            3 years of full-stack software delivery across enterprise FinTech, healthcare, B2B
            travel &amp; ERP platforms, and applied AI/IoT systems.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Liquid Glass Professional Tabs */}
          <div
            role="tablist"
            aria-label="Professional profile sections"
            className="liquid-card inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5"
          >
            {PROFESSIONAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-cursor={`Tab • ${tab.label}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-[0_6px_18px_rgba(79,70,229,0.32)]'
                      : 'text-zinc-600 hover:bg-white/60 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                  {typeof tab.count === 'number' && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-black/6 text-zinc-500 dark:bg-white/10 dark:text-zinc-300'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenResumeModal}
            data-cursor="Print / Save PDF"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-800 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:from-indigo-600 hover:to-violet-600 dark:from-white dark:to-zinc-200 dark:text-zinc-950 dark:hover:from-indigo-400 dark:hover:to-violet-400 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Full Resume / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Professional Summary Liquid Bento */}
      <div className="liquid-card mt-8 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/12 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <FileText className="h-3.5 w-3.5" />
              Professional Summary
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              {PROFILE.summary}
            </p>
          </div>

          <div className="liquid-inner flex shrink-0 items-center gap-4 rounded-2xl p-4">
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
      {showExperience && (
        <div className="mt-8 space-y-5">
          {EXPERIENCE.map((item, idx) => (
            <div key={item.id} className="liquid-card liquid-card-hover rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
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

                <span className="liquid-inner inline-flex shrink-0 items-center self-start rounded-xl px-3 py-1.5 font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                  {item.period}
                </span>
              </div>

              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">{item.summary}</p>

              <ul className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="liquid-inner flex items-start gap-2.5 rounded-2xl p-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-black/6 pt-4 dark:border-white/10">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="liquid-inner rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Education & Certifications */}
      {(showEducation || showCertifications) && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education */}
          {showEducation && (
            <div
              className={`liquid-card rounded-3xl p-6 sm:p-7 ${
                showCertifications ? 'lg:col-span-7' : 'lg:col-span-12'
              }`}
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>

              <div className="mt-4 space-y-4">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="liquid-inner rounded-2xl p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                          {edu.degree}
                        </h4>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300">{edu.institution}</p>
                      </div>
                      <span className="liquid-pill rounded-lg px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-200">
                        {edu.period}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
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
          )}

          {/* Certifications */}
          {showCertifications && (
            <div
              className={`liquid-card flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                showEducation ? 'lg:col-span-5' : 'lg:col-span-12'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  <Award className="h-4 w-4" />
                  Certifications
                </div>

                <div className="mt-4 space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.title} className="liquid-inner rounded-2xl p-4">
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

              <div className="mt-5 rounded-2xl border border-white/25 bg-gradient-to-br from-indigo-600/90 to-violet-600/90 p-4 text-white shadow-[0_10px_30px_rgba(79,70,229,0.3)] backdrop-blur-xl">
                <div className="font-mono text-[11px] uppercase tracking-wider opacity-85">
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
          )}
        </div>
      )}
    </section>
  );
}
