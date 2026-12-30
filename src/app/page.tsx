import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { LandingShell } from "@/components/LandingShell";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { SegmentsSection } from "@/components/SegmentsSection";
import { ServicesSection } from "@/components/ServicesSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <LandingShell>
        <HeroSection />
        <ServicesSection />
        <SegmentsSection />
        <ProcessSection />
        <LocationSection />
        <FooterSection />
      </LandingShell>
      <FloatingWhatsApp />
    </>
  );
}
