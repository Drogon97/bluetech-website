"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ctaConfig } from "@/lib/data";

/** Mobile-only sticky conversion bar — hidden when footer is visible */
export function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nearFooter = y > docHeight - 400;
      setVisible(y > 480 && !nearFooter);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-xl lg:hidden"
      role="region"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-lg gap-2">
        <Link
          href={ctaConfig.strategyCall.href}
          className="touch-target flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-dark to-accent px-4 py-3 text-xs font-semibold text-background shadow-lg shadow-accent/20"
        >
          Book Call
          <ArrowUpRight size={14} />
        </Link>
        <Link
          href={ctaConfig.growthAudit.href}
          className="touch-target flex flex-1 items-center justify-center rounded-full border border-border bg-surface-light/50 px-4 py-3 text-xs font-semibold text-foreground"
        >
          Growth Audit
        </Link>
      </div>
    </div>
  );
}
