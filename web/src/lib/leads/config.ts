import { getCalendlyUrl } from "@/lib/site";

/**
 * Lead & conversion environment configuration.
 * Set these in Vercel / .env.local — see .env.example
 */
export const leadConfig = {
  /** Where inbound lead notifications are sent */
  notificationEmail: process.env.LEAD_NOTIFICATION_EMAIL ?? process.env.LEAD_NOTIFY_EMAIL ?? "",

  /** Generic webhook for Zapier, Make, n8n, etc. */
  webhookUrl: process.env.LEAD_WEBHOOK_URL ?? "",
  webhookSecret: process.env.LEAD_WEBHOOK_SECRET ?? "",

  /** CRM: hubspot | pipedrive | gohighlevel | none */
  crmProvider: (process.env.CRM_PROVIDER ?? "none").toLowerCase(),
  crmApiKey: process.env.CRM_API_KEY ?? "",
  crmPipelineId: process.env.CRM_PIPELINE_ID ?? "",

  /** Email provider: resend | sendgrid | none */
  emailProvider: (process.env.EMAIL_PROVIDER ?? "none").toLowerCase(),
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  emailFrom: process.env.LEAD_EMAIL_FROM ?? "Bluetech Agency <onboarding@resend.dev>",

  /** Future: AI chatbot widget */
  chatbotEnabled: process.env.NEXT_PUBLIC_CHATBOT_ENABLED === "true",
  chatbotProvider: process.env.NEXT_PUBLIC_CHATBOT_PROVIDER ?? "",

  /** Analytics / lead tracking */
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",

  /** Calendly — only when NEXT_PUBLIC_CALENDLY_EMBED_URL is set */
  calendlyEmbedUrl: getCalendlyUrl() ?? "",
} as const;

export const publicLeadConfig = {
  calendlyEmbedUrl: leadConfig.calendlyEmbedUrl,
  chatbotEnabled: leadConfig.chatbotEnabled,
} as const;
