export function EmptySlot({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-dashed border-base-300 px-4 py-5 text-sm text-muted ${className}`}
    >
      [{label}]
    </div>
  );
}

export function EmptyBlank({ label }: { label: string }) {
  return (
    <span className="mx-0.5 inline-block rounded-md border border-dashed border-base-300 px-1.5 py-0.5 align-baseline text-muted">
      [{label}]
    </span>
  );
}
