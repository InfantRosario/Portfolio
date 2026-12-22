export function StatusDot({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-dim">
      <span className="relative flex size-2" aria-hidden="true">
        <span className="status-ping absolute inline-flex size-full rounded-full bg-lime/70" />
        <span className="relative inline-flex size-2 rounded-full bg-lime" />
      </span>
      <span>{label}</span>
    </span>
  );
}
