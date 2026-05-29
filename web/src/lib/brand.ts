/**
 * Official Bluetech logo assets (transparent PNGs from /brand).
 * Do not substitute text lockups or non-brand images.
 */
export const brandAssets = {
  /** Full horizontal lockup — navbar, mobile menu, footer, social previews */
  horizontal: {
    src: "/brand/logo-horizontal.png",
    alt: "Bluetech Agency — Digital Marketing & AI Growth",
    width: 420,
    height: 120,
  },
  /** Icon mark — favicon, loading, compact contexts */
  icon: {
    src: "/brand/logo-icon.png",
    alt: "Bluetech Agency",
    width: 512,
    height: 512,
  },
  /** Favicon & apple touch (optimized icon export) */
  favicon: {
    src: "/brand/favicon.png",
    alt: "Bluetech",
    width: 512,
    height: 512,
  },
  /** Open Graph / social share image */
  og: {
    src: "/brand/og-image.png",
    alt: "Bluetech Agency",
    width: 1200,
    height: 630,
  },
} as const;

export const logoSizes = {
  navbar: { height: 36, className: "h-8 w-auto md:h-9" },
  mobile: { height: 40, className: "h-9 w-auto" },
  footer: { height: 52, className: "h-11 w-auto md:h-14" },
  loading: { height: 64, className: "h-16 w-16" },
  icon: { height: 40, className: "h-10 w-10" },
} as const;
