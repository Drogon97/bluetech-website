"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  y = 48,
}: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const offset = reduceMotion ? 0 : y;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: reduceMotion ? 1 : 0, y: offset }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: reduceMotion ? 1 : 0, y: offset }}
      transition={{
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion ? 0 : delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  size?: "default" | "large";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  size = "default",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        size === "default" ? "mb-14 md:mb-20" : "mb-16 md:mb-24",
        align === "center" && "mx-auto max-w-3xl text-center",
        align === "left" && "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2
        className={cn(
          "font-display font-bold tracking-tight text-foreground",
          size === "default" && "text-3xl md:text-4xl lg:text-5xl",
          size === "large" && "text-4xl md:text-5xl lg:text-6xl"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 leading-relaxed text-muted",
            size === "default" ? "text-base md:text-lg" : "text-lg md:text-xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  external?: boolean;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-dark via-accent to-accent text-background shadow-lg shadow-accent/25 hover:shadow-accent/45 hover:scale-[1.03] active:scale-[0.98]",
    secondary:
      "border border-border-strong bg-surface-light/30 text-foreground backdrop-blur-md hover:border-accent/50 hover:bg-surface-elevated/80",
    ghost: "text-muted hover:text-accent",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-xs tracking-wide",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const isExternal = external || href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
