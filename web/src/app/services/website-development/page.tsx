import type { Metadata } from "next";
import { services } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "website-development")!;

export const metadata: Metadata = createPageMetadata({
  title: "Website Development",
  description: service.shortDescription,
  path: "/services/website-development",
});

export default function WebsiteDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}
