export type DevRevealMode = "auto" | "locked" | "unlocked";

export type DevSubmissionMode = "auto" | "none" | "text" | "photo";

export interface DevOverrides {
  personaId: number | null;
  heroMemberId: number | null;
  revealMode: DevRevealMode;
  freezeTime: string | null;
  submissionMode: DevSubmissionMode;
  friendDoneCount: number | null;
  streakOverride: number | null;
}

export type DevPresetId =
  | "fresh"
  | "before-submit"
  | "text-submitted"
  | "photo-submitted"
  | "before-reveal"
  | "after-reveal"
  | "high-streak";

export interface DevControls {
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  overrides: DevOverrides;
  setOverride: <K extends keyof DevOverrides>(
    key: K,
    value: DevOverrides[K],
  ) => void;
  resetOverrides: () => void;
  applyPreset: (preset: DevPresetId) => void;
  clearStorage: () => void;
  isActive: boolean;
}
