import { Navbar } from '@/components/ui/Navbar'
import { AboutSection } from '@/components/sections/AboutSection'
import { SkillsSection } from '@/components/sections/SkillsSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { ParallaxComponent } from '@/components/ui/parallax-scrolling'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <ParallaxComponent />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </>
  )
}