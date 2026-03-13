"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { Email, BusinessLead } from "@/lib/types";

export default function OutreachPage() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [leads, setLeads] = useState<BusinessLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCompose, setShowCompose] = useState(false);
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [sending, setSending] = useState(false);

  const [draft, setDraft] = useState({
    to_email: "",
    subject: "",
    body_html: "",
  });

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const [emailsRes, leadsRes] = await Promise.all([
          sb.from("emails").select("*").order("created_at", { ascending: false }).limit(100),
          sb.from("business_leads").select("id, business_name, contact_email, suggested_automation, city, industry").not("contact_email", "is", null).order("created_at", { ascending: false }).limit(200),
        ]);
        setEmails((emailsRes.data as Email[]) || []);
        setLeads((leadsRes.data as BusinessLead[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, []);

  async function generateEmail(lead: BusinessLead) {
    setGenerating(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          lead: {
            business_name: lead.business_name,
            industry: lead.industry,
            city: lead.city,
            suggested_automation: lead.suggested_automation,
          },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setDraft({
          to_email: lead.contact_email || "",
          subject: data.subject || "",
          body_html: data.body || "",
        });
        setShowCompose(true);
      }
    } catch { /* ignore */ }
    setGenerating(false);
  }

  async function sendEmail() {
    if (!draft.to_email || !draft.subject) return;
    setSending(true);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send", ...draft }),
      });
      if (res.ok) {
        setShowCompose(false);
        setDraft({ to_email: "", subject: "", body_html: "" });
        // Reload
        const sb = getSupabase();
        const { data } = await sb.from("emails").select("*").order("created_at", { ascending: false }).limit(100);
        setEmails((data as Email[]) || []);
      }
    } catch { /* ignore */ }
    setSending(false);
  }

  async function sendBulk() {
    if (selectedLeads.length === 0) return;
    setSending(true);
    try {
      await fetch("/api/admin/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "bulk", lead_ids: selectedLeads }),
      });
      setSelectedLeads([]);
    } catch { /* ignore */ }
    setSending(false);
  }

  return (
    <>
      <PageHeader
        title="Outreach"
        description="E-Mail-Kampagnen und Outreach verwalten"
        actions={
          <div className="flex gap-2">
            {selectedLeads.length > 0 && (
              <button onClick={sendBulk} disabled={sending} className="text-xs font-medium px-3 py-1.5 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors disabled:opacity-50">
                {sending ? "Senden..." : `${selectedLeads.length} Leads kontaktieren`}
              </button>
            )}
            <button onClick={() => setShowCompose(!showCompose)} className="text-xs font-medium px-3 py-1.5 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">
              + Neue E-Mail
            </button>
          </div>
        }
      />

      {/* Compose form */}
      {showCompose && (
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5 mb-6">
          <div className="space-y-3 mb-4">
            <input placeholder="An (E-Mail)" value={draft.to_email} onChange={(e) => setDraft({ ...draft, to_email: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input placeholder="Betreff" value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <textarea placeholder="E-Mail Inhalt (HTML)" value={draft.body_html} onChange={(e) => setDraft({ ...draft, body_html: e.target.value })} rows={10} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded font-mono" />
          </div>
          <div className="flex gap-2">
            <button onClick={sendEmail} disabled={sending} className="text-xs font-medium px-4 py-2 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors disabled:opacity-50">
              {sending ? "Senden..." : "Senden"}
            </button>
            <button onClick={() => setShowCompose(false)} className="text-xs font-medium px-4 py-2 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors">
              Abbrechen
            </button>
          </div>
        </div>
      )}

      {/* Available leads for outreach */}
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-3">
          Leads kontaktieren
        </p>
        <div className="bg-white border border-[#E8E8E6] rounded-lg overflow-x-auto max-h-[300px] overflow-y-auto">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-[#E8E8E6]">
                <th className="px-4 py-2 w-8"><input type="checkbox" onChange={(e) => setSelectedLeads(e.target.checked ? leads.map((l) => l.id) : [])} /></th>
                <th className="px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">Firma</th>
                <th className="px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">E-Mail</th>
                <th className="px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">Automation</th>
                <th className="px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">Aktion</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-[#E8E8E6] last:border-0">
                  <td className="px-4 py-2">
                    <input type="checkbox" checked={selectedLeads.includes(lead.id)} onChange={(e) => setSelectedLeads(e.target.checked ? [...selectedLeads, lead.id] : selectedLeads.filter((id) => id !== lead.id))} />
                  </td>
                  <td className="px-4 py-2 text-sm text-ink">{lead.business_name}</td>
                  <td className="px-4 py-2 text-sm text-ink-muted">{lead.contact_email}</td>
                  <td className="px-4 py-2 text-sm text-ink-muted max-w-[200px] truncate">{lead.suggested_automation || "—"}</td>
                  <td className="px-4 py-2">
                    <button onClick={() => generateEmail(lead)} disabled={generating} className="text-[11px] font-medium text-ink-muted hover:text-ink transition-colors">
                      {generating ? "..." : "E-Mail generieren"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sent emails log */}
      <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-3">
        E-Mail Verlauf
      </p>
      <div className="bg-white border border-[#E8E8E6] rounded-lg overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#E8E8E6]">
              {["An", "Betreff", "Status", "Gesendet"].map((h) => (
                <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {emails.length === 0 ? (
              <tr><td colSpan={4} className="px-4 py-8 text-sm text-ink-muted text-center">Noch keine E-Mails gesendet.</td></tr>
            ) : (
              emails.map((email) => (
                <tr key={email.id} className="border-b border-[#E8E8E6] last:border-0">
                  <td className="px-4 py-3 text-sm text-ink">{email.to_email}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted max-w-[240px] truncate">{email.subject}</td>
                  <td className="px-4 py-3"><StatusBadge status={email.status} /></td>
                  <td className="px-4 py-3 text-[11px] text-ink-faint">
                    {email.sent_at ? new Date(email.sent_at).toLocaleString("de-DE") : "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
