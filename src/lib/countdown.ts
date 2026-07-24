import type { CountdownParts } from "@/types";

export const REVEAL_HOUR = 23;
export const REVEAL_MINUTE = 0;

export function getRevealTime(date: Date): Date {
  const reveal = new Date(date);
  reveal.setHours(REVEAL_HOUR, REVEAL_MINUTE, 0, 0);
  return reveal;
}

export function isRevealed(now: Date): boolean {
  return now.getTime() >= getRevealTime(now).getTime();
}

export function getCountdownParts(now: Date, target: Date): CountdownParts {
  const totalMs = Math.max(0, target.getTime() - now.getTime());
  const hours = Math.floor(totalMs / 3_600_000);
  const minutes = Math.floor((totalMs % 3_600_000) / 60_000);
  const seconds = Math.floor((totalMs % 60_000) / 1_000);

  return { hours, minutes, seconds, totalMs };
}

export function formatCountdownShort(parts: CountdownParts): string {
  if (parts.totalMs <= 0) return "곧 공개";
  if (parts.hours > 0) {
    return `${parts.hours}시간 ${parts.minutes}분`;
  }
  return `${parts.minutes}분 ${parts.seconds}초`;
}

export function padCountdownUnit(value: number): string {
  return String(value).padStart(2, "0");
}
