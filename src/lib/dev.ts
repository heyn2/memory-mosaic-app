import { MEMBERS } from "@/data/mock";
import type { DevOverrides, DevPresetId } from "@/types/dev";
import type { RecordType, UserSubmission } from "@/types";

export const DEFAULT_DEV_OVERRIDES: DevOverrides = {
  personaId: null,
  heroMemberId: null,
  revealMode: "auto",
  freezeTime: null,
  submissionMode: "auto",
  friendDoneCount: null,
  streakOverride: null,
};

export const DEV_MOCK_TEXT = "개발용 텍스트 기록이에요 ✨";
export const DEV_MOCK_PHOTO =
  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop&auto=format";

export function isDevOverridesActive(overrides: DevOverrides): boolean {
  return (
    overrides.personaId !== null ||
    overrides.heroMemberId !== null ||
    overrides.revealMode !== "auto" ||
    overrides.freezeTime !== null ||
    overrides.submissionMode !== "auto" ||
    overrides.friendDoneCount !== null ||
    overrides.streakOverride !== null
  );
}

export function buildDevSubmission(
  mode: Exclude<DevOverrides["submissionMode"], "auto" | "none">,
  now: Date,
): UserSubmission {
  return {
    type: mode,
    content: mode === "text" ? DEV_MOCK_TEXT : DEV_MOCK_PHOTO,
    submittedAt: now.toISOString(),
  };
}

export function makeFrozenTime(hour: number, minute = 0): string {
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

export const DEV_PRESETS: Record<
  DevPresetId,
  { label: string; overrides: Partial<DevOverrides> }
> = {
  fresh: {
    label: "초기 상태",
    overrides: { ...DEFAULT_DEV_OVERRIDES },
  },
  "before-submit": {
    label: "제출 전",
    overrides: {
      heroMemberId: 1,
      submissionMode: "none",
      revealMode: "locked",
      freezeTime: makeFrozenTime(20, 0),
    },
  },
  "text-submitted": {
    label: "텍스트 제출",
    overrides: {
      heroMemberId: 1,
      submissionMode: "text",
      revealMode: "locked",
      freezeTime: makeFrozenTime(20, 30),
    },
  },
  "photo-submitted": {
    label: "사진 제출",
    overrides: {
      heroMemberId: 1,
      submissionMode: "photo",
      revealMode: "locked",
      freezeTime: makeFrozenTime(21, 0),
    },
  },
  "before-reveal": {
    label: "공개 직전",
    overrides: {
      heroMemberId: 1,
      submissionMode: "text",
      friendDoneCount: 3,
      revealMode: "locked",
      freezeTime: makeFrozenTime(22, 45),
    },
  },
  "after-reveal": {
    label: "공개 후",
    overrides: {
      heroMemberId: 1,
      submissionMode: "text",
      friendDoneCount: 3,
      revealMode: "unlocked",
      freezeTime: makeFrozenTime(23, 5),
    },
  },
  "high-streak": {
    label: "스트릭 42일",
    overrides: {
      heroMemberId: 1,
      submissionMode: "text",
      streakOverride: 42,
      friendDoneCount: 4,
      revealMode: "unlocked",
      freezeTime: makeFrozenTime(23, 10),
    },
  },
};

export function applyDevPreset(preset: DevPresetId): DevOverrides {
  const config = DEV_PRESETS[preset];
  return {
    ...DEFAULT_DEV_OVERRIDES,
    ...config.overrides,
  };
}

export function getPersonaOptions() {
  return [
    { id: null as number | null, label: "유진 (기본)" },
    ...MEMBERS.filter((member) => !member.isMe).map((member) => ({
      id: member.id as number | null,
      label: `${member.name} ${member.emoji}`,
    })),
  ];
}

export function getHeroOptions() {
  return [
    { id: null, label: "자동 (요일)" },
    ...MEMBERS.map((member) => ({
      id: member.id,
      label: `${member.name} ${member.emoji}`,
    })),
  ];
}

export type { RecordType };
