"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { BusinessLead } from "@/lib/types";
import { LEAD_STATUS_LABELS } from "@/lib/types";

export default function CRMPage() {
  const [leads, setLeads] = useState<BusinessLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        let query = sb.from("business_leads").select("*").order("updated_at", { ascending: false });
        if (search) query = query.ilike("business_name", `%${search}%`);
        const { data } = await query.limit(200);
        setLeads((data as BusinessLead[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, [search]);

  return (
    <>
      <PageHeader title="Leads & CRM" description="Alle Leads und Kundenbeziehungen" />

      <div className="flex gap-3 mb-4">
        <input placeholder="Lead suchen..." value={search} onChange={(e) => setSearch(e.target.value)} className="px-3 py-1.5 text-sm border border-[#E8E8E6] rounded w-64" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <p className="text-sm text-ink-muted col-span-3 py-8 text-center">Laden...</p>
        ) : leads.length === 0 ? (
          <p className="text-sm text-ink-muted col-span-3 py-8 text-center">Keine Leads vorhanden.</p>
        ) : (
          leads.map((lead) => (
            <Link
              key={lead.id}
              href={`/admin/crm/${lead.id}`}
              className="bg-white border border-[#E8E8E6] rounded-lg p-5 hover:border-zinc-300 transition-colors block"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold text-ink">{lead.business_name}</p>
                  <p className="text-[11px] text-ink-faint">{lead.city} · {lead.industry?.replace(/_/g, " ")}</p>
                </div>
                <StatusBadge status={lead.status} label={LEAD_STATUS_LABELS[lead.status]} />
              </div>
              {lead.suggested_automation && (
                <p className="text-xs text-ink-muted line-clamp-2 mb-3">{lead.suggested_automation}</p>
              )}
              <div className="flex items-center justify-between text-[11px] text-ink-faint">
                <span>Score: {lead.lead_score}</span>
                <span>{new Date(lead.updated_at).toLocaleDateString("de-DE")}</span>
              </div>
            </Link>
          ))
        )}
      </div>
    </>
  );
}
