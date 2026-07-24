import { useRef, useState } from "react";
import { Camera, Check, Send, Type, X } from "lucide-react";
import { Avi } from "@/components/shared/Avi";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { useApp } from "@/context/AppContext";
import { MAX_PHOTO_BYTES, MAX_TEXT_LENGTH } from "@/data/mock";
import { formatSubmittedTime } from "@/lib/date";
import { readFileAsDataUrl } from "@/lib/media";

export function RecordScreen() {
  const { todayHero, me, hasSubmittedToday, todaySubmission, submitRecord, shortDate } =
    useApp();

  const [recType, setRecType] = useState<"photo" | "text">("text");
  const [text, setText] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const canSubmitText = recType === "text" && text.trim().length > 0;
  const canSubmitPhoto = recType === "photo" && photoDataUrl !== null;
  const canSubmit = canSubmitText || canSubmitPhoto;

  const handlePhotoSelect = async (file: File | undefined) => {
    if (!file) return;

    setError(null);

    if (!file.type.startsWith("image/")) {
      setError("이미지 파일만 업로드할 수 있어요.");
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      setError("사진은 2MB 이하만 가능해요.");
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setPhotoPreview(dataUrl);
      setPhotoDataUrl(dataUrl);
    } catch {
      setError("사진을 불러오지 못했어요. 다시 시도해 주세요.");
    }
  };

  const clearPhoto = () => {
    setPhotoPreview(null);
    setPhotoDataUrl(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async () => {
    if (!canSubmit || hasSubmittedToday || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      if (recType === "text") {
        submitRecord("text", text.trim());
      } else if (photoDataUrl) {
        submitRecord("photo", photoDataUrl);
      }
    } catch {
      setError("기록을 저장하지 못했어요. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (hasSubmittedToday && todaySubmission) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 gap-5">
        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center">
          <Check className="w-10 h-10 text-emerald-400" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black text-foreground">기록 완료! 🎉</h2>
          <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
            오늘 밤 11시에 모두 함께
            <br />
            공개돼요
          </p>
        </div>
        <div className="bg-secondary rounded-3xl p-5 w-full">
          {todaySubmission.type === "photo" ? (
            <div className="rounded-2xl overflow-hidden mb-3">
              <img
                src={todaySubmission.content}
                alt="제출한 사진"
                className="w-full max-h-48 object-cover"
              />
            </div>
          ) : (
            <p className="text-sm text-foreground/80 leading-relaxed italic">
              "{todaySubmission.content}"
            </p>
          )}
          <div className="flex items-center gap-2 mt-3">
            <Avi member={me} size={28} />
            <span className="text-xs text-muted-foreground">
              {me.name} · {formatSubmittedTime(todaySubmission.submittedAt)}
            </span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center leading-relaxed">
          수정은 불가능해요. 오늘의 기록은 하나뿐이에요.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-5 py-4 space-y-4">
      <div className="pt-1">
        <p className="text-[11px] font-bold text-muted-foreground tracking-widest uppercase">
          오늘의 주인공
        </p>
        <h1 className="text-[22px] font-black text-foreground leading-tight">
          {`${todayHero.name}의 오늘을 기록해요 ${todayHero.emoji}`}
        </h1>
      </div>

      <div
        className="flex items-center gap-3 rounded-[18px] px-4 py-3"
        style={{ backgroundColor: `${todayHero.bg}80` }}
      >
        <div
          className="w-11 h-11 rounded-[14px] overflow-hidden shrink-0"
          style={{ backgroundColor: todayHero.bg }}
        >
          <ImageWithFallback
            src={todayHero.photo}
            alt={todayHero.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="font-black text-foreground text-[15px]">
            {todayHero.name} {todayHero.emoji}
          </p>
          <p className="text-xs text-muted-foreground">{shortDate}</p>
        </div>
      </div>

      <div className="flex gap-2">
        {(
          [
            { t: "photo" as const, Icon: Camera, label: "사진 / 영상" },
            { t: "text" as const, Icon: Type, label: "텍스트" },
          ] as const
        ).map(({ t, Icon, label }) => (
          <button
            key={t}
            onClick={() => {
              setRecType(t);
              setError(null);
            }}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-[16px] font-bold text-sm transition-all"
            style={
              recType === t
                ? {
                    backgroundColor: todayHero.accent,
                    color: "white",
                    boxShadow: `0 4px 14px ${todayHero.accent}40`,
                  }
                : {
                    backgroundColor: "var(--secondary)",
                    color: "var(--muted-foreground)",
                  }
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => handlePhotoSelect(event.target.files?.[0])}
      />

      {recType === "text" ? (
        <div className="bg-card rounded-[20px] p-4 shadow-sm border border-border">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`오늘의 ${todayHero.name}에게 하고 싶은 말을 남겨요...`}
            className="w-full h-32 text-sm text-foreground placeholder:text-muted-foreground bg-transparent resize-none outline-none leading-relaxed"
            maxLength={MAX_TEXT_LENGTH}
          />
          <div className="flex justify-end border-t border-border pt-2 mt-1">
            <span className="text-xs text-muted-foreground">
              {text.length}/{MAX_TEXT_LENGTH}
            </span>
          </div>
        </div>
      ) : (
        <div
          className="rounded-[20px] overflow-hidden relative border-2 border-dashed"
          style={{
            borderColor: `${todayHero.accent}40`,
            backgroundColor: `${todayHero.accent}08`,
          }}
        >
          {photoPreview ? (
            <div className="relative">
              <img
                src={photoPreview}
                alt="선택한 사진 미리보기"
                className="w-full h-48 object-cover"
              />
              <button
                onClick={clearPhoto}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center"
                aria-label="사진 제거"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-40 flex flex-col items-center justify-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center">
                <Camera className="w-5 h-5" style={{ color: todayHero.accent }} />
              </div>
              <p className="text-sm font-bold text-muted-foreground">
                사진을 추가해요
              </p>
              <p className="text-xs text-muted-foreground">
                탭해서 선택하기 (최대 2MB)
              </p>
            </button>
          )}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-600 bg-red-50 rounded-xl px-4 py-2">
          {error}
        </p>
      )}

      <div className="flex items-start gap-2.5 bg-amber-50 rounded-[18px] px-4 py-3 border border-amber-100">
        <span className="text-sm mt-0.5 shrink-0">⚠️</span>
        <p className="text-xs text-amber-700 leading-relaxed">
          한 번만 기록할 수 있어요. 제출 후에는{" "}
          <strong>수정이나 삭제가 불가능</strong>해요.
        </p>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit || isSubmitting}
        className="w-full rounded-[18px] py-4 font-black text-[15px] flex items-center justify-center gap-2 text-white transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
        style={{
          backgroundColor: todayHero.accent,
          boxShadow: `0 8px 24px ${todayHero.accent}40`,
        }}
      >
        <Send className="w-4 h-4" />
        {isSubmitting ? "저장 중…" : "기록 완료"}
      </button>

      <div className="h-2" />
    </div>
  );
}
