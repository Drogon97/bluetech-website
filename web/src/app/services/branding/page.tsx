import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "branding")!;

export const metadata: Metadata = {
  title: "Branding",
  description: service.shortDescription,
};

export default function BrandingPage() {
  return <ServicePageTemplate service={service} />;
}
