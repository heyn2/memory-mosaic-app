import { toDateKey } from "@/lib/date";
import type { PersistedState, UserSubmission } from "@/types";

const STORAGE_KEY = "memory-mosaic-state";

const EMPTY_STATE: PersistedState = {
  version: 1,
  submissionsByDate: {},
  streakDates: [],
};

function loadRaw(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_STATE };

    const parsed = JSON.parse(raw) as PersistedState;
    if (parsed.version !== 1) return { ...EMPTY_STATE };

    return {
      version: 1,
      submissionsByDate: parsed.submissionsByDate ?? {},
      streakDates: parsed.streakDates ?? [],
    };
  } catch {
    return { ...EMPTY_STATE };
  }
}

function saveRaw(state: PersistedState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function loadPersistedState(): PersistedState {
  return loadRaw();
}

export function getSubmissionForDate(dateKey: string): UserSubmission | null {
  return loadRaw().submissionsByDate[dateKey] ?? null;
}

export function saveSubmission(
  date: Date,
  submission: Omit<UserSubmission, "submittedAt">,
): UserSubmission {
  const state = loadRaw();
  const dateKey = toDateKey(date);
  const record: UserSubmission = {
    ...submission,
    submittedAt: new Date().toISOString(),
  };

  state.submissionsByDate[dateKey] = record;

  if (!state.streakDates.includes(dateKey)) {
    state.streakDates.push(dateKey);
    state.streakDates.sort();
  }

  saveRaw(state);
  return record;
}

export function clearPersistedState(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function calculateStreak(referenceDate: Date): number {
  const streakDates = new Set(loadRaw().streakDates);
  if (streakDates.size === 0) return 0;

  let streak = 0;
  const cursor = new Date(referenceDate);

  const todayKey = toDateKey(cursor);
  if (!streakDates.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (streakDates.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
