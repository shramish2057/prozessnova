const statusColors: Record<string, string> = {
  // Lead statuses
  listed: "bg-zinc-100 text-zinc-600",
  emailed: "bg-blue-50 text-blue-700",
  no_response: "bg-amber-50 text-amber-700",
  not_interested: "bg-red-50 text-red-600",
  in_discussion: "bg-violet-50 text-violet-700",
  proposal_sent: "bg-orange-50 text-orange-700",
  in_work: "bg-cyan-50 text-cyan-700",
  processed_paid: "bg-emerald-50 text-emerald-700",
  processed_not_paid: "bg-rose-50 text-rose-700",
  // Email statuses
  draft: "bg-zinc-100 text-zinc-600",
  sent: "bg-blue-50 text-blue-700",
  delivered: "bg-teal-50 text-teal-700",
  opened: "bg-violet-50 text-violet-700",
  replied: "bg-emerald-50 text-emerald-700",
  bounced: "bg-red-50 text-red-600",
  follow_up_needed: "bg-amber-50 text-amber-700",
  // Project statuses
  planning: "bg-zinc-100 text-zinc-600",
  in_progress: "bg-blue-50 text-blue-700",
  review: "bg-violet-50 text-violet-700",
  completed: "bg-emerald-50 text-emerald-700",
  on_hold: "bg-amber-50 text-amber-700",
  cancelled: "bg-red-50 text-red-600",
  // Priority
  low: "bg-zinc-100 text-zinc-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-red-50 text-red-600",
};

export default function StatusBadge({
  status,
  label,
}: {
  status: string;
  label?: string;
}) {
  const color = statusColors[status] || "bg-zinc-100 text-zinc-600";
  return (
    <span
      className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded ${color}`}
    >
      {label || status.replace(/_/g, " ")}
    </span>
  );
}
