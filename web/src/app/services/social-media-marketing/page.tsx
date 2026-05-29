import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "social-media-marketing")!;

export const metadata: Metadata = {
  title: "Social Media Marketing",
  description: service.shortDescription,
};

export default function SocialMediaMarketingPage() {
  return <ServicePageTemplate service={service} />;
}
