const items = [
  "Websites",
  "Lead Gen",
  "AI Systems",
  "Paid Ads",
  "Branding",
  "Automation",
  "Social Growth",
  "Funnels",
  "California",
  "Operators",
];

export function MarqueeStrip() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/60 py-4">
      <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
      <div className="flex w-max animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-8 flex shrink-0 items-center gap-8 font-display text-sm font-semibold uppercase tracking-[0.2em] text-muted/70"
          >
            <span className="h-1 w-1 rounded-full bg-accent/60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
