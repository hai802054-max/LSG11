import type { AiReport } from "@/lib/types";

export function ReportCard({ report }: { report: AiReport }) {
  return (
    <article className="glass-card space-y-6 p-5">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-lavender">AI Morning Report</p>
        <h2 className="text-2xl font-bold leading-tight tracking-[-0.03em]">{report.title}</h2>
        <p className="text-sm leading-6 text-slate-300">{report.summary}</p>
      </div>

      <section className="space-y-3">
        <h3 className="font-semibold text-white">가능한 자기이해 가설</h3>
        <ul className="space-y-3">
          {report.hypotheses.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4 text-sm leading-6 text-slate-200">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="font-semibold text-white">오늘의 회고 질문</h3>
        <ol className="space-y-2 text-sm leading-6 text-slate-300">
          {report.reflectionQuestions.map((item, index) => (
            <li key={item} className="flex gap-3">
              <span className="text-aurora">{index + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="rounded-3xl bg-white p-4 text-slate-950">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Tiny Action</p>
        <p className="mt-2 text-sm font-semibold leading-6">{report.tinyAction}</p>
      </div>

      <p className="rounded-2xl border border-amber-200/20 bg-amber-200/10 p-3 text-xs leading-5 text-amber-100">
        {report.disclaimer}
      </p>
    </article>
  );
}
