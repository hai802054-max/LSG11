"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { getEntries } from "@/lib/storage";
import type { CheckInEntry } from "@/lib/types";

function entryPreview(entry: CheckInEntry) {
  if (entry.recall === "remembered") {
    return entry.dreamText || `${entry.place || "장소 미상"}에서 느낀 ${entry.emotions.join(", ") || "감정"}`;
  }

  return `${entry.sleepHours}시간 수면 · 중간 각성 ${entry.wakeUps}회 · 컨디션 ${entry.morningCondition}/5`;
}

export default function RecordsPage() {
  const [entries, setEntries] = useState<CheckInEntry[]>([]);

  useEffect(() => {
    setEntries(getEntries());
  }, []);

  return (
    <main className="pb-8">
      <AppHeader
        eyebrow="Journal"
        title="아침 기록 목록"
        description="로그인 없이 이 브라우저에 저장된 기록입니다. 이후 Supabase를 붙이면 계정 기반 동기화로 확장할 수 있습니다."
      />

      {entries.length === 0 ? (
        <section className="glass-card space-y-4 p-6 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-aurora/15 text-2xl">☁</div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold">아직 기록이 없어요</h2>
            <p className="text-sm leading-6 text-slate-300">첫 체크인을 남기면 AI 아침 리포트와 함께 이곳에 저장됩니다.</p>
          </div>
          <Link href="/check-in" className="block rounded-2xl bg-white px-5 py-4 font-bold text-slate-950">
            첫 기록 작성하기
          </Link>
        </section>
      ) : (
        <section className="space-y-3">
          {entries.map((entry) => (
            <Link key={entry.id} href={`/report/${entry.id}`} className="glass-card block p-5 transition hover:bg-white/10">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">{entry.dateLabel}</p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
                  {entry.recall === "remembered" ? "꿈 기록" : "수면 기록"}
                </span>
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-300">{entryPreview(entry)}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <span>현재 감정: {entry.currentEmotion || "미입력"}</span>
                <span>·</span>
                <span>컨디션 {entry.morningCondition}/5</span>
              </div>
            </Link>
          ))}
        </section>
      )}
    </main>
  );
}
