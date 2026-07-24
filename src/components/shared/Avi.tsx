import type { Member } from "@/types";
import { ImageWithFallback } from "./ImageWithFallback";

interface AviProps {
  member: Member;
  size?: number;
}

export function Avi({ member, size = 36 }: AviProps) {
  return (
    <div
      className="rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0"
      style={{ width: size, height: size, backgroundColor: member.bg }}
    >
      <ImageWithFallback
        src={member.photo}
        alt={member.name}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
