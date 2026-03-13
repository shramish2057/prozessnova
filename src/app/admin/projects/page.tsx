"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { Project } from "@/lib/types";
import { PROJECT_STATUS_LABELS, DEFAULT_DELIVERABLES } from "@/lib/types";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    project_name: "",
    client_business: "",
    service_type: "",
    owner: "",
    start_date: "",
    due_date: "",
    priority: "medium",
    notes: "",
  });

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const sb = getSupabase();
      const { data } = await sb.from("projects").select("*").order("created_at", { ascending: false });
      setProjects((data as Project[]) || []);
    } catch { /* not configured */ } finally { setLoading(false); }
  }

  async function createProject() {
    if (!form.project_name || !form.client_business) return;
    try {
      const sb = getSupabase();
      const { data } = await sb.from("projects").insert([form]).select().single();
      if (data) {
        // Create default deliverables
        const tasks = DEFAULT_DELIVERABLES.map((title, i) => ({
          project_id: data.id,
          title,
          sort_order: i,
        }));
        await sb.from("project_tasks").insert(tasks);
      }
      setShowForm(false);
      setForm({ project_name: "", client_business: "", service_type: "", owner: "", start_date: "", due_date: "", priority: "medium", notes: "" });
      loadProjects();
    } catch { /* ignore */ }
  }

  return (
    <>
      <PageHeader
        title="Projects"
        description="Kundenprojekte verwalten"
        actions={
          <button onClick={() => setShowForm(!showForm)} className="text-xs font-medium px-3 py-1.5 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">
            + Neues Projekt
          </button>
        }
      />

      {showForm && (
        <div className="bg-white border border-[#E8E8E6] rounded-lg p-5 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <input placeholder="Projektname *" value={form.project_name} onChange={(e) => setForm({ ...form, project_name: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input placeholder="Kunde *" value={form.client_business} onChange={(e) => setForm({ ...form, client_business: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input placeholder="Leistungsart" value={form.service_type} onChange={(e) => setForm({ ...form, service_type: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input placeholder="Owner" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
            <input type="date" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })} className="px-3 py-2 text-sm border border-[#E8E8E6] rounded" />
          </div>
          <div className="flex gap-2">
            <button onClick={createProject} className="text-xs font-medium px-4 py-2 bg-[#111] text-white rounded hover:bg-[#111]/90 transition-colors">Erstellen</button>
            <button onClick={() => setShowForm(false)} className="text-xs font-medium px-4 py-2 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors">Abbrechen</button>
          </div>
        </div>
      )}

      <div className="bg-white border border-[#E8E8E6] rounded-lg overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#E8E8E6]">
              {["Projekt", "Kunde", "Typ", "Owner", "Priorität", "Status", "Fällig"].map((h) => (
                <th key={h} className="px-4 py-3 text-[11px] font-semibold uppercase tracking-widest text-ink-faint">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-8 text-sm text-ink-muted text-center">Laden...</td></tr>
            ) : projects.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-8 text-sm text-ink-muted text-center">Keine Projekte.</td></tr>
            ) : (
              projects.map((p) => (
                <tr key={p.id} className="border-b border-[#E8E8E6] last:border-0 hover:bg-zinc-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/admin/projects/${p.id}`} className="text-sm font-medium text-ink hover:underline">{p.project_name}</Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-muted">{p.client_business}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted">{p.service_type || "—"}</td>
                  <td className="px-4 py-3 text-sm text-ink-muted">{p.owner || "—"}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.priority} /></td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} label={PROJECT_STATUS_LABELS[p.status]} /></td>
                  <td className="px-4 py-3 text-[11px] text-ink-faint">{p.due_date ? new Date(p.due_date).toLocaleDateString("de-DE") : "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
