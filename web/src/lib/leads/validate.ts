import type { LeadIntent, LeadPayload, LeadService } from "./types";

const SERVICES: LeadService[] = [
  "website",
  "social",
  "leads",
  "ai",
  "ads",
  "branding",
  "full",
];

const INTENTS: LeadIntent[] = [
  "strategy_call",
  "growth_audit",
  "general",
  "service_inquiry",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLeadPayload(body: unknown): {
  success: true;
  data: LeadPayload;
} | {
  success: false;
  errors: string[];
} {
  const errors: string[] = [];

  if (!body || typeof body !== "object") {
    return { success: false, errors: ["Invalid request body"] };
  }

  const raw = body as Record<string, unknown>;

  // Honeypot — bots fill hidden fields
  if (typeof raw.company === "string" && raw.company.trim().length > 0) {
    return { success: false, errors: ["Spam detected"] };
  }

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  const phone = typeof raw.phone === "string" ? raw.phone.trim() : undefined;
  const message = typeof raw.message === "string" ? raw.message.trim() : undefined;
  const service = raw.service as LeadService;
  const intent = (raw.intent as LeadIntent) || "general";
  const source = typeof raw.source === "string" ? raw.source : "website";
  const pageUrl = typeof raw.pageUrl === "string" ? raw.pageUrl : undefined;
  const utmSource = typeof raw.utmSource === "string" ? raw.utmSource : undefined;
  const utmMedium = typeof raw.utmMedium === "string" ? raw.utmMedium : undefined;
  const utmCampaign = typeof raw.utmCampaign === "string" ? raw.utmCampaign : undefined;

  if (name.length < 2) errors.push("Name is required");
  if (!EMAIL_RE.test(email)) errors.push("Valid email is required");
  if (!SERVICES.includes(service)) errors.push("Valid service selection is required");
  if (!INTENTS.includes(intent)) errors.push("Invalid intent");

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      name,
      email,
      phone: phone || undefined,
      service,
      message: message || undefined,
      intent,
      source,
      pageUrl,
      utmSource,
      utmMedium,
      utmCampaign,
    },
  };
}
