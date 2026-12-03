import { useState, useEffect } from 'react';
import {
  Briefcase,
  Cpu,
  FileText,
  Layers,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/resume';

interface NavbarProps {
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenResumeModal: () => void;
  resumeOpen: boolean;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#top', icon: User, pageTitle: 'Ashwin Kumar S • Full Stack Portfolio' },
  { label: 'Work', href: '#work', icon: Layers, pageTitle: 'Ashwin Kumar S • Selected Work' },
  { label: 'Professional', href: '#professional', icon: Briefcase, pageTitle: 'Ashwin Kumar S • Professional & CV' },
  { label: 'Skills', href: '#skills', icon: Cpu, pageTitle: 'Ashwin Kumar S • Tech Stack' },
  { label: 'Contact', href: '#contact', icon: Mail, pageTitle: 'Ashwin Kumar S • Contact' },
];

export function Navbar({ darkMode, onToggleDark, onOpenResumeModal, resumeOpen }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#top');

  useEffect(() => {
    const ids = ['work', 'professional', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 170;
      let current = '#top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (resumeOpen) {
      document.title = 'Ashwin Kumar S • Resume CV';
      return;
    }
    const matched = NAV_LINKS.find((l) => l.href === activeSection);
    document.title = matched ? matched.pageTitle : 'Ashwin Kumar S • Full Stack Portfolio';
  }, [activeSection, resumeOpen]);

  return (
    <header className="no-print sticky top-3 sm:top-4 z-40 w-full px-4 sm:px-8 lg:px-12">
      <div className="liquid-card flex items-center justify-between rounded-2xl px-3.5 py-2.5">
        {/* Brand */}
        <a
          href="#top"
          data-cursor="Ashwin • Top"
          className="group flex items-center gap-2.5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 text-white shadow-sm ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-105">
            <User className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
              {PROFILE.name}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Dubai, UAE
            </span>
          </div>
        </a>

        {/* Liquid Glass Segmented Tab Dock */}
        <nav
          aria-label="Primary"
          className="liquid-inner hidden items-center gap-1 rounded-2xl p-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                data-cursor={`Go to ${link.label}`}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-[0_6px_18px_rgba(79,70,229,0.35)]'
                    : 'text-zinc-600 hover:bg-white/60 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResumeModal}
            data-cursor="Open Resume CV"
            className="liquid-pill hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-800 transition hover:border-indigo-500/40 hover:text-indigo-700 dark:text-zinc-100 dark:hover:text-indigo-300 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Resume CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            data-cursor={darkMode ? 'Light Glass' : 'Dark Glass'}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-zinc-700 transition hover:text-indigo-600 dark:text-zinc-200 dark:hover:text-indigo-300 cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-xl text-zinc-700 md:hidden dark:text-zinc-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="liquid-card mt-2 rounded-2xl p-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                      : 'text-zinc-700 hover:bg-white/60 dark:text-zinc-200 dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResumeModal();
              }}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-3.5 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-zinc-900 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              View / Print Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
