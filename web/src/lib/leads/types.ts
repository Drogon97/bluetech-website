/** Lead intent — drives routing, automation, and CRM tags */
export type LeadIntent = "strategy_call" | "growth_audit" | "general" | "service_inquiry";

export type LeadService =
  | "website"
  | "social"
  | "leads"
  | "ai"
  | "ads"
  | "branding"
  | "full";

export interface LeadPayload {
  name: string;
  email: string;
  phone?: string;
  service: LeadService;
  message?: string;
  intent: LeadIntent;
  source: string;
  pageUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface LeadSubmissionResult {
  success: boolean;
  leadId?: string;
  message?: string;
  error?: string;
}

export interface StoredLead extends LeadPayload {
  id: string;
  createdAt: string;
  status: "received" | "routed" | "failed";
}
