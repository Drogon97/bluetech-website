import { createPageMetadata } from "@/lib/metadata";
import { portfolioItems } from "@/lib/data";
import { AnimatedSection } from "@/components/ui";
import { PageHero } from "@/components/shared/PageHero";
import { CTABand } from "@/components/conversion/CTABand";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "Project types and capabilities from Bluetech Agency — websites, lead generation, social media, e-commerce, booking funnels, and AI automation.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Project types"
        title={
          <>
            The work we <span className="gradient-text">deliver</span>
          </>
        }
        description="Representative project categories across websites, lead generation, social media, e-commerce, booking funnels, and AI automation."
      />

      <section className="pb-28 md:pb-40">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {portfolioItems.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.06}>
                <article className="group overflow-hidden rounded-2xl border border-border bg-surface/50 transition-all hover:border-accent/25 hover:bg-surface-elevated">
                  <div
                    className={`relative flex min-h-[200px] flex-col justify-end bg-gradient-to-br ${item.gradient} p-8`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                      {item.category}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-foreground">
                      {item.title}
                    </h2>
                  </div>
                  <div className="p-8">
                    <p className="leading-relaxed text-muted">{item.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.outcomes.map((outcome) => (
                        <span
                          key={outcome}
                          className="rounded-full border border-accent/15 bg-accent/5 px-3 py-1 text-xs font-medium text-accent"
                        >
                          {outcome}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          <CTABand
            className="mt-24"
            title="Have a project in mind?"
            description="Tell us what you're building — we'll recommend the right approach."
          />
        </div>
      </section>
    </>
  );
}
