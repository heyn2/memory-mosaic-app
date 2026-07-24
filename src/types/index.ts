export type Tab = "today" | "record" | "reveal" | "group";

export type RecordType = "text" | "photo";

export interface Member {
  id: number;
  name: string;
  emoji: string;
  bg: string;
  accent: string;
  photo: string;
  isMe?: boolean;
}

export interface FriendStatus {
  member: Member;
  done: boolean;
  time: string | null;
}

export interface ScheduleEntry {
  day: string;
  member: Member;
  isToday: boolean;
}

export interface TabItem {
  id: Tab;
  label: string;
  emoji: string;
}

export interface UserSubmission {
  type: RecordType;
  content: string;
  submittedAt: string;
}

export interface MosaicTile {
  id: string;
  memberId: number;
  type: RecordType;
  content: string;
  colSpan: number;
  rowSpan: number;
  bgColor?: string;
}

export interface CountdownParts {
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

export interface PersistedState {
  version: 1;
  submissionsByDate: Record<string, UserSubmission>;
  streakDates: string[];
}
