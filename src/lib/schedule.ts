import { MEMBERS, WEEKLY_ROTATION } from "@/data/mock";
import { getWeekdayLabel, toDateKey } from "@/lib/date";
import type { Member, ScheduleEntry } from "@/types";

const JS_DAY_TO_ROTATION_INDEX: Record<number, number> = {
  1: 0,
  2: 1,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  0: 6,
};

export function getHeroForDate(date: Date): Member {
  const index = JS_DAY_TO_ROTATION_INDEX[date.getDay()];
  return WEEKLY_ROTATION[index];
}

export function buildWeekSchedule(
  referenceDate: Date,
  highlightMemberId?: number | null,
): ScheduleEntry[] {
  const todayKey = toDateKey(referenceDate);
  const monday = new Date(referenceDate);
  const day = monday.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  monday.setDate(monday.getDate() + diff);

  return WEEKLY_ROTATION.map((member, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    const weekday = getWeekdayLabel(date);

    const isToday = highlightMemberId
      ? member.id === highlightMemberId
      : toDateKey(date) === todayKey;

    return {
      day: weekday,
      member,
      isToday,
    };
  });
}

export function getNextTurnWeekday(memberId: number, fromDate: Date): string {
  for (let offset = 1; offset <= 7; offset += 1) {
    const date = new Date(fromDate);
    date.setDate(fromDate.getDate() + offset);
    if (getHeroForDate(date).id === memberId) {
      return getWeekdayLabel(date);
    }
  }
  return "-";
}

export function getMe(): Member {
  return MEMBERS.find((m) => m.isMe) ?? MEMBERS[MEMBERS.length - 1];
}
