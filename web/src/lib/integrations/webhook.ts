import type { StoredLead } from "@/lib/leads/types";
import { leadConfig } from "@/lib/leads/config";

/** POST lead to automation webhook (Zapier, Make, n8n, custom) */
export async function dispatchLeadWebhook(lead: StoredLead): Promise<void> {
  const url = leadConfig.webhookUrl;
  if (!url) return;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (leadConfig.webhookSecret) {
    headers["X-Bluetech-Signature"] = leadConfig.webhookSecret;
    headers["Authorization"] = `Bearer ${leadConfig.webhookSecret}`;
  }

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      event: "lead.created",
      lead,
    }),
  });

  if (!res.ok) {
    throw new Error(`Webhook failed: ${res.status}`);
  }
}
