import { useState } from "react";
import { Heart, Lock, Sparkles } from "lucide-react";
import { MosaicGrid } from "@/components/shared/MosaicGrid";
import { useApp } from "@/context/AppContext";
import { MEMBERS } from "@/data/mock";
import { padCountdownUnit } from "@/lib/countdown";

export function RevealScreen() {
  const {
    todayHero,
    shortDate,
    countdown,
    isRevealed,
    mosaicTiles,
    expectedRecordCount,
    shareHeroMosaic,
    getMemberById,
  } = useApp();

  const [shareMessage, setShareMessage] = useState<string | null>(null);

  const handleShare = async () => {
    const result = await shareHeroMosaic();
    if (result === "copied") {
      setShareMessage("링크가 클립보드에 복사됐어요!");
    } else if (result === "shared") {
      setShareMessage("공유가 완료됐어요!");
    }
    if (result !== "cancelled") {
      window.setTimeout(() => setShareMessage(null), 2500);
    }
  };

  if (!isRevealed) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-5 gap-5">
        <div className="relative">
          <div className="w-20 h-20 rounded-[24px] bg-secondary flex items-center justify-center shadow-inner">
            <Lock className="w-9 h-9 text-muted-foreground" />
          </div>
          <div className="absolute -top-2 -right-2 text-xl">🔒</div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-black text-foreground">
            아직 공개 전이에요
          </h2>
          <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
            오늘 밤 11시에
            <br />
            모두 함께 열려요
          </p>
        </div>

        <div className="bg-card rounded-3xl px-8 py-5 flex gap-6 shadow-sm border border-border">
          {(
            [
              [padCountdownUnit(countdown.hours), "시간"],
              [padCountdownUnit(countdown.minutes), "분"],
              [padCountdownUnit(countdown.seconds), "초"],
            ] as const
          ).map(([value, label]) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-[32px] font-black text-foreground tabular-nums leading-none">
                {value}
              </span>
              <span className="text-[11px] text-muted-foreground font-bold">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="w-full rounded-[24px] overflow-hidden relative">
          <div className="grid grid-cols-5 gap-1 p-1" style={{ height: 110 }}>
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="rounded-lg"
                style={{
                  backgroundColor: MEMBERS[i % MEMBERS.length].bg,
                }}
              />
            ))}
          </div>
          <div className="absolute inset-0 backdrop-blur-lg bg-white/75 flex flex-col items-center justify-center gap-1.5">
            <Lock className="w-5 h-5 text-foreground/40" />
            <span className="text-sm font-black text-foreground/60">
              {expectedRecordCount}개의 기록이 기다려요
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-4 py-4">
      <div className="text-center mb-4">
        <div
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-2"
          style={{ backgroundColor: todayHero.bg }}
        >
          <Sparkles className="w-3 h-3" style={{ color: todayHero.accent }} />
          <span
            className="text-xs font-black"
            style={{ color: todayHero.accent }}
          >
            오늘의 모자이크 공개
          </span>
        </div>
        <h2 className="text-2xl font-black text-foreground">
          {`${todayHero.name}의 하루 ${todayHero.emoji}`}
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          {shortDate.split(" · ")[0]} · {mosaicTiles.length}개의 기록
        </p>
      </div>

      <MosaicGrid tiles={mosaicTiles} getMember={getMemberById} />

      <button
        onClick={handleShare}
        className="w-full mt-4 rounded-[18px] py-4 font-black text-[15px] flex items-center justify-center gap-2 text-white"
        style={{
          backgroundColor: todayHero.accent,
          boxShadow: `0 8px 24px ${todayHero.accent}40`,
        }}
      >
        <Heart className="w-4 h-4 fill-white" />
        {todayHero.name}에게 공유하기
      </button>

      {shareMessage && (
        <p className="text-xs text-center text-muted-foreground mt-2">
          {shareMessage}
        </p>
      )}

      <div className="h-2" />
    </div>
  );
}
