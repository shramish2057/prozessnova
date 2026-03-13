interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
}

export default function StatCard({ label, value, sub }: StatCardProps) {
  return (
    <div className="bg-white border border-[#E8E8E6] rounded-lg p-5">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-faint mb-2">
        {label}
      </p>
      <p className="text-2xl font-bold text-ink leading-none">{value}</p>
      {sub && <p className="text-xs text-ink-muted mt-1">{sub}</p>}
    </div>
  );
}
