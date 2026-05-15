"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { Field } from "@/components/Field";
import { saveEntry } from "@/lib/storage";
import type { CheckInEntry, DreamRecall, MoodTone } from "@/lib/types";

const emotionOptions = ["불안", "기대", "편안", "무기력", "외로움", "감사", "분주함", "혼란"];
const moodOptions: { value: MoodTone; label: string }[] = [
  { value: "calm", label: "고요함" },
  { value: "warm", label: "따뜻함" },
  { value: "strange", label: "낯섦" },
  { value: "anxious", label: "불안" },
  { value: "heavy", label: "무거움" },
  { value: "unclear", label: "흐림" },
];

export default function CheckInPage() {
  const router = useRouter();
  const [recall, setRecall] = useState<DreamRecall>("remembered");
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>(["불안"]);
  const today = useMemo(() => new Intl.DateTimeFormat("ko-KR", { dateStyle: "full" }).format(new Date()), []);

  function toggleEmotion(emotion: string) {
    setSelectedEmotions((current) =>
      current.includes(emotion) ? current.filter((item) => item !== emotion) : [...current, emotion],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const id = crypto.randomUUID();
    const base = {
      id,
      createdAt: new Date().toISOString(),
      dateLabel: today,
      recall,
      currentEmotion: String(form.get("currentEmotion") ?? ""),
      yesterdayConcern: String(form.get("yesterdayConcern") ?? ""),
      morningCondition: Number(form.get("morningCondition") ?? 3),
    };

    const entry: CheckInEntry = recall === "remembered"
      ? {
          ...base,
          recall: "remembered",
          dreamText: String(form.get("dreamText") ?? ""),
          moodTone: String(form.get("moodTone") ?? "unclear") as MoodTone,
          people: String(form.get("people") ?? ""),
          place: String(form.get("place") ?? ""),
          emotions: selectedEmotions,
        }
      : {
          ...base,
          recall: "forgotten",
          sleepHours: Number(form.get("sleepHours") ?? 7),
          wakeUps: Number(form.get("wakeUps") ?? 0),
          sleepQuality: Number(form.get("sleepQuality") ?? 3),
        };

    saveEntry(entry);
    router.push(`/report/${id}`);
  }

  return (
    <main className="pb-8">
      <AppHeader
        eyebrow="Morning Check-in"
        title="오늘 아침, 무엇이 남아 있나요?"
        description="꿈을 기억해도, 기억하지 못해도 괜찮아요. 단정하지 않는 리포트를 위해 지금의 상태를 천천히 적어보세요."
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <section className="glass-card space-y-4 p-5">
          <p className="soft-label">오늘 꿈을 기억하나요?</p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setRecall("remembered")} className={`rounded-2xl px-4 py-4 text-sm font-semibold transition ${recall === "remembered" ? "bg-white text-slate-950" : "border border-white/10 bg-white/[0.04] text-slate-200"}`}>
              기억나요
            </button>
            <button type="button" onClick={() => setRecall("forgotten")} className={`rounded-2xl px-4 py-4 text-sm font-semibold transition ${recall === "forgotten" ? "bg-white text-slate-950" : "border border-white/10 bg-white/[0.04] text-slate-200"}`}>
              기억 안 나요
            </button>
          </div>
        </section>

        {recall === "remembered" ? (
          <section className="glass-card space-y-5 p-5">
            <Field label="꿈 내용" hint="이야기가 아니어도 괜찮아요. 장면, 단어, 색감만 적어도 충분합니다.">
              <textarea name="dreamText" rows={6} className="soft-input resize-none" placeholder="예: 낯선 역에서 누군가를 기다렸고, 계속 시간이 늦어지는 느낌이었다." />
            </Field>
            <Field label="꿈의 전체 분위기">
              <select name="moodTone" className="soft-input" defaultValue="anxious">
                {moodOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </Field>
            <Field label="등장인물" hint="쉼표로 구분해 적어보세요.">
              <input name="people" className="soft-input" placeholder="친구, 가족, 모르는 사람" />
            </Field>
            <Field label="장소">
              <input name="place" className="soft-input" placeholder="학교, 집, 바다, 지하철역" />
            </Field>
            <div className="space-y-3">
              <p className="soft-label">꿈에서 남은 감정</p>
              <div className="flex flex-wrap gap-2">
                {emotionOptions.map((emotion) => (
                  <button key={emotion} type="button" onClick={() => toggleEmotion(emotion)} className={`pill ${selectedEmotions.includes(emotion) ? "border-aurora/60 bg-aurora/20 text-white" : ""}`}>
                    {emotion}
                  </button>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section className="glass-card space-y-5 p-5">
            <Field label="수면 시간">
              <input name="sleepHours" type="number" min="0" max="16" step="0.5" defaultValue="7" className="soft-input" />
            </Field>
            <Field label="중간에 깬 횟수">
              <input name="wakeUps" type="number" min="0" max="20" defaultValue="0" className="soft-input" />
            </Field>
            <Field label="수면의 질 (1-5)">
              <input name="sleepQuality" type="range" min="1" max="5" defaultValue="3" className="w-full accent-cyan-300" />
            </Field>
          </section>
        )}

        <section className="glass-card space-y-5 p-5">
          <Field label="기상 후 컨디션 (1-5)">
            <input name="morningCondition" type="range" min="1" max="5" defaultValue="3" className="w-full accent-cyan-300" />
          </Field>
          <Field label="지금 감정">
            <input name="currentEmotion" className="soft-input" placeholder="예: 조급함, 멍함, 약간의 기대" />
          </Field>
          <Field label="어제 또는 요즘의 현실 고민">
            <textarea name="yesterdayConcern" rows={4} className="soft-input resize-none" placeholder="예: 일정을 놓칠까 봐 걱정된다, 관계에서 거리감이 느껴진다." />
          </Field>
        </section>

        <button type="submit" className="w-full rounded-2xl bg-white px-5 py-4 font-bold text-slate-950 transition hover:bg-aurora">
          AI 아침 리포트 만들기
        </button>
      </form>
    </main>
  );
}
