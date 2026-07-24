import type { ReactNode } from "react";
import { useApp } from "@/context/AppContext";
import { TABS } from "@/data/mock";
import type { Tab } from "@/types";

interface PhoneFrameProps {
  tab: Tab;
  onTabChange: (tab: Tab) => void;
  children: ReactNode;
}

export function PhoneFrame({ tab, onTabChange, children }: PhoneFrameProps) {
  const { todayHero } = useApp();

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "radial-gradient(ellipse at top, #F8E4DC 0%, #EDE3DC 100%)",
        fontFamily: "'Nunito', sans-serif",
      }}
    >
      <div
        className="relative w-[390px] bg-background rounded-[44px] overflow-hidden flex flex-col border-[5px] border-white"
        style={{
          height: 844,
          boxShadow: "0 32px 72px rgba(120, 70, 55, 0.28)",
        }}
      >
        <div className="flex justify-between items-center px-8 pt-3.5 pb-1 text-[12px] font-bold text-foreground/50 shrink-0">
          <span>9:41</span>
          <div className="flex items-center gap-1 text-[11px]">
            <span>●●●●</span>
            <span className="ml-1">WiFi</span>
            <span className="ml-1">🔋</span>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">{children}</div>

        <div className="shrink-0 bg-card/95 backdrop-blur-md border-t border-border px-4 pt-3 pb-7">
          <div className="flex justify-around">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => onTabChange(t.id)}
                className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-2xl transition-all"
                style={
                  tab === t.id
                    ? { backgroundColor: `${todayHero.accent}18` }
                    : {}
                }
              >
                <span className="text-[22px] leading-none">{t.emoji}</span>
                <span
                  className="text-[11px] font-black"
                  style={{
                    color:
                      tab === t.id
                        ? todayHero.accent
                        : "var(--muted-foreground)",
                  }}
                >
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
