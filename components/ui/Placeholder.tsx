/** Visible, honest placeholder for content that has not been supplied yet. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <p className="border border-dashed border-line p-3 font-mono text-xs text-dim">placeholder: {children}</p>;
}
