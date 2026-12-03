import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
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
    <div className="min-h-screen bg-grid-pattern">
      <Navbar
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
        onOpenResumeModal={() => setResumeOpen(true)}
      />

      <main>
        <HeroSection onOpenResumeModal={() => setResumeOpen(true)} />
        <WorkShowcase onSelectProject={setSelectedProject} />
        <ProfessionalSection onOpenResumeModal={() => setResumeOpen(true)} />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="no-print border-t border-black/6 bg-white/60 py-8 backdrop-blur-md dark:border-white/8 dark:bg-zinc-950/60">
        <div className="flex w-full flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-8 lg:px-12 dark:text-zinc-400">
          <div>
            © {new Date().getFullYear()} <strong className="text-zinc-800 dark:text-zinc-200">{PROFILE.name}</strong> —{' '}
            {PROFILE.title} ({PROFILE.location})
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-medium text-zinc-700 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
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

