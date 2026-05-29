import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

const service = services.find((s) => s.slug === "paid-advertising")!;

export const metadata: Metadata = {
  title: "Paid Advertising",
  description: service.shortDescription,
};

export default function PaidAdvertisingPage() {
  return <ServicePageTemplate service={service} />;
}
