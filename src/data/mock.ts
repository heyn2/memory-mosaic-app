import type { FriendStatus, Member, TabItem } from "@/types";

export const MEMBERS: Member[] = [
  {
    id: 1,
    name: "혜연",
    emoji: "🌸",
    bg: "#FFD6E0",
    accent: "#D95A7E",
    photo:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&auto=format",
  },
  {
    id: 2,
    name: "민수",
    emoji: "🌊",
    bg: "#C8DFFF",
    accent: "#3B82F6",
    photo:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "지연",
    emoji: "🌿",
    bg: "#C5EED8",
    accent: "#16A34A",
    photo:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=300&fit=crop&auto=format",
  },
  {
    id: 4,
    name: "준혁",
    emoji: "🌙",
    bg: "#E0D6FF",
    accent: "#7C3AED",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&auto=format",
  },
  {
    id: 5,
    name: "유진",
    emoji: "⭐",
    bg: "#FFE8D0",
    accent: "#EA580C",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&auto=format",
    isMe: true,
  },
];

/** 월~일 주인공 로테이션 */
export const WEEKLY_ROTATION: Member[] = [
  MEMBERS[0],
  MEMBERS[1],
  MEMBERS[2],
  MEMBERS[3],
  MEMBERS[4],
  MEMBERS[0],
  MEMBERS[1],
];

/** 데모용 친구 제출 상태 (서버 없이 시뮬레이션) */
export const DEMO_FRIEND_STATUSES: Omit<FriendStatus, "member">[] = [
  { done: true, time: "오후 2:34" },
  { done: true, time: "오후 4:12" },
  { done: false, time: null },
];

export const DEMO_FRIEND_MEMBERS = [MEMBERS[1], MEMBERS[2], MEMBERS[3]];

export const DEMO_MOSAIC_ENTRIES = [
  {
    memberId: 2,
    type: "photo" as const,
    content:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop&auto=format",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    memberId: 3,
    type: "text" as const,
    content: "혜연아 오늘도 제일 빛났어 ✨",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    memberId: 4,
    type: "photo" as const,
    content:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=200&fit=crop&auto=format",
    colSpan: 2,
    rowSpan: 1,
  },
];

export const TABS: TabItem[] = [
  { id: "today", label: "오늘", emoji: "🌟" },
  { id: "record", label: "기록", emoji: "✍️" },
  { id: "reveal", label: "공개", emoji: "🎭" },
  { id: "group", label: "그룹", emoji: "👥" },
];

export const MAX_TEXT_LENGTH = 200;
export const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
