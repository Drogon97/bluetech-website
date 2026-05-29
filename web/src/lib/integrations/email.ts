import type { StoredLead } from "@/lib/leads/types";
import { leadConfig } from "@/lib/leads/config";

function formatLeadEmail(lead: StoredLead): { subject: string; html: string; text: string } {
  const subject = `[Bluetech Lead] ${lead.intent.replace(/_/g, " ")} — ${lead.name}`;
  const lines = [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    lead.phone ? `Phone: ${lead.phone}` : null,
    `Service: ${lead.service}`,
    `Intent: ${lead.intent}`,
    `Source: ${lead.source}`,
    lead.pageUrl ? `Page: ${lead.pageUrl}` : null,
    lead.message ? `\nMessage:\n${lead.message}` : null,
  ].filter(Boolean);

  const text = lines.join("\n");
  const html = lines.map((l) => `<p>${l?.replace(/\n/g, "<br>")}</p>`).join("");

  return { subject, html, text };
}

/** Send lead notification via Resend (extend for SendGrid) */
export async function sendLeadNotification(lead: StoredLead): Promise<void> {
  const to = leadConfig.notificationEmail;
  if (!to) {
    console.info("[leads] LEAD_NOTIFICATION_EMAIL not set — skipping email");
    return;
  }

  const { subject, html, text } = formatLeadEmail(lead);

  if (leadConfig.emailProvider === "resend" && leadConfig.resendApiKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${leadConfig.resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: leadConfig.emailFrom,
        to: [to],
        subject,
        html,
        text,
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend failed: ${res.status}`);
    }
    return;
  }

  // Log for dev until provider is configured
  console.info("[leads] Email notification (dev log):", { to, subject, text });
}
