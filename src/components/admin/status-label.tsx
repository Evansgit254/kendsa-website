/** A small label that says whether something is on the website. */
export function StatusLabel({ children }: { children: string }) {
  return (
    <span className="rounded border border-border px-2 py-0.5 text-xs font-semibold tracking-wide text-text-muted uppercase">
      {children}
    </span>
  );
}
