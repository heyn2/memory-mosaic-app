import {
  Check,
  ChevronRight,
  Clock,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Avi } from "@/components/shared/Avi";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { useApp } from "@/context/AppContext";
import { MEMBERS } from "@/data/mock";

interface TodayScreenProps {
  onGoRecord: () => void;
  onGoGroup: () => void;
}

export function TodayScreen({ onGoRecord, onGoGroup }: TodayScreenProps) {
  const {
    todayHero,
    me,
    formattedDate,
    countdownLabel,
    friendStatuses,
    doneFriendCount,
    hasSubmittedToday,
    todaySubmission,
  } = useApp();

  const otherMemberCount = MEMBERS.length - 1;

  return (
    <div className="h-full overflow-y-auto px-5 py-4 space-y-4">
      <div className="flex items-center justify-between pt-1">
        <div>
          <p className="text-[11px] font-bold text-muted-foreground tracking-widest uppercase">
            {formattedDate}
          </p>
          <h1 className="text-[22px] font-black text-foreground leading-tight">
            Memory Mosaic ✨
          </h1>
        </div>
        <button
          onClick={onGoGroup}
          className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center shadow-sm"
          aria-label="그룹 보기"
        >
          <Users className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div
        className="rounded-[28px] overflow-hidden px-5 pt-5 pb-0"
        style={{
          background: `linear-gradient(145deg, ${todayHero.bg} 0%, #FFF7F2 100%)`,
        }}
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="rounded-full px-3 py-1 flex items-center gap-1.5 bg-white/70 backdrop-blur-sm">
            <Star
              className="w-3 h-3 fill-current"
              style={{ color: todayHero.accent }}
            />
            <span
              className="text-xs font-black"
              style={{ color: todayHero.accent }}
            >
              오늘의 주인공
            </span>
          </div>
        </div>

        <div className="flex gap-4 items-end">
          <div
            className="w-28 h-28 rounded-[20px] overflow-hidden border-4 border-white shadow-xl shrink-0"
            style={{ backgroundColor: todayHero.bg }}
          >
            <ImageWithFallback
              src={todayHero.photo}
              alt={todayHero.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="pb-3 flex-1 min-w-0">
            <div className="text-3xl mb-0.5">{todayHero.emoji}</div>
            <h2 className="text-4xl font-black text-foreground leading-none">
              {todayHero.name}
            </h2>
            <p className="text-sm text-foreground/50 mt-1.5">
              오늘 하루를 기록해줘요
            </p>
          </div>
        </div>

        <div className="mt-4 mx-0 mb-4 bg-white/60 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center">
          <Clock className="w-4 h-4 text-foreground/40 shrink-0" />
          <span className="text-sm font-bold text-foreground/60 ml-2">
            공개까지
          </span>
          <span
            className="text-sm font-black ml-auto"
            style={{ color: todayHero.accent }}
          >
            {countdownLabel}
          </span>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-black text-foreground text-[15px]">
            친구들의 기록
          </h3>
          <span className="text-xs text-muted-foreground bg-secondary rounded-full px-2.5 py-1 font-bold">
            {doneFriendCount + (hasSubmittedToday ? 1 : 0)}/{otherMemberCount}명
            완료
          </span>
        </div>

        <div className="space-y-2">
          {friendStatuses.map((status) => (
            <div
              key={status.member.id}
              className="flex items-center gap-3 bg-card rounded-[18px] px-4 py-3 shadow-sm"
            >
              <Avi member={status.member} size={38} />
              <span className="font-bold text-sm text-foreground flex-1">
                {status.member.name}
              </span>
              {status.done ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {status.time}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              ) : (
                <span className="text-[11px] font-bold text-muted-foreground bg-secondary rounded-full px-2.5 py-1">
                  작성 중…
                </span>
              )}
            </div>
          ))}

          <div
            className="flex items-center gap-3 rounded-[18px] px-4 py-3 border-2"
            style={{
              borderColor: `${todayHero.accent}40`,
              backgroundColor: `${todayHero.accent}08`,
            }}
          >
            <Avi member={me} size={38} />
            <span
              className="font-bold text-sm flex-1"
              style={{ color: todayHero.accent }}
            >
              {me.name} (나)
            </span>
            {hasSubmittedToday ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {todaySubmission
                    ? new Intl.DateTimeFormat("ko-KR", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      }).format(new Date(todaySubmission.submittedAt))
                    : null}
                </span>
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                </div>
              </div>
            ) : (
              <button
                onClick={onGoRecord}
                className="rounded-full px-3 py-1.5 text-xs font-black text-white shadow-sm"
                style={{ backgroundColor: todayHero.accent }}
              >
                기록하기
              </button>
            )}
          </div>
        </div>
      </div>

      {!hasSubmittedToday && (
        <button
          onClick={onGoRecord}
          className="w-full rounded-[20px] py-4 font-black text-[15px] flex items-center justify-center gap-2 text-white"
          style={{
            backgroundColor: todayHero.accent,
            boxShadow: `0 8px 24px ${todayHero.accent}40`,
          }}
        >
          <Sparkles className="w-4 h-4" />
          {`지금 ${todayHero.name}의 하루를 기록해요`}
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      <div className="h-2" />
    </div>
  );
}
