import { NextResponse } from "next/server";
import { validateLeadPayload } from "@/lib/leads/validate";
import { processLeadIntegrations } from "@/lib/integrations/pipeline";
import type { StoredLead } from "@/lib/leads/types";

export const runtime = "nodejs";

function createLeadId(): string {
  return `bt_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = validateLeadPayload(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, error: validated.errors.join(", ") },
        { status: 400 }
      );
    }

    const lead: StoredLead = {
      ...validated.data,
      id: createLeadId(),
      createdAt: new Date().toISOString(),
      status: "received",
    };

    // Always accept lead if validation passes — integrations are best-effort
    const integrations = await processLeadIntegrations(lead);

    const anyFailed = Object.values(integrations).includes("failed");
    if (anyFailed) {
      lead.status = "routed";
    }

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: "Thanks — we'll be in touch within 24 hours.",
      integrations,
    });
  } catch (error) {
    console.error("[api/leads]", error);
    return NextResponse.json(
      { success: false, error: "Unable to submit. Please email us directly." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { status: "ok", endpoint: "POST /api/leads" },
    { status: 200 }
  );
}
