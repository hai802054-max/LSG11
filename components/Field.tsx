import type { ReactNode } from "react";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="soft-label">{label}</span>
      {children}
      {hint ? <span className="block text-xs leading-5 text-slate-400">{hint}</span> : null}
    </label>
  );
}
