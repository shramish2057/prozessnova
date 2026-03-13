"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import { getSupabase } from "@/lib/supabase";
import type { ActivityLog } from "@/lib/types";

export default function ActivityPage() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        let query = sb.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(200);
        if (filter !== "all") query = query.eq("event_type", filter);
        const { data } = await query;
        setLogs((data as ActivityLog[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, [filter]);

  const eventTypes = ["all", "email_sent", "call_received", "workflow_update", "lead_status_change", "user_action"];

  return (
    <>
      <PageHeader title="Activity Logs" description="Alle Ereignisse und Aktionen" />

      <div className="flex gap-2 mb-4">
        {eventTypes.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`text-[11px] font-medium px-3 py-1.5 rounded transition-colors ${
              filter === t ? "bg-[#111] text-white" : "bg-white border border-[#E8E8E6] text-ink-muted hover:bg-zinc-50"
            }`}
          >
            {t === "all" ? "Alle" : t.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      <div className="bg-white border border-[#E8E8E6] rounded-lg">
        {loading ? (
          <p className="text-sm text-ink-muted py-8 text-center">Laden...</p>
        ) : logs.length === 0 ? (
          <p className="text-sm text-ink-muted py-8 text-center">Keine Aktivitäten.</p>
        ) : (
          <div className="divide-y divide-[#E8E8E6]">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start justify-between gap-4 px-5 py-4">
                <div>
                  <p className="text-sm text-ink">{log.description || log.event_type}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-faint bg-zinc-100 px-1.5 py-0.5 rounded">
                      {log.event_type.replace(/_/g, " ")}
                    </span>
                    {log.entity_type && (
                      <span className="text-[10px] text-ink-faint">{log.entity_type}</span>
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-ink-faint shrink-0">
                  {new Date(log.created_at).toLocaleString("de-DE", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
