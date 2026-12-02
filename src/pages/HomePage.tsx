import { HomeHero } from "@/components/home/HomeHero";
import { AboutSection } from "@/components/home/AboutSection";
import { SectorsSection } from "@/components/home/SectorsSection";
import { ServicesFlowSection } from "@/components/home/ServicesFlowSection";
import { StrengthsSection } from "@/components/home/StrengthsSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { ResourcesTeaser } from "@/components/home/ResourcesTeaser";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export function HomePage() {
  return (
    <>
      <HomeHero />
      <AboutSection />
      <SectorsSection />
      <ServicesFlowSection />
      <StrengthsSection />
      <ClientsSection />
      <ResourcesTeaser />
      <ContactCtaSection />
    </>
  );
}
