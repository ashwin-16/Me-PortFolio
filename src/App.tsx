import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { LiquidCursor } from './components/LiquidCursor';
import { Navbar } from './components/Navbar';
import { ProfessionalSection } from './components/ProfessionalSection';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { WorkShowcase } from './components/WorkShowcase';
import { PROFILE, type ProjectItem } from './data/resume';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return false;
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="relative min-h-screen bg-grid-pattern">
      {/* Ambient Liquid Aurora Backdrop for Glass Refraction */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-liquid-a absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full bg-indigo-400/25 blur-[120px] dark:bg-indigo-600/22" />
        <div className="animate-liquid-b absolute top-1/3 -right-28 h-[32rem] w-[32rem] rounded-full bg-sky-400/22 blur-[120px] dark:bg-cyan-500/16" />
        <div className="animate-liquid-a absolute -bottom-32 left-1/3 h-[28rem] w-[28rem] rounded-full bg-violet-400/20 blur-[120px] dark:bg-violet-600/18" />
      </div>

      <LiquidCursor />

      <Navbar
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
        onOpenResumeModal={() => setResumeOpen(true)}
        resumeOpen={resumeOpen}
      />

      <main>
        <HeroSection onOpenResumeModal={() => setResumeOpen(true)} />
        <WorkShowcase onSelectProject={setSelectedProject} />
        <ProfessionalSection onOpenResumeModal={() => setResumeOpen(true)} />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="no-print border-t border-white/50 bg-white/45 py-8 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/55">
        <div className="flex w-full flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-600 sm:flex-row sm:px-8 lg:px-12 dark:text-zinc-400">
          <div>
            © {new Date().getFullYear()} <strong className="text-zinc-900 dark:text-zinc-200">{PROFILE.name}</strong> —{' '}
            {PROFILE.title} ({PROFILE.location})
          </div>
          <a
            href="#top"
            data-cursor="Back to Top ↑"
            className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium text-zinc-700 transition hover:text-indigo-600 dark:text-zinc-200"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
