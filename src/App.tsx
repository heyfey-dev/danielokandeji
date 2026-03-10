
import { useTheme } from './Hooks/UseTheme'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillSection'
import { ProjectsSection } from './components/ProjectSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
export function App() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex flex-col gap-16 px-4 md:px-16 lg:px-32">
  <HeroSection />
  <AboutSection />
  <SkillsSection />
  <ProjectsSection />
  <ContactSection />
</main>
      <Footer />
    </div>
  )
}
