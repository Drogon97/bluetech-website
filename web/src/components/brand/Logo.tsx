import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { brandAssets, logoSizes } from "@/lib/brand";
import { siteConfig } from "@/lib/data";

type LogoPlacement = "navbar" | "mobile" | "footer";

interface LogoProps {
  className?: string;
  placement?: LogoPlacement;
}

function BrandImage({
  placement,
  className,
}: {
  placement: LogoPlacement;
  className?: string;
}) {
  const asset = brandAssets.horizontal;
  const size = logoSizes[placement];

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      className={cn(size.className, "object-contain object-left", className)}
      priority={placement === "navbar"}
      sizes="(max-width: 768px) 180px, 220px"
    />
  );
}

/** Official horizontal lockup — navbar & mobile */
export function Logo({ className, placement = "navbar" }: LogoProps) {
  const resolvedPlacement = placement === "footer" ? "footer" : placement;

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center transition-opacity duration-300 hover:opacity-90",
        className
      )}
      aria-label={siteConfig.name}
    >
      <BrandImage placement={resolvedPlacement} />
    </Link>
  );
}

/** Footer brand block — official horizontal lockup + copy */
export function FooterBrand({ className }: { className?: string }) {
  return (
    <div className={cn("max-w-sm", className)}>
      <Link
        href="/"
        className="inline-block transition-opacity hover:opacity-90"
        aria-label={siteConfig.name}
      >
        <BrandImage placement="footer" />
      </Link>
      <p className="mt-6 text-sm leading-relaxed text-muted">{siteConfig.brandManifesto}</p>
    </div>
  );
}

/** Icon-only mark (favicon asset family) — loading & compact UI */
export function LogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src={brandAssets.favicon.src}
      alt={brandAssets.favicon.alt}
      width={brandAssets.favicon.width}
      height={brandAssets.favicon.height}
      className={cn(logoSizes.loading.className, "object-contain", className)}
    />
  );
}
