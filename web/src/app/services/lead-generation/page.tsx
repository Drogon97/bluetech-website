import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "lead-generation")!;

export const metadata: Metadata = {
  title: "Lead Generation",
  description: service.shortDescription,
};

export default function LeadGenerationPage() {
  return <ServicePageTemplate service={service} />;
}
