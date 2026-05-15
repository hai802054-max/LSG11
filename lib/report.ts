import type { AiReport, CheckInEntry, MoodTone } from "./types";

const toneLabel: Record<MoodTone, string> = {
  calm: "고요함",
  warm: "따뜻함",
  strange: "낯섦",
  anxious: "불안",
  heavy: "무거움",
  unclear: "흐림",
};

function splitKeywords(value: string): string[] {
  return value
    .split(/[,，\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3);
}

export function createAiReport(entry: CheckInEntry): AiReport {
  const concern = entry.yesterdayConcern.trim() || "뚜렷하게 적힌 고민은 없었어요";
  const currentEmotion = entry.currentEmotion.trim() || "아직 이름 붙이기 어려운 감정";

  if (entry.recall === "remembered") {
    const emotionWords = entry.emotions.length > 0 ? entry.emotions.join(", ") : currentEmotion;
    const people = splitKeywords(entry.people);
    const place = entry.place.trim() || "특정하기 어려운 장소";

    return {
      title: "꿈 장면과 감정 사이를 천천히 이어봤어요",
      summary: `${toneLabel[entry.moodTone]}의 분위기와 ${emotionWords} 감정이 함께 기록됐어요. 이 꿈은 미래를 알려준다기보다, 어제의 고민과 오늘 아침 몸 상태를 비춰 보는 소재가 될 수 있어요.`,
      hypotheses: [
        `전날의 고민인 “${concern}”이 꿈속 장면의 긴장감이나 배경 선택에 느슨하게 영향을 줬을 가능성이 있어요.`,
        `${place}라는 장소는 실제 장소의 의미보다, 지금 스스로에게 안전함·거리감·압박감 중 무엇이 필요한지 점검하게 하는 단서일 수 있어요.`,
        people.length > 0
          ? `${people.join(", ")}의 등장은 그 사람 자체에 대한 예언이 아니라, 관계 안에서 느끼는 역할이나 기대를 떠올리게 하는 장면일 수 있어요.`
          : "등장인물이 흐릿했다면, 특정 관계보다 내 감정의 방향을 먼저 살피라는 신호처럼 다뤄볼 수 있어요.",
      ],
      reflectionQuestions: [
        "꿈에서 가장 오래 남은 감정은 오늘 현실의 어떤 상황과 닮아 있나요?",
        "그 장면을 다시 본다면, 내가 나에게 해주고 싶은 말은 무엇인가요?",
        "오늘 하루에서 이 감정을 10% 가볍게 만들 수 있는 선택은 무엇인가요?",
      ],
      tinyAction: "잠들기 전 3분 동안 오늘 마음에 남은 장면 하나와 몸의 감각 하나를 함께 적어보세요.",
      disclaimer: "이 리포트는 진단이나 예언이 아니라, 수면·감정·기억을 바탕으로 한 자기이해 가설입니다.",
    };
  }

  const interrupted = entry.wakeUps > 0 ? `중간 각성이 ${entry.wakeUps}회 있었고` : "중간 각성은 거의 없었고";
  const sleepHint = entry.sleepHours < 6 ? "수면 시간이 짧아 감정 회복 여유가 부족했을" : "수면 시간이 어느 정도 확보되어 회고에 쓸 에너지가 남아 있을";

  return {
    title: "꿈을 기억하지 못한 아침도 충분한 기록이에요",
    summary: `${entry.sleepHours}시간 수면, ${interrupted} 기상 후 컨디션은 ${entry.morningCondition}/5로 기록됐어요. 꿈 내용이 없어도 몸 상태와 현재 감정은 중요한 아침 데이터예요.`,
    hypotheses: [
      `${sleepHint} 가능성이 있어요. 오늘 감정 “${currentEmotion}”은 꿈보다 몸의 피로도와 더 가까울 수 있어요.`,
      `어제의 고민 “${concern}”이 잠들기 전 긴장으로 남았다면, 꿈 기억보다 기상 후 컨디션에 먼저 드러났을 수 있어요.`,
      `꿈을 기억하지 못한 날은 무의식의 실패가 아니라, 뇌가 기억보다 회복을 우선했을 가능성으로도 볼 수 있어요.`,
    ],
    reflectionQuestions: [
      "오늘 컨디션을 1점만 올리기 위해 가장 먼저 줄일 수 있는 부담은 무엇인가요?",
      "지금 감정은 생각에서 시작됐나요, 몸의 피로에서 시작됐나요?",
      "오늘 밤 수면을 방해할 만한 걱정 하나를 미리 적어둔다면 무엇인가요?",
    ],
    tinyAction: "오전 중 물 한 잔을 마시고, 오늘 꼭 해야 할 일 1개와 미뤄도 되는 일 1개를 나눠 적어보세요.",
    disclaimer: "이 리포트는 의학적 진단이 아니라, 수면·감정·생활 맥락을 연결한 회고 보조입니다.",
  };
}
