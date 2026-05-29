"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, ctaConfig } from "@/lib/data";
import { Button } from "@/components/ui";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border-strong bg-background/70 py-0 backdrop-blur-2xl"
            : "bg-gradient-to-b from-background/80 to-transparent py-1"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-8 md:py-4">
          <Logo placement="navbar" className="relative z-50" />

          <div className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
            <Button href={ctaConfig.strategyCall.href} size="sm" className="ml-2 touch-target">
              {ctaConfig.strategyCall.label}
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 rounded-lg p-2.5 text-foreground transition-colors hover:bg-surface-light/50 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col bg-background/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="absolute inset-0 mesh-hero opacity-50" />
            <div className="relative flex flex-col px-6 pt-24 pb-10">
              <Logo placement="mobile" className="mb-12 self-start" />

              <div className="flex flex-1 flex-col justify-center gap-10">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display text-3xl font-bold tracking-tight text-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <Button
                href={ctaConfig.strategyCall.href}
                size="lg"
                className="w-full max-w-xs touch-target"
                onClick={() => setMobileOpen(false)}
              >
                {ctaConfig.strategyCall.label}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
