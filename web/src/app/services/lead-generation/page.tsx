import type { Metadata } from "next";
import { services } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "lead-generation")!;

export const metadata: Metadata = createPageMetadata({
  title: "Lead Generation",
  description: service.shortDescription,
  path: "/services/lead-generation",
});

export default function LeadGenerationPage() {
  return <ServicePageTemplate service={service} />;
}
