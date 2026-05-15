import type { CheckInEntry } from "./types";

export const STORAGE_KEY = "morning-dream-reflection.entries.v1";

export function getEntries(): CheckInEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as CheckInEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEntry(entry: CheckInEntry): void {
  const entries = getEntries();
  const nextEntries = [entry, ...entries.filter((item) => item.id !== entry.id)];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEntries));
}

export function getEntry(id: string): CheckInEntry | undefined {
  return getEntries().find((entry) => entry.id === id);
}
