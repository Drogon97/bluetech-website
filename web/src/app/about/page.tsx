import { Zap, Target, Lightbulb, Mail } from "lucide-react";
import { AnimatedSection, SectionHeading } from "@/components/ui";
import { PageHero } from "@/components/shared/PageHero";
import { StatementSection } from "@/components/visual/StatementSection";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig, valuePoints } from "@/lib/data";
import { CTABand } from "@/components/conversion/CTABand";

export const metadata = createPageMetadata({
  title: "About",
  description: `Meet ${siteConfig.founder.name}, founder of Bluetech Agency — building modern businesses and automation systems in California.`,
  path: "/about",
});

const values = [
  {
    icon: Zap,
    title: "Execution Over Talk",
    description:
      "We don't sell decks and disappear. Every strategy comes with a build plan and a timeline.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "Vanity metrics don't pay bills. We optimize for leads, revenue, and real business growth.",
  },
  {
    icon: Lightbulb,
    title: "Modern Systems",
    description:
      "AI, automation, and smart technology aren't buzzwords — they're how we help you move faster.",
  },
];

function FounderInitials() {
  const initials = siteConfig.founder.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-2xl border border-accent/20 bg-gradient-to-br from-accent-dark/20 to-accent/5">
      <span className="font-display text-4xl font-bold gradient-text">{initials}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Built by operators, <span className="gradient-text">for operators</span>
          </>
        }
        description={siteConfig.brandManifesto}
      />

      <section className="border-y border-border bg-surface/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <AnimatedSection>
              <FounderInitials />
              <h2 className="font-display text-3xl font-bold text-foreground">
                {siteConfig.founder.name}
              </h2>
              <p className="mt-2 text-sm font-medium text-accent">{siteConfig.founder.title}</p>
              <p className="mt-6 leading-relaxed text-muted">{siteConfig.founder.bio}</p>
              <a
                href={`mailto:${siteConfig.founderEmail}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.founderEmail}
              </a>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {valuePoints.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-xl border border-border bg-surface p-6"
                  >
                    <p className="font-display text-lg font-bold text-foreground">
                      {point.title}
                    </p>
                    <p className="mt-2 text-sm text-muted">{point.description}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <StatementSection
        line1="Systems"
        highlight="over noise."
        variant="minimal"
        className="py-24 md:py-32"
      />

      <section className="py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Philosophy"
              title="Ambition meets execution"
              align="left"
              className="max-w-2xl"
            />
          </AnimatedSection>

          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-surface/50 p-8 transition-colors hover:border-accent/20">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <value.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Let's build together"
        description={`${siteConfig.email} · ${siteConfig.phone}`}
      />
    </>
  );
}
