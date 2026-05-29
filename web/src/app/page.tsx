import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { Stats, Process, Industries } from "@/components/home/Stats";
import { Testimonials, PortfolioPreview, CTA } from "@/components/home/Testimonials";
import { MarqueeStrip } from "@/components/visual/MarqueeStrip";
import { StatementSection } from "@/components/visual/StatementSection";
import { CTABand } from "@/components/conversion/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <div id="main-content">
        <Stats />
        <StatementSection
          line1="Ambition"
          highlight="deserves execution."
          subline="We don't do brochureware. We build brands, funnels, and automation that feel like the future — because your competitors are still posting Canva templates."
          variant="default"
        />
        <ServicesPreview />
        <CTABand
          title="Ready for a growth audit?"
          description="We'll review your site, funnel, and marketing — then show you what's missing."
        />
        <Process />
        <StatementSection
          line1="Operators"
          line2="not agencies."
          variant="outline"
          subline="A modern digital operator agency built by ambitious creators and system builders."
          className="bg-background"
        />
        <Industries />
        <PortfolioPreview />
        <Testimonials />
        <CTA />
      </div>
    </>
  );
}
