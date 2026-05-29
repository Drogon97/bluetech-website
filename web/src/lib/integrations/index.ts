/**
 * Lead integration layer — extend providers here.
 *
 * Flow: LeadForm → POST /api/leads → processLeadIntegrations()
 *   ├── webhook.ts   → Zapier, Make, n8n
 *   ├── email.ts     → Resend notifications
 *   └── crm.ts       → HubSpot, GHL, Pipedrive (stubs)
 *
 * Future:
 *   - AI chatbot widget (NEXT_PUBLIC_CHATBOT_*)
 *   - Analytics lead events (GA4)
 *   - Admin dashboard API
 */

export { processLeadIntegrations } from "./pipeline";
export { dispatchLeadWebhook } from "./webhook";
export { sendLeadNotification } from "./email";
export { syncLeadToCRM } from "./crm";
