import type { StoredLead } from "@/lib/leads/types";
import { leadConfig } from "@/lib/leads/config";

/**
 * CRM adapter stub — extend per provider.
 * Supported env: CRM_PROVIDER=hubspot|pipedrive|gohighlevel
 */
export async function syncLeadToCRM(lead: StoredLead): Promise<void> {
  const provider = leadConfig.crmProvider;

  if (provider === "none" || !provider) {
    return;
  }

  if (!leadConfig.crmApiKey) {
    console.warn(`[leads] CRM_PROVIDER=${provider} but CRM_API_KEY missing`);
    return;
  }

  // Placeholder: wire HubSpot / GoHighLevel / Pipedrive REST APIs here
  console.info(`[leads] CRM sync queued (${provider}):`, {
    leadId: lead.id,
    email: lead.email,
    pipeline: leadConfig.crmPipelineId,
  });

  // Example HubSpot shape for future implementation:
  // POST https://api.hubapi.com/crm/v3/objects/contacts
}
