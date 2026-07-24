import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEMO_FRIEND_MEMBERS,
  DEMO_FRIEND_STATUSES,
  MEMBERS,
} from "@/data/mock";
import {
  formatCountdownShort,
  getCountdownParts,
  getRevealTime,
  isRevealed,
} from "@/lib/countdown";
import {
  formatKoreanDate,
  formatShortDate,
  formatSubmittedTime,
  toDateKey,
} from "@/lib/date";
import {
  applyDevPreset,
  buildDevSubmission,
  DEFAULT_DEV_OVERRIDES,
  isDevOverridesActive,
} from "@/lib/dev";
import {
  buildMosaicTiles,
  countExpectedRecords,
  getShareMessage,
} from "@/lib/mosaic";
import {
  buildWeekSchedule,
  getHeroForDate,
  getMe,
  getNextTurnWeekday,
} from "@/lib/schedule";
import { shareMosaic } from "@/lib/share";
import {
  calculateStreak,
  clearPersistedState,
  getSubmissionForDate,
  loadPersistedState,
  saveSubmission,
} from "@/lib/storage";
import type {
  CountdownParts,
  FriendStatus,
  Member,
  MosaicTile,
  RecordType,
  ScheduleEntry,
  UserSubmission,
} from "@/types";
import type { DevControls, DevOverrides, DevPresetId } from "@/types/dev";

const IS_DEV = import.meta.env.DEV;

interface AppContextValue {
  now: Date;
  todayKey: string;
  todayHero: Member;
  me: Member;
  formattedDate: string;
  shortDate: string;
  countdown: CountdownParts;
  countdownLabel: string;
  isRevealed: boolean;
  hasSubmittedToday: boolean;
  todaySubmission: UserSubmission | null;
  friendStatuses: FriendStatus[];
  doneFriendCount: number;
  weekSchedule: ScheduleEntry[];
  streak: number;
  mosaicTiles: MosaicTile[];
  expectedRecordCount: number;
  submitRecord: (type: RecordType, content: string) => void;
  shareHeroMosaic: () => Promise<"shared" | "copied" | "cancelled">;
  getMemberById: (id: number) => Member | undefined;
  getNextTurn: (memberId: number) => string;
  dev: DevControls | null;
}

const AppContext = createContext<AppContextValue | null>(null);

function buildFriendStatuses(
  me: Member,
  friendDoneCount: number | null,
): FriendStatus[] {
  const others = MEMBERS.filter((member) => member.id !== me.id);
  const demoMap = new Map(
    DEMO_FRIEND_MEMBERS.map((member, index) => [
      member.id,
      DEMO_FRIEND_STATUSES[index],
    ]),
  );

  return others.map((member, index) => {
    if (friendDoneCount !== null) {
      const done = index < friendDoneCount;
      return {
        member,
        done,
        time: done ? "오후 2:34" : null,
      };
    }

    const demo = demoMap.get(member.id);
    if (demo) {
      return { member, done: demo.done, time: demo.time };
    }

    return { member, done: false, time: null };
  });
}

