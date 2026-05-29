import type { Metadata } from "next";
import { services } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "social-media-marketing")!;

export const metadata: Metadata = createPageMetadata({
  title: "Social Media Marketing",
  description: service.shortDescription,
  path: "/services/social-media-marketing",
});

export default function SocialMediaMarketingPage() {
  return <ServicePageTemplate service={service} />;
}
