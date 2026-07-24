import { DEMO_MOSAIC_ENTRIES } from "@/data/mock";
import type { Member, MosaicTile, UserSubmission } from "@/types";

const TEXT_BACKGROUNDS = ["#FFE4EC", "#EAF0FF", "#E8F5E9", "#FFF3E0"];

export function buildMosaicTiles(
  _hero: Member,
  userSubmission: UserSubmission | null,
  me: Member,
): MosaicTile[] {
  const tiles: MosaicTile[] = DEMO_MOSAIC_ENTRIES.filter(
    (entry) => entry.memberId !== me.id,
  ).map((entry, index) => ({
    id: `demo-${entry.memberId}`,
    memberId: entry.memberId,
    type: entry.type,
    content: entry.content,
    colSpan: entry.colSpan,
    rowSpan: entry.rowSpan,
    bgColor: entry.type === "text" ? TEXT_BACKGROUNDS[index % TEXT_BACKGROUNDS.length] : undefined,
  }));

  if (userSubmission) {
    tiles.push({
      id: `user-${me.id}`,
      memberId: me.id,
      type: userSubmission.type,
      content: userSubmission.content,
      colSpan: userSubmission.type === "photo" ? 2 : 2,
      rowSpan: userSubmission.type === "photo" ? 2 : 2,
      bgColor: userSubmission.type === "text" ? "#EAF0FF" : undefined,
    });
  }

  return tiles;
}

export function countExpectedRecords(
  friendDoneCount: number,
  hasUserSubmitted: boolean,
): number {
  return friendDoneCount + (hasUserSubmitted ? 1 : 0);
}

export function getShareMessage(hero: Member, dateLabel: string): string {
  return `Memory Mosaic ✨\n${dateLabel} ${hero.name}의 하루 모자이크가 공개됐어요!`;
}
