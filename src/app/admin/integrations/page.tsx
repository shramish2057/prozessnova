"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { getSupabase } from "@/lib/supabase";
import type { Integration } from "@/lib/types";

const SERVICE_LABELS: Record<string, { label: string; description: string }> = {
  gemini: { label: "Google Gemini", description: "KI-Analyse und Content-Generierung" },
  resend: { label: "Resend", description: "E-Mail-Versand" },
  twilio: { label: "Twilio", description: "Telefonie und SMS" },
  vapi: { label: "Vapi", description: "Voice AI Agent" },
  elevenlabs: { label: "ElevenLabs", description: "Voice AI Alternative" },
  n8n: { label: "n8n", description: "Workflow-Automatisierung" },
};

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const { data } = await sb.from("integrations").select("*").order("service_name");
        setIntegrations((data as Integration[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, []);

  async function saveKey(id: string) {
    const sb = getSupabase();
    await sb.from("integrations").update({ api_key_encrypted: apiKey, is_active: true }).eq("id", id);
    setIntegrations((prev) => prev.map((i) => i.id === id ? { ...i, api_key_encrypted: apiKey, is_active: true } : i));
    setEditing(null);
    setApiKey("");
  }

  async function toggleActive(id: string, active: boolean) {
    const sb = getSupabase();
    await sb.from("integrations").update({ is_active: active }).eq("id", id);
    setIntegrations((prev) => prev.map((i) => i.id === id ? { ...i, is_active: active } : i));
  }

  return (
    <>
      <PageHeader title="Integrations" description="API-Verbindungen konfigurieren" />

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-ink-muted py-8 text-center">Laden...</p>
        ) : (
          integrations.map((int) => {
            const info = SERVICE_LABELS[int.service_name] || { label: int.service_name, description: "" };
            return (
              <div key={int.id} className="bg-white border border-[#E8E8E6] rounded-lg p-5">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-semibold text-ink">{info.label}</p>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${int.is_active ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-500"}`}>
                      {int.is_active ? "Aktiv" : "Inaktiv"}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleActive(int.id, !int.is_active)}
                      className="text-[11px] font-medium text-ink-muted hover:text-ink transition-colors"
                    >
                      {int.is_active ? "Deaktivieren" : "Aktivieren"}
                    </button>
                    <button
                      onClick={() => { setEditing(editing === int.id ? null : int.id); setApiKey(""); }}
                      className="text-[11px] font-medium text-ink-muted hover:text-ink transition-colors"
                    >
                      API Key bearbeiten
                    </button>
                  </div>
                </div>
                <p className="text-xs text-ink-muted">{info.description}</p>

                {editing === int.id && (
                  <div className="mt-3 flex gap-2">
                    <input
                      type="password"
                      placeholder="API Key eingeben"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-[#E8E8E6] rounded font-mono"
                    />
                    <button onClick={() => saveKey(int.id)} className="text-xs font-medium px-3 py-2 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">
                      Speichern
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
