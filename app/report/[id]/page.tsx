"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { ReportCard } from "@/components/ReportCard";
import { createAiReport } from "@/lib/report";
import { getEntry } from "@/lib/storage";
import type { CheckInEntry } from "@/lib/types";

export default function ReportPage() {
  const params = useParams<{ id: string }>();
  const [entry, setEntry] = useState<CheckInEntry | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setEntry(getEntry(params.id) ?? null);
    setLoaded(true);
  }, [params.id]);

  if (!loaded) {
    return <p className="pt-10 text-center text-sm text-slate-300">리포트를 불러오는 중...</p>;
  }

  if (!entry) {
    return (
      <main>
        <AppHeader eyebrow="Report" title="기록을 찾을 수 없어요" description="이 브라우저의 localStorage에 저장된 기록만 확인할 수 있습니다." />
        <Link href="/check-in" className="block rounded-2xl bg-white px-5 py-4 text-center font-bold text-slate-950">
          새 체크인 작성하기
        </Link>
      </main>
    );
  }

  const report = createAiReport(entry);

  return (
    <main className="space-y-5 pb-8">
      <AppHeader
        eyebrow={entry.dateLabel}
        title="오늘의 AI 아침 리포트"
        description="아래 내용은 진단·예언이 아니라, 지금 기록한 수면과 감정 정보를 바탕으로 만든 회고용 가설입니다."
      />
      <ReportCard report={report} />
      <div className="grid grid-cols-2 gap-2">
        <Link href="/records" className="rounded-2xl border border-white/10 px-5 py-4 text-center font-semibold text-slate-200">
          기록 목록
        </Link>
        <Link href="/check-in" className="rounded-2xl bg-white px-5 py-4 text-center font-bold text-slate-950">
          새 체크인
        </Link>
      </div>
    </main>
  );
}
