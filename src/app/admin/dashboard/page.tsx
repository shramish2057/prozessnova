"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/admin/PageHeader";
import StatCard from "@/components/admin/StatCard";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { BusinessLead, Email, Project, ActivityLog } from "@/lib/types";
import { LEAD_STATUS_LABELS } from "@/lib/types";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    newLeadsToday: 0,
    emailsSent: 0,
    repliesReceived: 0,
    activeProjects: 0,
  });
  const [leadsByStatus, setLeadsByStatus] = useState<Record<string, number>>({});
  const [recentActivity, setRecentActivity] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const today = new Date().toISOString().split("T")[0];

        const [leadsRes, emailsSentRes, repliesRes, projectsRes, statusRes, activityRes] =
          await Promise.all([
            sb.from("business_leads").select("id", { count: "exact" }).gte("created_at", today),
            sb.from("emails").select("id", { count: "exact" }).eq("status", "sent"),
            sb.from("emails").select("id", { count: "exact" }).eq("status", "replied"),
            sb.from("projects").select("id", { count: "exact" }).eq("status", "in_progress"),
            sb.from("business_leads").select("status"),
            sb.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(10),
          ]);

        setStats({
          newLeadsToday: leadsRes.count || 0,
          emailsSent: emailsSentRes.count || 0,
          repliesReceived: repliesRes.count || 0,
          activeProjects: projectsRes.count || 0,
        });

        const grouped: Record<string, number> = {};
        (statusRes.data || []).forEach((l: { status: string }) => {
          grouped[l.status] = (grouped[l.status] || 0) + 1;
        });
        setLeadsByStatus(grouped);
        setRecentActivity((activityRes.data as ActivityLog[]) || []);
      } catch {
        // Supabase not configured yet
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <>
      <PageHeader title="Dashboard" description="Übersicht aller Aktivitäten" />

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Neue Leads heute" value={stats.newLeadsToday} />
        <StatCard label="E-Mails gesendet" value={stats.emailsSent} />
        <StatCard label="Antworten" value={stats.repliesReceived} />
        <StatCard label="Aktive Projekte" value={stats.activeProjects} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads by status */}
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Leads nach Status
          </p>
          {loading ? (
            <p className="text-sm text-ink-muted">Laden...</p>
          ) : Object.keys(leadsByStatus).length === 0 ? (
            <p className="text-sm text-ink-muted">Noch keine Leads vorhanden.</p>
          ) : (
            <div className="space-y-2">
              {Object.entries(leadsByStatus).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between py-1.5">
                  <StatusBadge
                    status={status}
                    label={LEAD_STATUS_LABELS[status as keyof typeof LEAD_STATUS_LABELS] || status}
                  />
                  <span className="text-sm font-semibold text-ink">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent activity */}
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">
            Letzte Aktivitäten
          </p>
          {loading ? (
            <p className="text-sm text-ink-muted">Laden...</p>
          ) : recentActivity.length === 0 ? (
            <p className="text-sm text-ink-muted">Noch keine Aktivitäten.</p>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((a) => (
                <div key={a.id} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-ink">{a.description}</p>
                    <p className="text-[11px] text-ink-faint">{a.event_type}</p>
                  </div>
                  <p className="text-[11px] text-ink-faint shrink-0">
                    {new Date(a.created_at).toLocaleString("de-DE", {
                      day: "2-digit",
                      month: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
