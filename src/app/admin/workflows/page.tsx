"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { BusinessLead, WorkflowStage } from "@/lib/types";
import { WORKFLOW_STAGE_LABELS } from "@/lib/types";

const STAGES: WorkflowStage[] = [
  "lead_identified", "outreach_sent", "response_received", "discussion",
  "proposal_sent", "agreement_reached", "implementation_started",
  "implementation_completed", "invoice_sent", "paid", "unpaid",
];

export default function WorkflowsPage() {
  const [leads, setLeads] = useState<BusinessLead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const { data } = await sb.from("business_leads").select("*").order("updated_at", { ascending: false });
        setLeads((data as BusinessLead[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, []);

  async function moveStage(id: string, stage: WorkflowStage) {
    const sb = getSupabase();
    await sb.from("business_leads").update({ workflow_stage: stage }).eq("id", id);
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, workflow_stage: stage } : l));
  }

  const grouped = STAGES.reduce((acc, stage) => {
    acc[stage] = leads.filter((l) => l.workflow_stage === stage);
    return acc;
  }, {} as Record<WorkflowStage, BusinessLead[]>);

  return (
    <>
      <PageHeader title="Workflows" description="Client Lifecycle Pipeline" />

      <div className="overflow-x-auto pb-4">
        <div className="flex gap-3 min-w-max">
          {STAGES.map((stage) => (
            <div key={stage} className="w-[200px] shrink-0">
              <div className="flex items-center justify-between mb-2 px-1">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-faint">
                  {WORKFLOW_STAGE_LABELS[stage]}
                </p>
                <span className="text-[10px] font-bold text-ink-faint bg-zinc-100 px-1.5 py-0.5 rounded">
                  {grouped[stage]?.length || 0}
                </span>
              </div>
              <div className="bg-zinc-50 rounded-lg p-2 min-h-[200px] space-y-2">
                {grouped[stage]?.map((lead) => (
                  <div key={lead.id} className="bg-white border border-[#E8E8E6] rounded p-3">
                    <p className="text-xs font-semibold text-ink mb-1 truncate">{lead.business_name}</p>
                    <p className="text-[10px] text-ink-faint mb-2">{lead.city}</p>
                    <select
                      value={stage}
                      onChange={(e) => moveStage(lead.id, e.target.value as WorkflowStage)}
                      className="w-full text-[10px] px-1.5 py-1 border border-[#E8E8E6] rounded bg-white"
                    >
                      {STAGES.map((s) => (
                        <option key={s} value={s}>{WORKFLOW_STAGE_LABELS[s]}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
