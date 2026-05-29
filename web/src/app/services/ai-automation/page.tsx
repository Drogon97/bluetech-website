import type { Metadata } from "next";
import { services } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "ai-automation")!;

export const metadata: Metadata = createPageMetadata({
  title: "AI Automation",
  description: service.shortDescription,
  path: "/services/ai-automation",
});

export default function AIAutomationPage() {
  return <ServicePageTemplate service={service} />;
}