function resolveMember(id: number | null, fallback: Member): Member {
  if (id === null) return fallback;
  return MEMBERS.find((member) => member.id === id) ?? fallback;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [realNow, setRealNow] = useState(() => new Date());
  const [persisted, setPersisted] = useState(loadPersistedState);
  const [devOverrides, setDevOverrides] = useState<DevOverrides>(
    DEFAULT_DEV_OVERRIDES,
  );
  const [panelOpen, setPanelOpen] = useState(false);

  const isTimeFrozen = IS_DEV && devOverrides.freezeTime !== null;

  useEffect(() => {
    if (isTimeFrozen) return undefined;

    const timer = window.setInterval(() => setRealNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, [isTimeFrozen]);

  const now = useMemo(() => {
    if (isTimeFrozen && devOverrides.freezeTime) {
      return new Date(devOverrides.freezeTime);
    }
    return realNow;
  }, [isTimeFrozen, devOverrides.freezeTime, realNow]);

  const todayKey = toDateKey(now);
  const me = useMemo(
    () =>
      IS_DEV
        ? resolveMember(devOverrides.personaId, getMe())
        : getMe(),
    [devOverrides.personaId],
  );

  const todayHero = useMemo(
    () =>
      IS_DEV
        ? resolveMember(devOverrides.heroMemberId, getHeroForDate(now))
        : getHeroForDate(now),
    [devOverrides.heroMemberId, now],
  );

  const revealTime = getRevealTime(now);
  const countdown = getCountdownParts(now, revealTime);

  const revealed = useMemo(() => {
    if (IS_DEV) {
      if (devOverrides.revealMode === "locked") return false;
      if (devOverrides.revealMode === "unlocked") return true;
    }
    return isRevealed(now);
  }, [now, devOverrides.revealMode]);

  const storedSubmission = persisted.submissionsByDate[todayKey] ?? null;

  const todaySubmission = useMemo(() => {
    if (!IS_DEV || devOverrides.submissionMode === "auto") {
      return storedSubmission;
    }
    if (devOverrides.submissionMode === "none") return null;
    return buildDevSubmission(devOverrides.submissionMode, now);
  }, [storedSubmission, devOverrides.submissionMode, now]);

  const hasSubmittedToday = todaySubmission !== null;

  const friendStatuses = useMemo(
    () =>
      buildFriendStatuses(
        me,
        IS_DEV ? devOverrides.friendDoneCount : null,
      ),
    [me, devOverrides.friendDoneCount],
  );

  const doneFriendCount = friendStatuses.filter((status) => status.done).length;

  const weekSchedule = useMemo(
    () =>
      buildWeekSchedule(
        now,
        IS_DEV ? devOverrides.heroMemberId : null,
      ),
    [now, devOverrides.heroMemberId],
  );

  const streak = useMemo(() => {
    if (IS_DEV && devOverrides.streakOverride !== null) {
      return devOverrides.streakOverride;
    }
    return calculateStreak(now);
  }, [now, persisted, devOverrides.streakOverride]);

  const mosaicTiles = useMemo(
    () => buildMosaicTiles(todayHero, todaySubmission, me),
    [todayHero, todaySubmission, me],
  );

  const setOverride = useCallback(
    <K extends keyof DevOverrides>(key: K, value: DevOverrides[K]) => {
      setDevOverrides((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  const resetOverrides = useCallback(() => {
    setDevOverrides(DEFAULT_DEV_OVERRIDES);
  }, []);

  const applyPreset = useCallback((preset: DevPresetId) => {
    setDevOverrides(applyDevPreset(preset));
  }, []);

  const clearStorage = useCallback(() => {
    clearPersistedState();
    setPersisted(loadPersistedState());
  }, []);

  const submitRecord = useCallback(
    (type: RecordType, content: string) => {
      if (getSubmissionForDate(todayKey)) return;
      saveSubmission(now, { type, content });
      setPersisted(loadPersistedState());
      if (IS_DEV) {
        setDevOverrides((current) => ({ ...current, submissionMode: "auto" }));
      }
    },
    [now, todayKey],
  );

  const shareHeroMosaic = useCallback(async () => {
    const dateLabel = formatShortDate(now).split(" · ")[0];
    return shareMosaic({
      title: `${todayHero.name}의 하루`,
      text: getShareMessage(todayHero, dateLabel),
    });
  }, [now, todayHero]);

  const getMemberById = useCallback(
    (id: number) => MEMBERS.find((member) => member.id === id),
    [],
  );

  const getNextTurn = useCallback(
    (memberId: number) => getNextTurnWeekday(memberId, now),
    [now],
  );

  const devControls = useMemo<DevControls | null>(() => {
    if (!IS_DEV) return null;

    return {
      panelOpen,
      setPanelOpen,
      overrides: devOverrides,
      setOverride,
      resetOverrides,
      applyPreset,
      clearStorage,
      isActive: isDevOverridesActive(devOverrides),
    };
  }, [
    panelOpen,
    devOverrides,
    setOverride,
    resetOverrides,
    applyPreset,
    clearStorage,
  ]);

  const value = useMemo<AppContextValue>(
    () => ({
      now,
      todayKey,
      todayHero,
      me,
      formattedDate: formatKoreanDate(now),
      shortDate: formatShortDate(now),
      countdown,
      countdownLabel: formatCountdownShort(countdown),
      isRevealed: revealed,
      hasSubmittedToday,
      todaySubmission,
      friendStatuses,
      doneFriendCount,
      weekSchedule,
      streak,
      mosaicTiles,
      expectedRecordCount: countExpectedRecords(
        doneFriendCount,
        hasSubmittedToday,
      ),
      submitRecord,
      shareHeroMosaic,
      getMemberById,
      getNextTurn,
      dev: devControls,
    }),
    [
      now,
      todayKey,
      todayHero,
      me,
      countdown,
      revealed,
      hasSubmittedToday,
      todaySubmission,
      friendStatuses,
      doneFriendCount,
      weekSchedule,
      streak,
      mosaicTiles,
      submitRecord,
      shareHeroMosaic,
      getMemberById,
      getNextTurn,
      devControls,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}

export function useDev(): DevControls {
  const { dev } = useApp();
  if (!dev) {
    throw new Error("useDev is only available in development mode");
  }
  return dev;
}

export { formatSubmittedTime };
