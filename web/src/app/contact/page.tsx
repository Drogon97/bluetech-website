import { Suspense } from "react";
import { Mail, Phone, MapPin, User } from "lucide-react";
import { AnimatedSection } from "@/components/ui";
import { ContactLeadForm } from "@/components/shared/ContactLeadForm";
import { CalendlySection } from "@/components/shared/CalendlySection";
import { PageHero } from "@/components/shared/PageHero";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/data";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Bluetech Agency in California. Request a strategy call, growth audit, or project quote — we respond within one business day.",
  path: "/contact",
});

function FormSkeleton() {
  return (
    <div className="glass-panel gradient-border animate-pulse rounded-2xl p-8">
      <div className="mb-6 h-4 w-24 rounded bg-surface-light" />
      <div className="mb-2 h-8 w-3/4 rounded bg-surface-light" />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-12 rounded-xl bg-surface-light" />
        ))}
      </div>
      <div className="mt-6 h-12 rounded-full bg-surface-light" />
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build your <span className="gradient-text">growth system</span>
          </>
        }
        description="Fill out the form or book a call. We respond within 24 hours."
      />

      <section className="pb-28 md:pb-40">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            <AnimatedSection className="lg:col-span-2">
              <p className="eyebrow mb-6">Direct lines</p>
              <div className="space-y-3">
                {[
                  {
                    icon: Mail,
                    label: "Business email",
                    value: siteConfig.email,
                    href: `mailto:${siteConfig.email}`,
                  },
                  {
                    icon: User,
                    label: siteConfig.founder.name,
                    value: siteConfig.founderEmail,
                    href: `mailto:${siteConfig.founderEmail}`,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: siteConfig.phone,
                    href: `tel:${siteConfig.phoneHref}`,
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: siteConfig.location,
                    href: undefined,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-xl border border-border bg-surface/40 p-5 transition-colors hover:border-accent/25"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-all text-sm font-medium text-foreground hover:text-accent"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="lg:col-span-3">
              <Suspense fallback={<FormSkeleton />}>
                <div id="contact-form" className="glass-panel gradient-border scroll-mt-28 rounded-2xl">
                  <ContactLeadForm />
                </div>
              </Suspense>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.15} className="mt-16 md:mt-20">
            <CalendlySection />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
