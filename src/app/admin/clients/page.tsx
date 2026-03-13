"use client";

import { useState, useEffect, useCallback } from "react";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { BusinessLead, LeadStatus } from "@/lib/types";
import { LEAD_STATUS_LABELS } from "@/lib/types";

const INDUSTRIES = [
  "clinics", "dental_clinics", "restaurants", "smes",
  "local_services", "legal_offices", "real_estate", "trade_businesses",
];
const CITIES = [
  "Frankfurt", "Mannheim", "Ludwigshafen", "Frankenthal", "Mainz", "Heidelberg",
];

export default function ClientFinderPage() {
  const [leads, setLeads] = useState<BusinessLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterCity, setFilterCity] = useState<string>("all");
  const [filterIndustry, setFilterIndustry] = useState<string>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editField, setEditField] = useState<{ field: string; value: string }>({ field: "", value: "" });
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);

  const [form, setForm] = useState({
    business_name: "",
    domain: "",
    industry: "",
    city: "",
    contact_email: "",
    contact_phone: "",
    detected_missing_functionality: "",
    suggested_automation: "",
    notes: "",
  });

  const loadLeads = useCallback(async () => {
    try {
      const sb = getSupabase();
      let query = sb.from("business_leads").select("*").order("created_at", { ascending: false });
      if (filterStatus !== "all") query = query.eq("status", filterStatus);
      if (filterCity !== "all") query = query.eq("city", filterCity);
      if (filterIndustry !== "all") query = query.eq("industry", filterIndustry);
      if (search) query = query.ilike("business_name", `%${search}%`);
      const { data } = await query.limit(200);
      setLeads((data as BusinessLead[]) || []);
    } catch {
      // not configured
    } finally {
      setLoading(false);
    }
  }, [filterStatus, filterCity, filterIndustry, search]);

  useEffect(() => { loadLeads(); }, [loadLeads]);

  async function checkDuplicate(): Promise<boolean> {
    const sb = getSupabase();
    const checks = [];
    if (form.domain) checks.push(sb.from("business_leads").select("id").eq("domain", form.domain).limit(1));
    if (form.contact_email) checks.push(sb.from("business_leads").select("id").eq("contact_email", form.contact_email).limit(1));
    if (form.contact_phone) checks.push(sb.from("business_leads").select("id").eq("contact_phone", form.contact_phone).limit(1));
    const results = await Promise.all(checks);
    for (const r of results) {
      if (r.data && r.data.length > 0) return true;
    }
    return false;
  }

  async function handleAdd() {
    if (!form.business_name) return;
    setDuplicateWarning(null);
    const isDup = await checkDuplicate();
    if (isDup) {
      setDuplicateWarning("Ein Lead mit dieser Domain, E-Mail oder Telefonnummer existiert bereits.");
      return;
    }
    const sb = getSupabase();
    await sb.from("business_leads").insert([{ ...form, lead_source: "manual" }]);
    setForm({ business_name: "", domain: "", industry: "", city: "", contact_email: "", contact_phone: "", detected_missing_functionality: "", suggested_automation: "", notes: "" });
    setShowForm(false);
    loadLeads();
  }

  async function handleAnalyze() {
    if (!form.domain) return;
    try {
      const res = await fetch("/api/admin/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: form.domain }),
      });
      if (res.ok) {
        const data = await res.json();
        setForm((prev) => ({
          ...prev,
          detected_missing_functionality: data.detected_missing_functionality || prev.detected_missing_functionality,
          suggested_automation: data.suggested_automation || prev.suggested_automation,
        }));
      }
    } catch { /* ignore */ }
  }

  async function handleInlineEdit(id: string, field: string, value: string) {
    const sb = getSupabase();
    await sb.from("business_leads").update({ [field]: value }).eq("id", id);
    setEditingId(null);
    loadLeads();
  }

  async function handleStatusChange(id: string, status: LeadStatus) {
    const sb = getSupabase();
    await sb.from("business_leads").update({ status }).eq("id", id);
    loadLeads();
  }

  function exportCSV() {
    const headers = ["business_name", "domain", "industry", "city", "contact_email", "contact_phone", "lead_score", "status", "suggested_automation"];
    const rows = leads.map((l) => headers.map((h) => `"${(l[h as keyof BusinessLead] ?? "").toString().replace(/"/g, '""')}"`).join(","));
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  }

  return (
    <>
      <PageHeader
        title="Client Finder"
        description="Potenzielle Kunden finden und verwalten"
        actions={
          <div className="flex gap-2">
            <button onClick={exportCSV} className="text-xs font-medium px-3 py-1.5 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors">
              CSV Export
            </button>
            <button onClick={() => setShowForm(!showForm)} className="text-xs font-medium px-3 py-1.5 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">
              + Add Lead
            </button>
          </div>
        }
      />

      {/* Add Lead Form */}
      {showForm && (
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <input placeholder="Firmenname *" value={form.business_name} onChange={(e) => setForm({ ...form, business_name: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <div className="flex gap-2">
              <input placeholder="Domain / Website" value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })} className="flex-1 px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
              <button onClick={handleAnalyze} className="text-[11px] font-medium px-3 py-2 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors shrink-0">
                Analyze
              </button>
            </div>
            <select value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded bg-white">
              <option value="">Branche</option>
              {INDUSTRIES.map((i) => <option key={i} value={i}>{i.replace(/_/g, " ")}</option>)}
            </select>
            <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded bg-white">
              <option value="">Stadt</option>
              {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input placeholder="E-Mail" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input placeholder="Telefon" value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
          </div>
          <textarea placeholder="Fehlende Funktionalität" value={form.detected_missing_functionality} onChange={(e) => setForm({ ...form, detected_missing_functionality: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded mb-3" />
          <textarea placeholder="Automatisierungsvorschlag" value={form.suggested_automation} onChange={(e) => setForm({ ...form, suggested_automation: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded mb-3" />
          <textarea placeholder="Notizen" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded mb-4" />
          {duplicateWarning && <p className="text-sm text-red-600 mb-3">{duplicateWarning}</p>}
          <div className="flex gap-2">
            <button onClick={handleAdd} className="text-xs font-medium px-4 py-2 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">Lead speichern</button>
            <button onClick={() => { setShowForm(false); setDuplicateWarning(null); }} className="text-xs font-medium px-4 py-2 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors">Abbrechen</button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input placeholder="Suchen..." value={search} onChange={(e) => setSearch(e.target.value)} className="px-3 py-1.5 text-sm border border-[#E8E8E6] rounded w-48" />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-1.5 text-sm border border-[#E8E8E6] rounded bg-white">
          <option value="all">Alle Status</option>
          {Object.entries(LEAD_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={filterCity} onChange={(e) => setFilterCity(e.target.value)} className="px-3 py-1.5 text-sm border border-[#E8E8E6] rounded bg-white">
          <option value="all">Alle Städte</option>
          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filterIndustry} onChange={(e) => setFilterIndustry(e.target.value)} className="px-3 py-1.5 text-sm border border-[#E8E8E6] rounded bg-white">
          <option value="all">Alle Branchen</option>
          {INDUSTRIES.map((i) => <option key={i} value={i}>{i.replace(/_/g, " ")}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E8E8E6] rounded-lg overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#E8E8E6]">
              {["Firma", "Domain", "Branche", "Stadt", "E-Mail", "Score", "Status", "Quelle"].map((h) => (
                <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="px-4 py-8 text-sm text-ink-muted text-center">Laden...</td></tr>
            ) : leads.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-8 text-sm text-ink-muted text-center">Keine Leads gefunden.</td></tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id} className="border-b border-[#E8E8E6] last:border-0 hover:bg-zinc-50/50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-ink max-w-[180px] truncate">{lead.business_name}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted max-w-[140px] truncate">{lead.domain || "—"}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted">{lead.industry?.replace(/_/g, " ") || "—"}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted">{lead.city || "—"}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted max-w-[160px] truncate">{lead.contact_email || "—"}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-ink">{lead.lead_score}</td>
                  <td className="px-4 py-3">
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                      className="text-[11px] font-semibold px-2 py-0.5 rounded border-0 bg-transparent cursor-pointer"
                    >
                      {Object.entries(LEAD_STATUS_LABELS).map(([k, v]) => (
                        <option key={k} value={k}>{v}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-[11px] text-ink-faint">{lead.lead_source}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
