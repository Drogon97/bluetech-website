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
import { AnimatedSection } from "@/components/ui";
import { PageHero } from "@/components/shared/PageHero";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/lib/data";
import { CTABand } from "@/components/conversion/CTABand";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Full-stack digital growth services: website development, social media marketing, lead generation, AI automation, paid advertising, and branding.",
  path: "/services",
});

const iconMap = {
  Globe,
  Share2,
  Target,
  Bot,
  TrendingUp,
  Palette,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="The stack"
        title={
          <>
            Everything you need to{" "}
            <span className="gradient-text">grow</span>
          </>
        }
        description="Websites, campaigns, automation, and brand — shipped as one cohesive growth system."
      />

      <section className="pb-8 md:pb-12">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];
              return (
                <AnimatedSection key={service.slug} delay={i * 0.05}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full gap-6 rounded-2xl border border-border bg-surface/50 p-8 transition-all hover:border-accent/30 hover:bg-surface-elevated md:p-10"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 transition-colors group-hover:bg-accent/10">
                      <Icon className="h-7 w-7 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-xl font-bold text-foreground md:text-2xl">
                        {service.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.shortDescription}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                        Explore <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        title="Not sure which service fits?"
        description="We'll recommend the right stack on a free strategy call."
      />
    </>
  );
}
