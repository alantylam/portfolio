import { ArchitectureShowcase } from './components/ArchitectureShowcase';
import { EducationContact } from './components/EducationContact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { progress, scrolled, activeSection } = useScrollProgress();

  return (
    <div className="app-shell">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        progress={progress}
        scrolled={scrolled}
        activeSection={activeSection}
      />
      <main>
        <Hero />
        <Experience />
        <ArchitectureShowcase />
        <Projects />
        <Skills />
        <EducationContact />
      </main>
    </div>
  );
}

export default App;
