import type { LeadPayload, LeadSubmissionResult } from "./types";

export async function submitLead(
  payload: LeadPayload
): Promise<LeadSubmissionResult> {
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    return {
      success: false,
      error: data.error ?? "Submission failed",
    };
  }

  return {
    success: true,
    leadId: data.leadId,
    message: data.message,
  };
}

/** Capture UTM params from current URL */
export function getUtmParams(): Pick<
  LeadPayload,
  "utmSource" | "utmMedium" | "utmCampaign"
> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
  };
}

export function getLeadIntentFromSearch(): LeadPayload["intent"] {
  if (typeof window === "undefined") return "general";
  const intent = new URLSearchParams(window.location.search).get("intent");
  if (intent === "audit") return "growth_audit";
  if (intent === "call") return "strategy_call";
  return "general";
}
