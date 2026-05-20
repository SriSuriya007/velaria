import { LoadingScreen } from "@/components/loading-screen"
import { MouseFollowGlow } from "@/components/mouse-follow-glow"
import { ParticleBackground } from "@/components/particle-background"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { ContactSection } from "@/components/contact-section"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen />
      
      {/* Effects */}
      <div className="noise-overlay" />
      <MouseFollowGlow />
      <ParticleBackground />
      
      {/* Main Content */}
      <main className="relative z-10 animated-grid">
        <HeroSection />
        <ServicesSection />
        <ContactSection />
        <Footer />
      </main>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </>
  )
}
