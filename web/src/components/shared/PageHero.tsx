"use client";

import { ReactNode } from "react";
import { AnimatedSection } from "@/components/ui";
import { CinematicBg } from "@/components/visual/CinematicBg";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="section-cinematic relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <CinematicBg intensity="low" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <AnimatedSection y={32}>
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="display-xl max-w-4xl text-foreground">{title}</h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
