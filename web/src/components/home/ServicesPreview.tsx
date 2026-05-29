"use client";

import Link from "next/link";
import {
  Globe,
  Share2,
  Target,
  Bot,
  TrendingUp,
  Palette,
  ArrowUpRight,
} from "lucide-react";
import { AnimatedSection, SectionHeading } from "@/components/ui";
import { services } from "@/lib/data";

const iconMap = {
  Globe,
  Share2,
  Target,
  Bot,
  TrendingUp,
  Palette,
};

export function ServicesPreview() {
  const [featured, ...rest] = services;

  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="The stack"
            title="Full-stack growth infrastructure"
            description="Websites, campaigns, automation, and brand — shipped as one cohesive system."
            size="large"
            align="left"
            className="max-w-4xl"
          />
        </AnimatedSection>

        {/* Featured bento row */}
        <div className="mb-5 grid gap-5 lg:grid-cols-2">
          {[featured, rest[0]].map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <AnimatedSection key={service.slug} delay={i * 0.06}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all hover:border-accent/30 hover:bg-surface-elevated md:p-10"
                >
                  <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-accent/5 blur-2xl transition-all group-hover:bg-accent/10" />
                  <div className="relative">
                    <Icon className="h-8 w-8 text-accent" />
                    <h3 className="mt-6 font-display text-2xl font-bold text-foreground md:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted md:text-base">
                      {service.shortDescription}
                    </p>
                  </div>
                  <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    Explore <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rest.slice(1).map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <AnimatedSection key={service.slug} delay={0.1 + i * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border bg-surface/50 p-6 transition-all hover:border-accent/25 hover:bg-surface-elevated"
                >
                  <Icon className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 font-bold text-foreground">{service.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">
                    {service.shortDescription}
                  </p>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
