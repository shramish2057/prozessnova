interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-base font-semibold text-ink mb-1">{title}</p>
      {description && (
        <p className="text-sm text-ink-muted mb-4">{description}</p>
      )}
      {action}
    </div>
  );
}
