import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "ai-automation")!;

export const metadata: Metadata = {
  title: "AI Automation",
  description: service.shortDescription,
};

export default function AIAutomationPage() {
  return <ServicePageTemplate service={service} />;
}
