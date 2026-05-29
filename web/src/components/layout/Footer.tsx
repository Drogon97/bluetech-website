import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig, navLinks, services, ctaConfig } from "@/lib/data";
import { FooterBrand } from "@/components/brand/Logo";
import { Button } from "@/components/ui";

function FooterFounderBlock() {
  return (
    <div className="mt-8 rounded-xl border border-border bg-surface-light/30 p-5">
      <p className="eyebrow mb-3 text-muted">Founder</p>
      <p className="font-medium text-foreground">{siteConfig.founder.name}</p>
      <p className="mt-0.5 text-sm text-muted">{siteConfig.founder.title}</p>
      <div className="mt-4 flex items-start gap-2 text-sm text-muted">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
        <span>{siteConfig.location}</span>
      </div>
      <Link
        href="/about"
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-foreground"
      >
        About Bluetech
        <ArrowUpRight size={14} />
      </Link>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border-strong bg-surface">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="glow-orb -top-40 left-1/4 h-[300px] w-[500px] bg-accent-dark/15" />

      <div className="relative border-b border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center md:px-8 md:py-20">
          <div>
            <p className="eyebrow mb-3">Ready when you are</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Let&apos;s build your{" "}
              <span className="gradient-text">next chapter</span>
            </h2>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={ctaConfig.strategyCall.href} size="lg" className="w-full sm:w-auto touch-target">
              {ctaConfig.strategyCall.label}
              <ArrowUpRight size={18} />
            </Button>
            <Button href={ctaConfig.growthAudit.href} variant="secondary" size="lg" className="w-full sm:w-auto touch-target">
              {ctaConfig.growthAudit.label}
            </Button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <FooterBrand />
            <FooterFounderBlock />
          </div>

          <div className="grid gap-12 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h4 className="eyebrow mb-6 text-muted">Navigate</h4>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="eyebrow mb-6 text-muted">Services</h4>
              <ul className="space-y-4">
                {services.slice(0, 5).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-sm text-foreground/80 transition-colors hover:text-accent"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="eyebrow mb-6 text-muted">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-foreground/80 transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.founderEmail}`}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {siteConfig.founderEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="text-foreground/80 transition-colors hover:text-accent"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                  >
                    Book a call
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p className="text-xs text-muted/70">Built for ambition · Systems over noise</p>
        </div>
      </div>
    </footer>
  );
}
