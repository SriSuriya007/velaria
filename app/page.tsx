import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ClientEffects, ClientWhatsApp } from "@/components/client-wrapper"

export default function Home() {
  return (
    <>
      {/* Client-side Effects */}
      <ClientEffects />
      
      {/* Main Content */}
      <main className="relative z-10 animated-grid">
        <HeroSection />
        <ServicesSection />
        <ContactSection />
        <Footer />
      </main>

      {/* Floating WhatsApp Button */}
      <ClientWhatsApp />
    </>
  )
}
