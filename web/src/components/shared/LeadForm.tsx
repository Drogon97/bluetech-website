"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import {
  submitLead,
  getUtmParams,
} from "@/lib/leads/submit-lead";
import type { LeadIntent, LeadService } from "@/lib/leads/types";
import { ctaConfig } from "@/lib/data";

interface LeadFormProps {
  compact?: boolean;
  className?: string;
  defaultIntent?: LeadIntent;
  source?: string;
}

const inputClass =
  "w-full min-h-[48px] rounded-xl border border-border bg-background/50 px-4 py-3.5 text-base text-foreground placeholder:text-muted/50 transition-colors focus:border-accent/40 focus:bg-background/80 focus:outline-none focus:ring-1 focus:ring-accent/20 md:text-sm";

export function LeadForm({
  compact = false,
  className,
  defaultIntent,
  source = "website",
}: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [intent, setIntent] = useState<LeadIntent>(defaultIntent ?? "general");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const fd = new FormData(form);

    const result = await submitLead({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? "") || undefined,
      service: String(fd.get("service") ?? "") as LeadService,
      message: String(fd.get("message") ?? "") || undefined,
      intent,
      source,
      pageUrl: typeof window !== "undefined" ? window.location.href : undefined,
      ...getUtmParams(),
    });

    setLoading(false);

    if (result.success) {
      setSubmitted(true);
      form.reset();
      const { trackLeadSubmit } = await import("@/components/analytics/Analytics");
      trackLeadSubmit(intent, source);
    } else {
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-2xl p-8 text-center md:p-10 ${className}`}
      >
        <CheckCircle className="mx-auto mb-4 h-12 w-12 text-accent" />
        <h3 className="font-display text-2xl font-bold text-foreground">You&apos;re in.</h3>
        <p className="mt-2 text-sm text-muted">
          We&apos;ll reach out within 24 hours. Prefer to book directly?
        </p>
        <a
          href="#book-call"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full border border-accent/30 px-6 text-sm font-semibold text-accent transition-colors hover:bg-accent/10"
        >
          {ctaConfig.strategyCall.label}
        </a>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`rounded-2xl p-5 md:p-8 ${className}`}>
      {/* Honeypot — hidden from users */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        aria-hidden
      />

      {!compact && (
        <div className="mb-6 md:mb-8">
          <p className="eyebrow mb-2">Get started</p>
          <h3 className="font-display text-xl font-bold text-foreground md:text-2xl">
            {intent === "growth_audit"
              ? "Request your growth audit"
              : "Request a strategy call"}
          </h3>
          <p className="mt-2 text-sm text-muted">No commitment. Just clarity.</p>
        </div>
      )}

      {!compact && (
        <div className="mb-4 flex flex-wrap gap-2">
          {(
            [
              { value: "strategy_call", label: "Strategy call" },
              { value: "growth_audit", label: "Growth audit" },
              { value: "general", label: "General inquiry" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setIntent(opt.value)}
              className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                intent === opt.value
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-muted hover:border-accent/30"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <div className={`grid gap-3.5 ${compact ? "" : "md:grid-cols-2"}`}>
        <input type="text" name="name" required placeholder="Full name" className={inputClass} />
        <input
          type="email"
          name="email"
          required
          placeholder="Email"
          autoComplete="email"
          className={inputClass}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          autoComplete="tel"
          className={inputClass}
        />
        <select name="service" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            What do you need?
          </option>
          <option value="website">Website Development</option>
          <option value="social">Social Media Marketing</option>
          <option value="leads">Lead Generation</option>
          <option value="ai">AI Automation</option>
          <option value="ads">Paid Advertising</option>
          <option value="branding">Branding</option>
          <option value="full">Full Growth Package</option>
        </select>
      </div>

      {!compact && (
        <textarea
          name="message"
          rows={3}
          placeholder="What are you building?"
          className={`mt-3.5 min-h-[100px] ${inputClass}`}
        />
      )}

      {error && (
        <p className="mt-4 flex items-center gap-2 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="touch-target mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-dark via-accent to-accent px-8 py-4 text-sm font-semibold tracking-wide text-background shadow-lg shadow-accent/25 transition-all hover:scale-[1.02] hover:shadow-accent/40 disabled:opacity-70 active:scale-[0.98]"
      >
        {loading ? "Sending..." : (
          <>
            {ctaConfig.strategyCall.label}
            <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
}
