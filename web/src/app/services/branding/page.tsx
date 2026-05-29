import type { Metadata } from "next";
import { services } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "branding")!;

export const metadata: Metadata = createPageMetadata({
  title: "Branding",
  description: service.shortDescription,
  path: "/services/branding",
});

export default function BrandingPage() {
  return <ServicePageTemplate service={service} />;
}
