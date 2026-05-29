import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { ctaConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

interface CTABandProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  variant?: "default" | "compact";
}

export function CTABand({
  eyebrow = "Next step",
  title,
  description,
  className,
  variant = "default",
}: CTABandProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-y border-border bg-surface/60",
        variant === "default" ? "py-16 md:py-20" : "py-12 md:py-14",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
        <div className="max-w-xl">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              {description}
            </p>
          )}
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={ctaConfig.strategyCall.href} size="lg" className="w-full sm:w-auto">
            {ctaConfig.strategyCall.label}
            <ArrowRight size={18} />
          </Button>
          <Button
            href={ctaConfig.growthAudit.href}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            {ctaConfig.growthAudit.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
