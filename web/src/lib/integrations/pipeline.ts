import type { StoredLead } from "@/lib/leads/types";
import { dispatchLeadWebhook } from "./webhook";
import { sendLeadNotification } from "./email";
import { syncLeadToCRM } from "./crm";

export type IntegrationResult = {
  webhook: "ok" | "skipped" | "failed";
  email: "ok" | "skipped" | "failed";
  crm: "ok" | "skipped" | "failed";
};

/** Run all configured lead integrations in parallel */
export async function processLeadIntegrations(
  lead: StoredLead
): Promise<IntegrationResult> {
  const result: IntegrationResult = {
    webhook: "skipped",
    email: "skipped",
    crm: "skipped",
  };

  const hasWebhook = Boolean(process.env.LEAD_WEBHOOK_URL);
  const hasEmail =
    Boolean(process.env.LEAD_NOTIFICATION_EMAIL) &&
    (process.env.EMAIL_PROVIDER === "resend"
      ? Boolean(process.env.RESEND_API_KEY)
      : true);
  const hasCrm =
    process.env.CRM_PROVIDER &&
    process.env.CRM_PROVIDER !== "none" &&
    Boolean(process.env.CRM_API_KEY);

  if (!hasWebhook) result.webhook = "skipped";
  if (!hasEmail) result.email = "skipped";
  if (!hasCrm) result.crm = "skipped";

  const tasks: Promise<unknown>[] = [];
  if (hasWebhook) tasks.push(dispatchLeadWebhook(lead));
  if (hasEmail) tasks.push(sendLeadNotification(lead));
  if (hasCrm) tasks.push(syncLeadToCRM(lead));

  const outcomes = await Promise.allSettled(tasks);
  let i = 0;
  if (hasWebhook) {
    result.webhook = outcomes[i]?.status === "fulfilled" ? "ok" : "failed";
    if (outcomes[i]?.status === "rejected") console.error("[leads] Webhook:", outcomes[i]);
    i++;
  }
  if (hasEmail) {
    result.email = outcomes[i]?.status === "fulfilled" ? "ok" : "failed";
    if (outcomes[i]?.status === "rejected") console.error("[leads] Email:", outcomes[i]);
    i++;
  }
  if (hasCrm) {
    result.crm = outcomes[i]?.status === "fulfilled" ? "ok" : "failed";
    if (outcomes[i]?.status === "rejected") console.error("[leads] CRM:", outcomes[i]);
  }

  return result;
}
