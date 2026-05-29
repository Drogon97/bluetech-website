import Script from "next/script";
import { leadConfig } from "@/lib/leads/config";

export function Analytics() {
  const id = leadConfig.gaMeasurementId;
  if (!id) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}

/** Call after successful lead submit — wire in LeadForm when GA is active */
export function trackLeadSubmit(intent: string, source: string) {
  if (typeof window === "undefined") return;
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || !("gtag" in window)) return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).gtag("event", "generate_lead", { intent, source });
}
