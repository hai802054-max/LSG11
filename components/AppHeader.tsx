import Link from "next/link";

export function AppHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <header className="mb-6 space-y-4">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-300">
        <span className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.06]">☾</span>
        <span>아침 꿈 회고</span>
      </Link>
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-aurora/80">{eyebrow}</p>
        <h1 className="text-3xl font-bold leading-tight tracking-[-0.04em] text-white">{title}</h1>
        {description ? <p className="text-sm leading-6 text-slate-300">{description}</p> : null}
      </div>
    </header>
  );
}
