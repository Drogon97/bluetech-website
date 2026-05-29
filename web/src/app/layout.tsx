import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/data";
import { brandAssets } from "@/lib/brand";
import { Analytics } from "@/components/analytics/Analytics";
import { MobileStickyCTA } from "@/components/conversion/MobileStickyCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "digital marketing agency",
    "website development",
    "AI automation",
    "lead generation",
    "California business marketing",
    "Bluetech Agency",
  ],
  icons: {
    icon: [{ url: brandAssets.favicon.src, type: "image/png" }],
    apple: [{ url: "/brand/apple-touch-icon.png", type: "image/png" }],
    shortcut: brandAssets.favicon.src,
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
    url: siteUrl,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background pb-20 text-foreground antialiased lg:pb-0">
        <JsonLd />
        <Analytics />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
