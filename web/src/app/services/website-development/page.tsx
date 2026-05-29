import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "website-development")!;

export const metadata: Metadata = {
  title: "Website Development",
  description: service.shortDescription,
};

export default function WebsiteDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}
