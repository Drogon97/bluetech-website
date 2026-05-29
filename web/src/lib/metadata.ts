import type { Metadata } from "next";
import { brandAssets } from "@/lib/brand";
import { siteConfig } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const base = getSiteUrl();
  const canonical = `${base}${path}`;
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${base}${brandAssets.og.src}`,
          width: brandAssets.og.width,
          height: brandAssets.og.height,
          alt: brandAssets.og.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${base}${brandAssets.og.src}`],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder.name, url: getSiteUrl() }],
  creator: siteConfig.founder.name,
  keywords: [
    "Bluetech Agency",
    "digital marketing agency California",
    "website development",
    "lead generation",
    "AI automation",
    "social media marketing",
    "paid advertising",
    "branding agency",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [{ url: brandAssets.favicon.src, type: "image/png" }],
    apple: [{ url: "/brand/apple-touch-icon.png", type: "image/png" }],
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    images: [
      {
        url: brandAssets.og.src,
        width: brandAssets.og.width,
        height: brandAssets.og.height,
        alt: brandAssets.og.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [brandAssets.og.src],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030712",
  colorScheme: "dark" as const,
};
