import { Settings2, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  DEV_PRESETS,
  getHeroOptions,
  getPersonaOptions,
  makeFrozenTime,
} from "@/lib/dev";
import type { Tab } from "@/types";
import type { DevPresetId, DevRevealMode, DevSubmissionMode } from "@/types/dev";

interface DevPanelProps {
  onNavigateTab: (tab: Tab) => void;
}

function SelectField<T extends string | number | null>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-[11px] font-bold text-foreground/60 uppercase tracking-wide">
        {label}
      </span>
      <select
        value={value === null ? "" : String(value)}
        onChange={(event) => {
          const raw = event.target.value;
          if (raw === "") {
            onChange(null as T);
            return;
          }
          const parsed = Number.isNaN(Number(raw)) ? raw : Number(raw);
          onChange(parsed as T);
        }}
        className="w-full rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground outline-none"
      >
        {options.map((option) => (
          <option
            key={String(option.value)}
            value={option.value === null ? "" : String(option.value)}
          >
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function DevPanel({ onNavigateTab }: DevPanelProps) {
  const { dev } = useApp();

  if (!dev) return null;

  const {
    panelOpen,
    setPanelOpen,
    overrides,
    setOverride,
    resetOverrides,
    applyPreset,
    clearStorage,
    isActive,
  } = dev;

  const heroOptions = getHeroOptions().map((option) => ({
    value: option.id,
    label: option.label,
  }));

  return (
    <>
      <button
        onClick={() => setPanelOpen(!panelOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-black text-white shadow-lg"
        style={{
          backgroundColor: isActive ? "#EA580C" : "#2B1F1A",
        }}
      >
        <Settings2 className="w-4 h-4" />
        DEV
        {isActive && (
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        )}
      </button>

      {panelOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-4 pointer-events-none">
          <div
            className="absolute inset-0 bg-black/20 pointer-events-auto"
            onClick={() => setPanelOpen(false)}
          />

          <div className="relative w-full max-w-md max-h-[85vh] overflow-y-auto rounded-[24px] bg-background border border-border shadow-2xl pointer-events-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b border-border bg-background/95 backdrop-blur-sm">
              <div>
                <h2 className="text-base font-black text-foreground">
                  Dev Panel
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  UI 개발용 상태 오버라이드
                </p>
              </div>
              <button
                onClick={() => setPanelOpen(false)}
                className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
                aria-label="닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <section className="space-y-2">
                <h3 className="text-sm font-black text-foreground">프리셋</h3>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(DEV_PRESETS) as DevPresetId[]).map((preset) => (
                    <button
                      key={preset}
                      onClick={() => applyPreset(preset)}
                      className="rounded-full px-3 py-1.5 text-xs font-bold bg-secondary text-foreground hover:opacity-80"
                    >
                      {DEV_PRESETS[preset].label}
                    </button>
                  ))}
                </div>
              </section>

              <section className="grid grid-cols-1 gap-3">
                <SelectField
                  label="내 시점 (페르소나)"
                  value={overrides.personaId}
                  options={getPersonaOptions().map((option) => ({
                    value: option.id,
                    label: option.label,
                  }))}
                  onChange={(value) => setOverride("personaId", value)}
                />

                <SelectField
                  label="오늘의 주인공"
                  value={overrides.heroMemberId}
                  options={heroOptions}
                  onChange={(value) => setOverride("heroMemberId", value)}
                />

                <SelectField<DevRevealMode>
                  label="공개 상태"
                  value={overrides.revealMode}
                  options={[
                    { value: "auto", label: "자동 (11시)" },
                    { value: "locked", label: "잠금" },
                    { value: "unlocked", label: "공개" },
                  ]}
                  onChange={(value) => setOverride("revealMode", value)}
                />

                <SelectField<DevSubmissionMode>
                  label="내 제출 상태"
                  value={overrides.submissionMode}
                  options={[
                    { value: "auto", label: "자동 (localStorage)" },
                    { value: "none", label: "미제출" },
                    { value: "text", label: "텍스트 제출됨" },
                    { value: "photo", label: "사진 제출됨" },
                  ]}
                  onChange={(value) => setOverride("submissionMode", value)}
                />

                <SelectField
                  label="친구 제출 수"
                  value={overrides.friendDoneCount}
                  options={[
                    { value: null, label: "자동 (데모)" },
                    { value: 0, label: "0명" },
                    { value: 1, label: "1명" },
                    { value: 2, label: "2명" },
                    { value: 3, label: "3명" },
                    { value: 4, label: "4명 (전원)" },
                  ]}
                  onChange={(value) => setOverride("friendDoneCount", value)}
                />

                <SelectField
                  label="스트릭"
                  value={overrides.streakOverride}
                  options={[
                    { value: null, label: "자동 (localStorage)" },
                    { value: 0, label: "0일" },
                    { value: 1, label: "1일" },
                    { value: 7, label: "7일" },
                    { value: 42, label: "42일" },
                  ]}
                  onChange={(value) => setOverride("streakOverride", value)}
                />

                <SelectField
                  label="시간 고정"
                  value={overrides.freezeTime}
                  options={[
                    { value: null, label: "실시간" },
                    {
                      value: makeFrozenTime(20, 0),
                      label: "20:00 (공개 전)",
                    },
                    {
                      value: makeFrozenTime(22, 45),
                      label: "22:45 (공개 직전)",
                    },
                    {
                      value: makeFrozenTime(23, 5),
                      label: "23:05 (공개 후)",
                    },
                  ]}
                  onChange={(value) => setOverride("freezeTime", value)}
                />
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-black text-foreground">
                  화면 바로가기
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {(
                    [
                      ["today", "오늘"],
                      ["record", "기록"],
                      ["reveal", "공개"],
                      ["group", "그룹"],
                    ] as const
                  ).map(([tab, label]) => (
                    <button
                      key={tab}
                      onClick={() => {
                        onNavigateTab(tab);
                        setPanelOpen(false);
                      }}
                      className="rounded-xl py-2 text-xs font-bold bg-card border border-border"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </section>

              <section className="flex gap-2">
                <button
                  onClick={resetOverrides}
                  className="flex-1 rounded-xl py-3 text-sm font-bold bg-secondary text-foreground"
                >
                  오버라이드 초기화
                </button>
                <button
                  onClick={() => {
                    clearStorage();
                    resetOverrides();
                  }}
                  className="flex-1 rounded-xl py-3 text-sm font-bold text-white"
                  style={{ backgroundColor: "#D95A7E" }}
                >
                  저장소 삭제
                </button>
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
