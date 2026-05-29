import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { ctaConfig } from "@/lib/data";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="font-display text-4xl font-bold text-foreground md:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted">
        This route doesn&apos;t exist. Let&apos;s get you back on track.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/" size="lg">
          Back Home
          <ArrowRight size={18} />
        </Button>
        <Button href={ctaConfig.strategyCall.href} variant="secondary" size="lg">
          {ctaConfig.strategyCall.label}
        </Button>
      </div>
      <Link href="/services" className="mt-8 text-sm text-accent hover:underline">
        Browse services
      </Link>
    </section>
  );
}
