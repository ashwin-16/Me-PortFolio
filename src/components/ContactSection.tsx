import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/resume';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; fallback to mailto/tel links.
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name || 'Recruiter'}`);
    const mailBody = encodeURIComponent(
      `Hi Ashwin,\n\n${message}\n\nBest regards,\n${name}${senderEmail ? `\n${senderEmail}` : ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="no-print w-full px-4 pt-12 pb-20 sm:px-8 sm:pt-16 lg:px-12">
      <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-[0_12px_40px_rgba(15,17,21,0.05)] sm:p-10 dark:border-white/10 dark:bg-zinc-900">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {PROFILE.availability}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                Let&apos;s build something impactful.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Open to Full Stack Software Engineer (.NET / Angular / React) roles in Dubai, UAE
                and remote engineering opportunities.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {/* Email Card */}
              <div className="flex items-center justify-between rounded-2xl border border-black/6 bg-zinc-50 p-3.5 dark:border-white/8 dark:bg-white/[0.03]">
                <a href={PROFILE.emailHref} className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:text-indigo-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-zinc-900 dark:text-white">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="ml-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition hover:text-indigo-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="flex items-center justify-between rounded-2xl border border-black/6 bg-zinc-50 p-3.5 dark:border-white/8 dark:bg-white/[0.03]">
                <a href={PROFILE.phoneHref} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      Phone / WhatsApp
                    </div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {PROFILE.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="ml-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition hover:text-indigo-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Location & Socials */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-2 rounded-2xl border border-black/6 bg-zinc-50 px-3.5 py-3 text-xs font-medium text-zinc-700 dark:border-white/8 dark:bg-white/[0.03] dark:text-zinc-300">
                  <MapPin className="h-4 w-4 shrink-0 text-indigo-500" />
                  <span>{PROFILE.location}</span>
                </div>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-black/6 bg-zinc-50 px-3.5 py-3 text-xs font-semibold text-zinc-800 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/8 dark:bg-white/[0.03] dark:text-zinc-200"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-black/6 bg-zinc-50 px-3.5 py-3 text-xs font-semibold text-zinc-800 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/8 dark:bg-white/[0.03] dark:text-zinc-200"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Message Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-2xl border border-black/6 bg-zinc-50/70 p-5 sm:p-6 lg:col-span-7 dark:border-white/8 dark:bg-white/[0.02]"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-indigo-500 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-indigo-500 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Full Stack Engineer Opportunity — Dubai"
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-indigo-500 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or project..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition focus:border-indigo-500 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {submitted
                  ? 'Opening your mail client with pre-filled details...'
                  : 'Opens directly in your default email app.'}
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-500 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

