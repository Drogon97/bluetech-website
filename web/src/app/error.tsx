"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui";
import { ctaConfig } from "@/lib/data";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow mb-4">Error</p>
      <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Try again, or reach us directly — we&apos;re here.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button onClick={reset} size="lg">
          Try again
        </Button>
        <Button href={ctaConfig.contact.href} variant="secondary" size="lg">
          {ctaConfig.contact.label}
        </Button>
      </div>
    </section>
  );
}
