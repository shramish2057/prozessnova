"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { getSupabase } from "@/lib/supabase";
import type { VoiceAgent, CallLog } from "@/lib/types";

export default function VoiceAgentsPage() {
  const [agents, setAgents] = useState<VoiceAgent[]>([]);
  const [calls, setCalls] = useState<CallLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<VoiceAgent | null>(null);
  const [form, setForm] = useState({
    name: "",
    provider: "vapi",
    phone_number: "",
    system_prompt: "",
    voice_id: "",
  });

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const [agentsRes, callsRes] = await Promise.all([
          sb.from("voice_agents").select("*").order("created_at", { ascending: false }),
          sb.from("call_logs").select("*").order("created_at", { ascending: false }).limit(50),
        ]);
        setAgents((agentsRes.data as VoiceAgent[]) || []);
        setCalls((callsRes.data as CallLog[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, []);

  async function createAgent() {
    if (!form.name) return;
    try {
      const sb = getSupabase();
      await sb.from("voice_agents").insert([form]);
      setShowForm(false);
      setForm({ name: "", provider: "vapi", phone_number: "", system_prompt: "", voice_id: "" });
      const { data } = await sb.from("voice_agents").select("*").order("created_at", { ascending: false });
      setAgents((data as VoiceAgent[]) || []);
    } catch { /* ignore */ }
  }

  async function toggleAgent(id: string, active: boolean) {
    const sb = getSupabase();
    await sb.from("voice_agents").update({ is_active: active }).eq("id", id);
    setAgents((prev) => prev.map((a) => a.id === id ? { ...a, is_active: active } : a));
  }

  return (
    <>
      <PageHeader
        title="Voice Agents"
        description="KI-Sprachassistenten verwalten"
        actions={
          <button onClick={() => setShowForm(!showForm)} className="text-xs font-medium px-3 py-1.5 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">
            + Neuer Agent
          </button>
        }
      />

      {showForm && (
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input placeholder="Agent Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <select value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded bg-white">
              <option value="vapi">Vapi</option>
              <option value="elevenlabs">ElevenLabs</option>
            </select>
            <input placeholder="Telefonnummer" value={form.phone_number} onChange={(e) => setForm({ ...form, phone_number: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input placeholder="Voice ID" value={form.voice_id} onChange={(e) => setForm({ ...form, voice_id: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
          </div>
          <textarea placeholder="System Prompt" value={form.system_prompt} onChange={(e) => setForm({ ...form, system_prompt: e.target.value })} rows={4} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded mb-4 font-mono" />
          <div className="flex gap-2">
            <button onClick={createAgent} className="text-xs font-medium px-4 py-2 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">Erstellen</button>
            <button onClick={() => setShowForm(false)} className="text-xs font-medium px-4 py-2 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors">Abbrechen</button>
          </div>
        </div>
      )}

      {/* Agents grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {agents.map((agent) => (
          <div key={agent.id} className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-semibold text-ink">{agent.name}</p>
                <p className="text-[11px] text-ink-faint">{agent.provider} · {agent.phone_number || "Keine Nummer"}</p>
              </div>
              <button
                onClick={() => toggleAgent(agent.id, !agent.is_active)}
                className={`text-[10px] font-semibold px-2 py-0.5 rounded ${agent.is_active ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-500"}`}
              >
                {agent.is_active ? "Aktiv" : "Inaktiv"}
              </button>
            </div>
            {agent.system_prompt && (
              <p className="text-xs text-ink-muted line-clamp-3 mb-3">{agent.system_prompt}</p>
            )}
            <button
              onClick={() => setSelectedAgent(selectedAgent?.id === agent.id ? null : agent)}
              className="text-[11px] font-medium text-ink-muted hover:text-ink transition-colors"
            >
              {selectedAgent?.id === agent.id ? "Schließen" : "Details anzeigen"}
            </button>
          </div>
        ))}
      </div>

      {/* Call logs */}
      <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-3">
        Anrufprotokoll
      </p>
      <div className="bg-white border border-[#E8E8E6] rounded-lg overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#E8E8E6]">
              {["Nummer", "Richtung", "Dauer", "Zusammenfassung", "Datum"].map((h) => (
                <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {calls.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-sm text-ink-muted text-center">Keine Anrufe protokolliert.</td></tr>
            ) : (
              calls.map((call) => (
                <tr key={call.id} className="border-b border-[#E8E8E6] last:border-0">
                  <td className="px-4 py-3 text-sm text-ink">{call.phone_number || "—"}</td>
                  <td className="px-4 py-3 text-[11px] text-ink-muted">{call.direction}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted">{call.duration_seconds ? `${Math.floor(call.duration_seconds / 60)}:${String(call.duration_seconds % 60).padStart(2, "0")}` : "—"}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted max-w-[240px] truncate">{call.summary || "—"}</td>
                  <td className="px-4 py-3 text-[11px] text-ink-faint">{new Date(call.created_at).toLocaleString("de-DE")}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
