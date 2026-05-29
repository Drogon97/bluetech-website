"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatementSectionProps {
  line1: string;
  line2?: string;
  highlight?: string;
  subline?: string;
  className?: string;
  variant?: "default" | "outline" | "minimal";
}

export function StatementSection({
  line1,
  line2,
  highlight,
  subline,
  className,
  variant = "default",
}: StatementSectionProps) {
  return (
    <section
      className={cn(
        "section-cinematic relative overflow-hidden py-28 md:py-40 lg:py-48",
        variant === "default" && "border-y border-border bg-surface/40",
        variant === "minimal" && "py-20 md:py-28",
        className
      )}
    >
      <div className="glow-orb top-1/2 left-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-accent/5" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center"
        >
          <p className="display-huge text-foreground">
            {line1}
            {highlight && (
              <>
                <br />
                <span className="gradient-text">{highlight}</span>
              </>
            )}
          </p>
          {line2 && (
            <p
              className={cn(
                "mt-2 font-display font-bold tracking-tight text-foreground/90",
                variant === "outline"
                  ? "display-huge text-outline"
                  : "display-xl text-muted"
              )}
            >
              {line2}
            </p>
          )}
          {subline && (
            <p className="mx-auto mt-10 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {subline}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
