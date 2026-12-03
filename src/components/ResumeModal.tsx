import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/resume';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm print:static print:block print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="Ashwin Kumar S Resume"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 text-zinc-900 shadow-2xl sm:p-10 print:max-h-none print:overflow-visible print:rounded-none print:border-0 print:p-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar (hidden when printing) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-zinc-950">
              Curriculum Vitae — {PROFILE.name}
            </h3>
            <p className="text-xs text-zinc-500">
              Print-ready A4 layout • Click Print / Save PDF to download
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable A4 Resume Sheet */}
        <div className="space-y-6 text-sm leading-relaxed text-zinc-800">
          {/* Header */}
          <header className="border-b-2 border-zinc-900 pb-4">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              {PROFILE.name.toUpperCase()}
            </h1>
            <p className="mt-1 font-mono text-xs font-semibold tracking-wider text-indigo-700 uppercase">
              {PROFILE.title} | {PROFILE.tagline}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600">
              <span>{PROFILE.phone}</span>
              <span>•</span>
              <span>{PROFILE.email}</span>
              <span>•</span>
              <span>{PROFILE.location}</span>
              <span>•</span>
              <span>{PROFILE.linkedinLabel}</span>
              <span>•</span>
              <span className="font-semibold text-emerald-700">Availability: Immediate</span>
            </div>
          </header>

          {/* Summary */}
          <section>
            <h2 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold tracking-widest text-zinc-900 uppercase">
              Professional Summary
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-700">{PROFILE.summary}</p>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold tracking-widest text-zinc-900 uppercase">
              Technical Skills
            </h2>
            <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <strong className="font-semibold text-zinc-950">{group.title}:</strong>{' '}
                  <span className="text-zinc-700">{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section>
            <h2 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold tracking-widest text-zinc-900 uppercase">
              Professional Experience
            </h2>
            <div className="mt-3 space-y-4">
              {EXPERIENCE.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-zinc-950">
                      {exp.role} | {exp.company}
                    </div>
                    <div className="font-mono text-xs text-zinc-600">{exp.period}</div>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-zinc-700">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section>
            <h2 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold tracking-widest text-zinc-900 uppercase">
              Selected Projects
            </h2>
            <div className="mt-3 space-y-2.5 text-xs">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <div className="font-semibold text-zinc-950">
                    {proj.title} | {proj.subtitle}
                  </div>
                  {proj.id === 'healthcare' ? (
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-zinc-700">
                      {proj.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-0.5 text-zinc-700">{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section>
              <h2 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold tracking-widest text-zinc-900 uppercase">
                Education
              </h2>
              <div className="mt-2 space-y-2 text-xs">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree}>
                    <div className="font-semibold text-zinc-950">{edu.degree}</div>
                    <div className="text-zinc-700">{edu.institution}</div>
                    <div className="text-zinc-600">
                      {edu.period} | {edu.gpa}
                      {edu.distinction ? ` | ${edu.distinction}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="border-b border-zinc-200 pb-1 font-display text-xs font-bold tracking-widest text-zinc-900 uppercase">
                Certifications
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-zinc-700">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    {c.title} – {c.issuer}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

