import type { Metadata } from "next";
import { services } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "paid-advertising")!;

export const metadata: Metadata = createPageMetadata({
  title: "Paid Advertising",
  description: service.shortDescription,
  path: "/services/paid-advertising",
});

export default function PaidAdvertisingPage() {
  return <ServicePageTemplate service={service} />;
}
