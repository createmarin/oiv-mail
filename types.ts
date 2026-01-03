export enum MessageSource {
  EMAIL = 'EMAIL',
  FORM = 'FORM',
}

export enum MessageStatus {
  UNREAD = 'UNREAD',
  CANDIDATE = 'CANDIDATE', // 候補
  ADOPTED = 'ADOPTED',     // 採用
  HOLD = 'HOLD',           // 保留
  DONE = 'DONE',           // 読了/済
  REJECTED = 'REJECTED',   // 不採用
}

export enum CornerType {
  FUTSUOTA = 'ふつおた',
  THEME = '今週のテーマ',
  REQUEST = 'リクエスト',
  OWARAI_KA = '初星学園お笑い科',
  JIMAN = '自慢していいですよ',
}

export interface Message {
  id: string;
  contributorName: string; // 本名/投稿者名
  radioName: string;       // ラジオネーム/大ネーム
  body: string;
  receivedAt: string;      // ISO string
  source: MessageSource;
  corner: CornerType;
  status: MessageStatus;
  isFavorite: boolean;
  notes?: string;          // Staff internal notes
  tags?: string[];
  aiSummary?: string;      // AI generated summary
}

export interface UserPoint {
  radioName: string;
  totalPoints: number;
  history: PointHistory[];
}

export interface PointHistory {
  date: string;
  amount: number;
  reason: string; // e.g., "Broadcast adopted", "MVP"
}

export interface FilterState {
  corner: CornerType | 'ALL';
  status: MessageStatus | 'ALL';
  searchQuery: string;
}