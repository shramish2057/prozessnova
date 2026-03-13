"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { getSupabase } from "@/lib/supabase";

interface SettingsData {
  target_regions: string[];
  target_industries: string[];
  daily_lead_limit: number;
  company_info: {
    name: string;
    address: string;
    phone: string;
    email: string;
  };
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>({
    target_regions: [],
    target_industries: [],
    daily_lead_limit: 20,
    company_info: { name: "ProzessNova", address: "", phone: "", email: "" },
  });
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const { data } = await sb.from("settings").select("*");
        if (data) {
          const mapped: Record<string, unknown> = {};
          data.forEach((row: { key: string; value: unknown }) => {
            mapped[row.key] = row.value;
          });
          setSettings({
            target_regions: (mapped.target_regions as string[]) || [],
            target_industries: (mapped.target_industries as string[]) || [],
            daily_lead_limit: (mapped.daily_lead_limit as number) || 20,
            company_info: (mapped.company_info as SettingsData["company_info"]) || settings.company_info,
          });
        }
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, []);

  async function save() {
    try {
      const sb = getSupabase();
      const entries = [
        { key: "target_regions", value: settings.target_regions },
        { key: "target_industries", value: settings.target_industries },
        { key: "daily_lead_limit", value: settings.daily_lead_limit },
        { key: "company_info", value: settings.company_info },
      ];
      for (const entry of entries) {
        await sb.from("settings").upsert({ key: entry.key, value: entry.value }, { onConflict: "key" });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch { /* ignore */ }
  }

  if (loading) return <p className="text-sm text-ink-muted py-8">Laden...</p>;

  return (
    <>
      <PageHeader
        title="Settings"
        description="Admin-Einstellungen konfigurieren"
        actions={
          <button onClick={save} className="text-xs font-medium px-4 py-1.5 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">
            {saved ? "Gespeichert ✓" : "Speichern"}
          </button>
        }
      />

      <div className="space-y-6 max-w-[700px]">
        {/* Company info */}
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">Unternehmen</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] text-ink-faint block mb-1">Name</label>
              <input value={settings.company_info.name} onChange={(e) => setSettings({ ...settings, company_info: { ...settings.company_info, name: e.target.value } })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            </div>
            <div>
              <label className="text-[11px] text-ink-faint block mb-1">Adresse</label>
              <input value={settings.company_info.address} onChange={(e) => setSettings({ ...settings, company_info: { ...settings.company_info, address: e.target.value } })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            </div>
            <div>
              <label className="text-[11px] text-ink-faint block mb-1">Telefon</label>
              <input value={settings.company_info.phone} onChange={(e) => setSettings({ ...settings, company_info: { ...settings.company_info, phone: e.target.value } })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            </div>
            <div>
              <label className="text-[11px] text-ink-faint block mb-1">E-Mail</label>
              <input value={settings.company_info.email} onChange={(e) => setSettings({ ...settings, company_info: { ...settings.company_info, email: e.target.value } })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            </div>
          </div>
        </div>

        {/* Lead discovery */}
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">Lead Discovery</p>
          <div className="mb-4">
            <label className="text-[11px] text-ink-faint block mb-1">Tägliches Lead-Limit</label>
            <input type="number" value={settings.daily_lead_limit} onChange={(e) => setSettings({ ...settings, daily_lead_limit: parseInt(e.target.value) || 20 })} className="w-32 px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
          </div>
          <div className="mb-4">
            <label className="text-[11px] text-ink-faint block mb-1">Zielregionen (kommagetrennt)</label>
            <input value={settings.target_regions.join(", ")} onChange={(e) => setSettings({ ...settings, target_regions: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
          </div>
          <div>
            <label className="text-[11px] text-ink-faint block mb-1">Zielbranchen (kommagetrennt)</label>
            <input value={settings.target_industries.join(", ")} onChange={(e) => setSettings({ ...settings, target_industries: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
          </div>
        </div>
      </div>
    </>
  );
}
