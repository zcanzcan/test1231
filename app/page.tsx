import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContentHubSection } from "@/components/content-hub-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0D0F14] text-[#E8ECF4] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ProjectsSection />
      <ContentHubSection />
      <ContactSection />
    </main>
  )
}
