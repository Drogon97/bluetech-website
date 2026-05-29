"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { AnimatedSection, SectionHeading, Button } from "@/components/ui";
import { proofBlocks, portfolioItems, ctaConfig } from "@/lib/data";
import { CinematicBg } from "@/components/visual/CinematicBg";

export function Testimonials() {
  return (
    <section className="relative border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Outcomes"
            title="What we build toward"
            description="Real testimonials coming soon. These are the standards we hold every project to."
            align="left"
            className="max-w-2xl"
          />
        </AnimatedSection>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {proofBlocks.map((block, i) => (
            <AnimatedSection key={block.title} delay={i * 0.06} y={32}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface/40 p-6 transition-colors hover:border-accent/20 hover:bg-surface-elevated/50 md:p-8">
                <Sparkles className="h-5 w-5 text-accent/50" />
                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold text-foreground">{block.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{block.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioPreview() {
  return (
    <section className="section-elevated relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <AnimatedSection className="max-w-2xl">
            <p className="eyebrow mb-4">Project types</p>
            <h2 className="display-xl text-foreground">
              The work we <span className="gradient-text">deliver</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <Button href="/portfolio" variant="secondary">
              View all
              <ArrowUpRight size={16} />
            </Button>
          </AnimatedSection>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {portfolioItems.slice(0, 3).map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.08} y={40}>
              <article className="group relative overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent/25">
                <div
                  className={`relative flex h-44 flex-col justify-end bg-gradient-to-br ${item.gradient} p-6`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent/90">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-muted line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section-cinematic relative min-h-[70vh] overflow-hidden py-32 md:py-48">
      <CinematicBg intensity="medium" showGrid={false} />
      <div className="relative mx-auto max-w-5xl px-5 text-center md:px-8">
        <AnimatedSection y={60}>
          <p className="eyebrow mb-6">Let&apos;s go</p>
          <h2 className="display-huge text-foreground">
            Build something
            <br />
            <span className="gradient-text">unforgettable.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-lg text-muted">
            Your competitors are still figuring it out. You don&apos;t have to.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button href={ctaConfig.strategyCall.href} size="lg" className="touch-target w-full sm:w-auto">
              {ctaConfig.strategyCall.label}
            </Button>
            <Button href={ctaConfig.growthAudit.href} variant="secondary" size="lg" className="touch-target w-full sm:w-auto">
              {ctaConfig.growthAudit.label}
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
