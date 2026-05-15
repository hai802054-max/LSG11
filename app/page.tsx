import Link from "next/link";
import { BottomNav } from "@/components/BottomNav";

const features = [
  "꿈을 기억한 날은 장면·분위기·감정을 기록",
  "꿈이 없는 날은 수면 시간·각성·컨디션을 기록",
  "예언 대신 가능한 자기이해 가설과 질문 제공",
];

export default function Home() {
  return (
    <main className="pb-28">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-6 shadow-glow backdrop-blur-xl">
        <div className="absolute -right-16 -top-16 size-48 rounded-full bg-aurora/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 size-56 rounded-full bg-lavender/20 blur-3xl" />
        <div className="relative space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/40 px-3 py-2 text-xs text-slate-300">
            <span className="size-2 rounded-full bg-aurora" />
            로그인 없이 시작하는 아침 회고
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.06em] text-white">
              꿈 해몽보다,
              <br />내 상태를 이해하는 아침.
            </h1>
            <p className="text-sm leading-6 text-slate-300">
              수면, 꿈, 감정, 전날 고민을 한곳에 적고 AI가 단정하지 않는 자기이해 가설과 회고 질문을 건네는 웹앱 MVP입니다.
            </p>
          </div>
          <div className="grid gap-3">
            <Link href="/check-in" className="rounded-2xl bg-white px-5 py-4 text-center font-bold text-slate-950 transition hover:bg-aurora">
              오늘 아침 체크인하기
            </Link>
            <Link href="/records" className="rounded-2xl border border-white/10 px-5 py-4 text-center font-semibold text-slate-200 transition hover:bg-white/10">
              이전 기록 보기
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-3">
        {features.map((feature) => (
          <div key={feature} className="glass-card flex items-start gap-3 p-4">
            <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-aurora/20 text-xs text-aurora">✓</span>
            <p className="text-sm leading-6 text-slate-200">{feature}</p>
          </div>
        ))}
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-slate-950/35 p-5">
        <h2 className="font-semibold text-white">구현 계획과 폴더 구조</h2>
        <div className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
          <p>
            App Router 기반으로 화면을 분리하고, 데이터 계층은 <code className="text-aurora">lib/storage</code>에 격리해 이후 Supabase 저장소로 교체하기 쉽게 구성했습니다.
          </p>
          <pre className="overflow-x-auto rounded-2xl bg-black/30 p-4 text-xs text-slate-300">{`app/
  page.tsx
  check-in/page.tsx
  report/[id]/page.tsx
  records/page.tsx
components/
  AppHeader.tsx
  BottomNav.tsx
  Field.tsx
  ReportCard.tsx
lib/
  report.ts
  storage.ts
  types.ts`}</pre>
        </div>
      </section>
      <BottomNav />
    </main>
  );
}
