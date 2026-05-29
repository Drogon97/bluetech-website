import { cn } from "@/lib/utils";

interface CinematicBgProps {
  className?: string;
  intensity?: "low" | "medium" | "high";
  showGrid?: boolean;
  showGrain?: boolean;
}

export function CinematicBg({
  className,
  intensity = "medium",
  showGrid = true,
  showGrain = true,
}: CinematicBgProps) {
  const orbOpacity =
    intensity === "low" ? "opacity-60" : intensity === "high" ? "opacity-100" : "opacity-80";

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className={cn("absolute inset-0 mesh-hero", orbOpacity)} />
      {showGrid && <div className="absolute inset-0 grid-bg" />}
      <div className="glow-orb -left-32 top-0 h-[min(600px,80vh)] w-[min(600px,80vw)] bg-accent-dark/25" />
      <div className="glow-orb -right-32 top-1/4 h-[400px] w-[400px] bg-accent/15" />
      <div className="glow-orb bottom-0 left-1/2 h-[300px] w-[500px] -translate-x-1/2 bg-accent-violet/10" />
      {showGrain && <div className="film-grain absolute inset-0" />}
      <div className="scanlines absolute inset-0 opacity-50" />
    </div>
  );
}
