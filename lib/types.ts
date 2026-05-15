export type DreamRecall = "remembered" | "forgotten";

export type MoodTone = "calm" | "warm" | "strange" | "anxious" | "heavy" | "unclear";

export type CheckInBase = {
  id: string;
  createdAt: string;
  dateLabel: string;
  recall: DreamRecall;
  currentEmotion: string;
  yesterdayConcern: string;
  morningCondition: number;
};

export type DreamEntry = CheckInBase & {
  recall: "remembered";
  dreamText: string;
  moodTone: MoodTone;
  people: string;
  place: string;
  emotions: string[];
};

export type SleepEntry = CheckInBase & {
  recall: "forgotten";
  sleepHours: number;
  wakeUps: number;
  sleepQuality: number;
};

export type CheckInEntry = DreamEntry | SleepEntry;

export type AiReport = {
  title: string;
  summary: string;
  hypotheses: string[];
  reflectionQuestions: string[];
  tinyAction: string;
  disclaimer: string;
};
