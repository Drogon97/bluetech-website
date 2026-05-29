import { LogoIcon } from "@/components/brand/Logo";

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6 bg-background">
      <div className="relative">
        <div className="absolute inset-0 scale-150 rounded-full bg-accent/10 blur-2xl" />
        <LogoIcon className="relative animate-pulse" />
      </div>
      <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted/60">
        Loading
      </p>
    </div>
  );
}
