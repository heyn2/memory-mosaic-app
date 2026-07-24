import type { Member, MosaicTile } from "@/types";
import { Avi } from "./Avi";
import { ImageWithFallback } from "./ImageWithFallback";

interface MosaicGridProps {
  tiles: MosaicTile[];
  getMember: (id: number) => Member | undefined;
}

export function MosaicGrid({ tiles, getMember }: MosaicGridProps) {
  return (
    <div className="grid grid-cols-4 gap-2" style={{ gridAutoRows: "82px" }}>
      {tiles.map((tile) => {
        const member = getMember(tile.memberId);
        if (!member) return null;

        if (tile.type === "photo") {
          return (
            <div
              key={tile.id}
              className="rounded-[20px] overflow-hidden relative bg-secondary"
              style={{
                gridColumn: `span ${tile.colSpan}`,
                gridRow: `span ${tile.rowSpan}`,
              }}
            >
              <ImageWithFallback
                src={tile.content}
                alt={`${member.name}의 기억`}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-sm rounded-full pl-1 pr-2.5 py-0.5 flex items-center gap-1.5">
                <Avi member={member} size={16} />
                <span className="text-white text-[10px] font-black">
                  {member.name}
                </span>
              </div>
            </div>
          );
        }

        return (
          <div
            key={tile.id}
            className="rounded-[20px] p-4 flex flex-col justify-between"
            style={{
              gridColumn: `span ${tile.colSpan}`,
              gridRow: `span ${tile.rowSpan}`,
              backgroundColor: tile.bgColor ?? "#FFE4EC",
            }}
          >
            <p
              className={`font-bold text-foreground leading-snug ${
                tile.rowSpan === 1 ? "text-[11px]" : "text-sm"
              }`}
            >
              "{tile.content}"
            </p>
            <div className="flex items-center gap-1.5">
              <Avi member={member} size={18} />
              <span className="text-[11px] text-foreground/70">
                {member.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
