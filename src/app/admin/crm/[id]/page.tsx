"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { BusinessLead, Email, LeadStatus } from "@/lib/types";
import { LEAD_STATUS_LABELS, WORKFLOW_STAGE_LABELS } from "@/lib/types";

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [lead, setLead] = useState<BusinessLead | null>(null);
  const [emails, setEmails] = useState<Email[]>([]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const [leadRes, emailsRes] = await Promise.all([
          sb.from("business_leads").select("*").eq("id", id).single(),
          sb.from("emails").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
        ]);
        if (leadRes.data) {
          setLead(leadRes.data as BusinessLead);
          setNotes(leadRes.data.notes || "");
        }
        setEmails((emailsRes.data as Email[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, [id]);

  async function updateField(field: string, value: string) {
    const sb = getSupabase();
    await sb.from("business_leads").update({ [field]: value }).eq("id", id);
    setLead((prev) => prev ? { ...prev, [field]: value } : prev);
  }

  async function saveNotes() {
    await updateField("notes", notes);
  }

  if (loading) return <p className="text-sm text-ink-muted py-8">Laden...</p>;
  if (!lead) return <p className="text-sm text-ink-muted py-8">Lead nicht gefunden.</p>;

  return (
    <>
      <PageHeader
        title={lead.business_name}
        description={`${lead.city || ""} · ${lead.industry?.replace(/_/g, " ") || ""}`}
        actions={
          <button onClick={() => router.back()} className="text-xs font-medium px-3 py-1.5 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors">
            Zurück
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Details */}
          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">Details</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[11px] text-ink-faint mb-0.5">Domain</p>
                <p className="text-ink">{lead.domain || "—"}</p>
              </div>
              <div>
                <p className="text-[11px] text-ink-faint mb-0.5">E-Mail</p>
                <p className="text-ink">{lead.contact_email || "—"}</p>
              </div>
              <div>
                <p className="text-[11px] text-ink-faint mb-0.5">Telefon</p>
                <p className="text-ink">{lead.contact_phone || "—"}</p>
              </div>
              <div>
                <p className="text-[11px] text-ink-faint mb-0.5">Lead Score</p>
                <p className="text-ink font-semibold">{lead.lead_score}</p>
              </div>
              <div>
                <p className="text-[11px] text-ink-faint mb-0.5">Quelle</p>
                <p className="text-ink">{lead.lead_source}</p>
              </div>
              <div>
                <p className="text-[11px] text-ink-faint mb-0.5">Erstellt</p>
                <p className="text-ink">{new Date(lead.created_at).toLocaleDateString("de-DE")}</p>
              </div>
            </div>
          </div>

          {/* Automation */}
          {(lead.detected_missing_functionality || lead.suggested_automation) && (
            <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">Automatisierung</p>
              {lead.detected_missing_functionality && (
                <div className="mb-4">
                  <p className="text-[11px] text-ink-faint mb-1">Fehlende Funktionalität</p>
                  <p className="text-sm text-ink">{lead.detected_missing_functionality}</p>
                </div>
              )}
              {lead.suggested_automation && (
                <div>
                  <p className="text-[11px] text-ink-faint mb-1">Vorgeschlagene Automatisierung</p>
                  <p className="text-sm text-ink">{lead.suggested_automation}</p>
                </div>
              )}
            </div>
          )}

          {/* Notes */}
          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-3">Notizen</p>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded mb-3" placeholder="Notizen hinzufügen..." />
            <button onClick={saveNotes} className="text-xs font-medium px-3 py-1.5 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">
              Speichern
            </button>
          </div>

          {/* Email history */}
          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">E-Mail Verlauf</p>
            {emails.length === 0 ? (
              <p className="text-sm text-ink-muted">Keine E-Mails.</p>
            ) : (
              <div className="space-y-3">
                {emails.map((e) => (
                  <div key={e.id} className="flex items-start justify-between border-b border-[#E8E8E6] last:border-0 pb-3 last:pb-0">
                    <div>
                      <p className="text-sm text-ink">{e.subject}</p>
                      <p className="text-[11px] text-ink-faint">{e.to_email}</p>
                    </div>
                    <div className="text-right">
                      <StatusBadge status={e.status} />
                      <p className="text-[10px] text-ink-faint mt-1">
                        {new Date(e.created_at).toLocaleDateString("de-DE")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-3">Status</p>
            <select
              value={lead.status}
              onChange={(e) => updateField("status", e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded bg-white"
            >
              {Object.entries(LEAD_STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-3">Workflow</p>
            <select
              value={lead.workflow_stage}
              onChange={(e) => updateField("workflow_stage", e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded bg-white"
            >
              {Object.entries(WORKFLOW_STAGE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </>
  );
}
