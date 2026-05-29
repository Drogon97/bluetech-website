"use client";

import { useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { Calendar, Clock, Mail, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui";
import { siteConfig, ctaConfig } from "@/lib/data";
import { getCalendlyUrl } from "@/lib/site";

const CALENDLY_SCRIPT = "https://assets.calendly.com/assets/external/widget.js";

export function CalendlySection() {
  const embedUrl = getCalendlyUrl();
  const [scriptReady, setScriptReady] = useState(false);

  return (
    <section id="book-call" className="scroll-mt-28">
      {embedUrl ? (
        <Script
          src={CALENDLY_SCRIPT}
          strategy="lazyOnload"
          onReady={() => setScriptReady(true)}
        />
      ) : null}

      <div className="gradient-border relative overflow-hidden rounded-2xl bg-surface/50">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="glow-orb -right-20 top-0 h-[280px] w-[280px] bg-accent/10" />

        <div className="relative grid gap-0 lg:grid-cols-[minmax(0,340px)_1fr]">
          <div className="border-b border-border p-6 md:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <p className="eyebrow mb-4">Book a call</p>
            <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
              Free strategy session
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
              30 minutes to audit your business, map growth opportunities, and outline
              what a custom Bluetech system could look like.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                { icon: Clock, text: "30 min · No pressure" },
                { icon: Video, text: "Video or phone" },
                { icon: Calendar, text: embedUrl ? "Pick your time" : "We reply within one business day" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-foreground/85">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-4 w-4 text-accent" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3">
              {embedUrl ? (
                <Button href={embedUrl} size="lg" className="w-full touch-target" external>
                  Open scheduler
                </Button>
              ) : (
                <Button href="#contact-form" size="lg" className="w-full touch-target">
                  Request a call
                </Button>
              )}
              <Button
                href={ctaConfig.growthAudit.href}
                variant="secondary"
                size="lg"
                className="w-full touch-target"
              >
                {ctaConfig.growthAudit.label}
              </Button>
            </div>
          </div>

          <div className="relative min-h-[420px] bg-background/40 p-4 md:min-h-[520px] md:p-6 lg:min-h-[640px]">
            {embedUrl && scriptReady ? (
              <div
                className="calendly-inline-widget h-full min-h-[380px] w-full overflow-hidden rounded-xl border border-border bg-surface/30 md:min-h-[480px] lg:min-h-[600px]"
                data-url={`${embedUrl}?hide_gdpr_banner=1&background_color=050a18&text_color=f0f4ff&primary_color=00d2ff`}
              />
            ) : (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-xl border border-border bg-surface-light/20 p-6 text-center md:min-h-[480px] md:p-8">
                <Calendar className="mb-4 h-12 w-12 text-accent/60" />
                <p className="font-display text-xl font-bold text-foreground">
                  {embedUrl ? "Loading scheduler…" : "Schedule via contact"}
                </p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  {embedUrl
                    ? "Your booking calendar will appear here in a moment."
                    : "Send the form or reach us directly — we’ll confirm a time that works for you."}
                </p>
                {!embedUrl ? (
                  <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="touch-target inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border bg-surface/60 px-6 text-sm font-medium text-foreground transition-colors hover:border-accent/30"
                    >
                      <Mail className="h-4 w-4 text-accent" />
                      {siteConfig.email}
                    </a>
                    <a
                      href={`tel:${siteConfig.phoneHref}`}
                      className="touch-target inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border bg-surface/60 px-6 text-sm font-medium text-foreground transition-colors hover:border-accent/30"
                    >
                      <Phone className="h-4 w-4 text-accent" />
                      {siteConfig.phone}
                    </a>
                    <Link
                      href="#contact-form"
                      className="touch-target inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-accent-dark to-accent px-6 text-sm font-semibold text-background"
                    >
                      Go to contact form
                    </Link>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
