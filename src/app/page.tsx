import HeroSection from "@/components/hero-section";
import PartnersBar from "@/components/partners-bar";
import ServicesGrid from "@/components/services-grid";
import PortfolioBento from "@/components/portfolio-bento";
import PricingSection from "@/components/pricing-section";
import ProcessSection from "@/components/process-section";
import ConsultationCTA from "@/components/consultation-cta";
import TeamSection from "@/components/team-section";
import FAQSection from "@/components/faq-section";

export default function Home() {
  return (
    <main>
      {/* Hero overlaps under transparent navbar — like Ecomus header-absolute */}
      <HeroSection />
      <PartnersBar />
      <ServicesGrid />
      <PortfolioBento />
      <PricingSection />
      <ProcessSection />
      <ConsultationCTA />
      <TeamSection />
      <FAQSection />
    </main>
  );
}
