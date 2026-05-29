"use client";

import Link from "next/link";
import {
  Globe,
  Share2,
  Target,
  Bot,
  TrendingUp,
  Palette,
  ArrowRight,
  Check,
} from "lucide-react";
import { AnimatedSection, SectionHeading, Button } from "@/components/ui";
import { LeadForm } from "@/components/shared/LeadForm";
import { CinematicBg } from "@/components/visual/CinematicBg";
import { services, type Service, ctaConfig } from "@/lib/data";
import { CTABand } from "@/components/conversion/CTABand";

const iconMap = {
  Globe,
  Share2,
  Target,
  Bot,
  TrendingUp,
  Palette,
};

interface ServicePageProps {
  service: Service;
}

export function ServicePageTemplate({ service }: ServicePageProps) {
  const Icon = iconMap[service.icon as keyof typeof iconMap];
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="section-cinematic relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <CinematicBg intensity="low" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <AnimatedSection>
            <Link
              href="/services"
              className="mb-6 inline-flex text-sm text-muted transition-colors hover:text-accent"
            >
              &larr; All Services
            </Link>
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10">
                <Icon className="h-7 w-7 text-accent" />
              </div>
              <div>
                <h1 className="display-xl text-foreground">{service.title}</h1>
                <p className="mt-4 max-w-2xl text-lg text-muted">{service.shortDescription}</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <AnimatedSection>
              <SectionHeading
                align="left"
                eyebrow="What's Included"
                title="Built for performance"
                description="Every deliverable is designed to drive measurable business growth — not just check boxes."
              />
              <ul className="space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Check className="h-3 w-3 text-accent" />
                    </div>
                    <span className="text-sm text-foreground/90 md:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="gradient-border rounded-2xl bg-surface/50 p-8">
                <h3 className="text-lg font-bold text-foreground">What we optimize for</h3>
                <p className="mt-2 text-sm text-muted">
                  Outcomes vary by business — these are the goals we design toward, not
                  guaranteed metrics.
                </p>
                <ul className="mt-6 space-y-3">
                  {service.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-center gap-3 rounded-xl border border-border bg-surface-light/30 px-4 py-3 text-sm text-foreground/90"
                    >
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {outcome}
                    </li>
                  ))}
                </ul>
                <Button href={ctaConfig.strategyCall.href} size="lg" className="mt-8 w-full touch-target">
                  {ctaConfig.strategyCall.label}
                  <ArrowRight size={16} />
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <AnimatedSection>
              <SectionHeading
                align="left"
                eyebrow="Ready to Start?"
                title="Let's build your growth system"
                description="Book a free strategy call and we'll map out exactly how this service fits your business goals."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <LeadForm compact source={`service_${service.slug}`} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <CTABand
        title="Want this for your business?"
        description="Book a strategy call or request a growth audit — we'll map the right plan."
        variant="compact"
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Explore More"
              title="Other services"
              description="We offer a full stack of growth services for ambitious businesses."
            />
          </AnimatedSection>
          <div className="grid gap-5 md:grid-cols-3">
            {otherServices.map((s, i) => {
              const SIcon = iconMap[s.icon as keyof typeof iconMap];
              return (
                <AnimatedSection key={s.slug} delay={i * 0.08}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group gradient-border block rounded-2xl bg-surface/50 p-6 transition-all hover:bg-surface-light/50"
                  >
                    <SIcon className="mb-4 h-6 w-6 text-accent" />
                    <h3 className="font-bold text-foreground">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted">{s.shortDescription}</p>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
