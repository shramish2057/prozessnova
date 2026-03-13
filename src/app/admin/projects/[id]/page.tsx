"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { getSupabase } from "@/lib/supabase";
import type { Project, ProjectTask, ProjectStatus } from "@/lib/types";
import { PROJECT_STATUS_LABELS } from "@/lib/types";

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<ProjectTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const sb = getSupabase();
        const [projRes, tasksRes] = await Promise.all([
          sb.from("projects").select("*").eq("id", id).single(),
          sb.from("project_tasks").select("*").eq("project_id", id).order("sort_order"),
        ]);
        setProject(projRes.data as Project);
        setTasks((tasksRes.data as ProjectTask[]) || []);
      } catch { /* not configured */ } finally { setLoading(false); }
    }
    load();
  }, [id]);

  async function toggleTask(taskId: string, completed: boolean) {
    const sb = getSupabase();
    await sb.from("project_tasks").update({ completed }).eq("id", taskId);
    setTasks((prev) => prev.map((t) => t.id === taskId ? { ...t, completed } : t));
  }

  async function updateStatus(status: ProjectStatus) {
    const sb = getSupabase();
    await sb.from("projects").update({ status }).eq("id", id);
    setProject((prev) => prev ? { ...prev, status } : prev);
  }

  if (loading) return <p className="text-sm text-ink-muted py-8">Laden...</p>;
  if (!project) return <p className="text-sm text-ink-muted py-8">Projekt nicht gefunden.</p>;

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <>
      <PageHeader
        title={project.project_name}
        description={project.client_business}
        actions={
          <button onClick={() => router.back()} className="text-xs font-medium px-3 py-1.5 border border-[#E8E8E6] rounded hover:bg-zinc-50 transition-colors">
            Zurück
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Progress */}
          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint">Fortschritt</p>
              <span className="text-sm font-bold text-ink">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
              <div className="h-full bg-[#111] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-[11px] text-ink-faint mt-2">{completedCount} von {tasks.length} Aufgaben erledigt</p>
          </div>

          {/* Deliverables checklist */}
          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-4">Deliverables</p>
            <div className="space-y-1">
              {tasks.map((task) => (
                <label key={task.id} className="flex items-center gap-3 py-2 px-2 rounded hover:bg-zinc-50 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={(e) => toggleTask(task.id, e.target.checked)}
                    className="w-4 h-4 rounded border-zinc-300"
                  />
                  <span className={`text-sm ${task.completed ? "text-ink-faint line-through" : "text-ink"}`}>
                    {task.title}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-3">Status</p>
            <select
              value={project.status}
              onChange={(e) => updateStatus(e.target.value as ProjectStatus)}
              className="w-full px-3 py-2 text-sm border border-[#E8E8E6] rounded bg-white"
            >
              {Object.entries(PROJECT_STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          <div className="bg-white border border-[#E8E8E6] rounded-lg p-5 space-y-3 text-sm">
            <div>
              <p className="text-[11px] text-ink-faint">Leistungsart</p>
              <p className="text-ink">{project.service_type || "—"}</p>
            </div>
            <div>
              <p className="text-[11px] text-ink-faint">Owner</p>
              <p className="text-ink">{project.owner || "—"}</p>
            </div>
            <div>
              <p className="text-[11px] text-ink-faint">Start</p>
              <p className="text-ink">{project.start_date ? new Date(project.start_date).toLocaleDateString("de-DE") : "—"}</p>
            </div>
            <div>
              <p className="text-[11px] text-ink-faint">Fällig</p>
              <p className="text-ink">{project.due_date ? new Date(project.due_date).toLocaleDateString("de-DE") : "—"}</p>
            </div>
            <div>
              <p className="text-[11px] text-ink-faint">Priorität</p>
              <StatusBadge status={project.priority} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
