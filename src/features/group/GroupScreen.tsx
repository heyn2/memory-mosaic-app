import { ChevronRight, Star } from "lucide-react";
import { Avi } from "@/components/shared/Avi";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { useApp } from "@/context/AppContext";
import { MEMBERS } from "@/data/mock";

export function GroupScreen() {
  const { todayHero, weekSchedule, streak, getNextTurn } = useApp();

  return (
    <div className="h-full overflow-y-auto px-5 py-4 space-y-4">
      <div className="flex items-center gap-3 pt-1">
        <div className="flex -space-x-2.5">
          {MEMBERS.slice(0, 4).map((m) => (
            <div
              key={m.id}
              className="w-9 h-9 rounded-full overflow-hidden border-[2.5px] border-white shadow-sm"
              style={{ backgroundColor: m.bg }}
            >
              <ImageWithFallback
                src={m.photo}
                alt={m.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="w-9 h-9 rounded-full bg-secondary border-[2.5px] border-white flex items-center justify-center shadow-sm">
            <span className="text-[10px] font-black text-muted-foreground">
              +1
            </span>
          </div>
        </div>
        <div>
          <h1 className="font-black text-foreground text-lg leading-tight">
            우리 5인방 🌈
          </h1>
          <p className="text-xs text-muted-foreground">
            {MEMBERS.length}명 · {streak > 0 ? `${streak}일째 기록 중` : "기록을 시작해요"}
          </p>
        </div>
      </div>

      <div
        className="rounded-[24px] p-5 flex items-center gap-4"
        style={{
          background: "linear-gradient(135deg, #FFF0E8 0%, #FFE4EC 100%)",
        }}
      >
        <div className="text-4xl">{streak > 0 ? "🔥" : "✨"}</div>
        <div>
          <h3 className="font-black text-foreground text-lg leading-tight">
            {streak > 0 ? `${streak}일 연속 기록!` : "첫 기록을 남겨보세요"}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {streak > 0
              ? "우리 그룹이 함께 만든 기록이에요"
              : "매일 한 번, 친구의 하루를 기록해요"}
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-black text-foreground text-[15px] mb-3">
          이번 주 주인공
        </h3>
        <div className="relative -mx-1">
        <div className="flex gap-2 overflow-x-auto pb-1 px-1">
          {weekSchedule.map(({ day, member: m, isToday }) => (
            <div
              key={day}
              className="flex-shrink-0 flex flex-col items-center gap-2 px-3 py-3 rounded-[18px]"
              style={
                isToday
                  ? {
                      backgroundColor: m.bg,
                      border: `2px solid ${m.accent}50`,
                    }
                  : {
                      backgroundColor: "var(--card)",
                      border: "2px solid transparent",
                    }
              }
            >
              <span
                className="text-[11px] font-black"
                style={{
                  color: isToday ? m.accent : "var(--muted-foreground)",
                }}
              >
                {day}
              </span>
              <div
                className="w-10 h-10 rounded-full overflow-hidden border-2"
                style={{
                  backgroundColor: m.bg,
                  borderColor: isToday ? m.accent : "white",
                }}
              >
                <ImageWithFallback
                  src={m.photo}
                  alt={m.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className="text-[11px] font-black"
                style={{
                  color: isToday ? m.accent : "var(--foreground)",
                }}
              >
                {m.name}
              </span>
              {isToday && (
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: m.accent }}
                />
              )}
            </div>
          ))}
          </div>
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-1 w-8 bg-gradient-to-l from-background to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>

      <div>
        <h3 className="font-black text-foreground text-[15px] mb-3">멤버</h3>
        <div className="space-y-2">
          {MEMBERS.map((m) => {
            const isTodayHero = m.id === todayHero.id;

            return (
              <div
                key={m.id}
                className="flex items-center gap-3 bg-card rounded-[18px] px-4 py-3 shadow-sm"
              >
                <div className="relative">
                  <Avi member={m} size={40} />
                  {isTodayHero && (
                    <div
                      className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full flex items-center justify-center"
                      style={{ backgroundColor: todayHero.accent }}
                    >
                      <Star className="w-2.5 h-2.5 fill-white text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-sm text-foreground">
                    {m.name} {m.emoji}
                    {m.isMe && (
                      <span className="text-xs font-semibold text-muted-foreground ml-1">
                        (나)
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isTodayHero
                      ? "오늘 주인공 🌟"
                      : `다음 차례: ${getNextTurn(m.id)}요일`}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="h-2" />
    </div>
  );
}
