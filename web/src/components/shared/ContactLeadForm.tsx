"use client";

import { useSearchParams } from "next/navigation";
import { LeadForm } from "@/components/shared/LeadForm";
import type { LeadIntent } from "@/lib/leads/types";

function intentFromParam(param: string | null): LeadIntent {
  if (param === "audit") return "growth_audit";
  if (param === "call") return "strategy_call";
  return "general";
}

export function ContactLeadForm() {
  const searchParams = useSearchParams();
  const intent = intentFromParam(searchParams.get("intent"));

  return <LeadForm source="contact_page" defaultIntent={intent} />;
}
