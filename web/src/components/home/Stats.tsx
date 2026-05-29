"use client";

import { AnimatedSection } from "@/components/ui";
import { valuePoints, siteConfig, audienceExamples } from "@/lib/data";

export function Stats() {
  return (
    <section className="relative border-b border-border bg-surface/80 py-20 md:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <AnimatedSection y={24}>
          <p className="eyebrow mb-12 text-center md:mb-16">What we optimize for</p>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {valuePoints.map((point, i) => (
              <div
                key={point.title}
                className="group relative border-l border-border pl-6 transition-colors hover:border-accent/50 md:pl-8"
              >
                <span className="font-mono text-[10px] text-accent/50">0{i + 1}</span>
                <p className="mt-3 font-display text-xl font-bold text-foreground md:text-2xl">
                  {point.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{point.description}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    {
      step: "01",
      title: "Discovery",
      description:
        "We audit your business, competitors, and goals to build a strategy that actually fits.",
    },
    {
      step: "02",
      title: "Build",
      description:
        "Design, development, and campaign creation — executed with precision and speed.",
    },
    {
      step: "03",
      title: "Launch",
      description:
        "Go live with tracking, automation, and systems wired for measurable growth.",
    },
    {
      step: "04",
      title: "Scale",
      description:
        "Optimize, automate, and expand what's working. Real results, compounding over time.",
    },
  ];

  return (
    <section className="section-elevated relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <AnimatedSection className="mb-16 md:mb-24">
          <p className="eyebrow mb-4">How we work</p>
          <h2 className="display-xl max-w-3xl text-foreground">
            Strategy. Build. <span className="gradient-text">Launch. Scale.</span>
          </h2>
        </AnimatedSection>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, i) => (
            <AnimatedSection key={item.step} delay={i * 0.08} y={32}>
              <div className="group h-full bg-surface p-8 transition-colors hover:bg-surface-elevated md:p-10">
                <span className="font-display text-6xl font-bold text-accent/15 transition-colors group-hover:text-accent/25">
                  {item.step}
                </span>
                <h3 className="mt-6 text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="glow-orb top-0 right-0 h-[400px] w-[400px] bg-accent-violet/10" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-end">
          <AnimatedSection>
            <p className="eyebrow mb-4">Who we work with</p>
            <h2 className="display-xl text-foreground">{siteConfig.audienceHeadline}</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              {siteConfig.audienceDescription}
            </p>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-muted/60">
              Examples include
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {audienceExamples.map((example) => (
                <span
                  key={example}
                  className="rounded-full border border-border bg-surface-light/50 px-4 py-2 text-sm text-foreground/90 transition-all hover:border-accent/30 hover:text-accent"
                >
                  {example}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
