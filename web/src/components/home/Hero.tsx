"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui";
import { LeadForm } from "@/components/shared/LeadForm";
import { CinematicBg } from "@/components/visual/CinematicBg";
import { siteConfig, ctaConfig } from "@/lib/data";

export function Hero() {
  return (
    <section className="section-cinematic relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pt-20 pb-12 md:pt-24">
      <CinematicBg intensity="high" />

      {/* Decorative line */}
      <div className="pointer-events-none absolute left-5 top-1/3 hidden h-32 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent md:block lg:left-8" />

      <div className="relative mx-auto w-full max-w-7xl flex-1 px-5 md:px-8">
        <div className="grid min-h-[calc(100dvh-8rem)] items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow mb-6 md:mb-8"
            >
              {siteConfig.brandLine}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="font-display font-extrabold leading-[0.95] tracking-[-0.04em] text-foreground"
              style={{ fontSize: "clamp(2.75rem, 7vw, 5.5rem)" }}
            >
              {siteConfig.heroHeadline}
              <br />
              <span className="gradient-text">{siteConfig.heroHighlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 max-w-lg text-base leading-[1.7] text-muted md:text-lg"
            >
              {siteConfig.heroSubline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button href={ctaConfig.startProject.href} size="lg" className="touch-target w-full sm:w-auto">
                {ctaConfig.startProject.label}
                <ArrowRight size={18} />
              </Button>
              <Button href={ctaConfig.growthAudit.href} variant="secondary" size="lg" className="touch-target w-full sm:w-auto">
                {ctaConfig.growthAudit.label}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-14 hidden items-center gap-6 border-t border-border/60 pt-8 lg:flex"
            >
              {["Ship fast", "Look premium", "Scale systems"].map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70"
                >
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 48, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative lg:pl-4"
          >
            <div className="animate-float absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/10 via-transparent to-accent-violet/10 blur-2xl" />
            <div className="glass-panel gradient-border relative rounded-2xl p-1 shadow-2xl shadow-accent/5">
              <LeadForm source="hero" />
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted/50 transition-colors hover:text-accent"
        aria-label="Scroll to content"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
