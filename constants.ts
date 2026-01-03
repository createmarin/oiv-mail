import { CornerType, MessageStatus, MessageSource } from './types';
import { Mail, Monitor, Star, MessageCircle, Mic2, GraduationCap, ThumbsUp } from 'lucide-react';

export const CORNER_CONFIG = {
  [CornerType.FUTSUOTA]: { color: 'bg-blue-500', icon: MessageCircle },
  [CornerType.THEME]: { color: 'bg-purple-500', icon: Star },
  [CornerType.REQUEST]: { color: 'bg-pink-500', icon: Mic2 },
  [CornerType.OWARAI_KA]: { color: 'bg-yellow-500', icon: GraduationCap },
  [CornerType.JIMAN]: { color: 'bg-green-500', icon: ThumbsUp },
};

export const STATUS_LABELS: Record<MessageStatus, string> = {
  [MessageStatus.UNREAD]: '未読',
  [MessageStatus.CANDIDATE]: '候補',
  [MessageStatus.ADOPTED]: '採用',
  [MessageStatus.HOLD]: '保留',
  [MessageStatus.DONE]: '読了',
  [MessageStatus.REJECTED]: '不採用',
};

export const STATUS_COLORS: Record<MessageStatus, string> = {
  [MessageStatus.UNREAD]: 'bg-slate-600 text-white',
  [MessageStatus.CANDIDATE]: 'bg-indigo-500 text-white',
  [MessageStatus.ADOPTED]: 'bg-rose-600 text-white font-bold border-2 border-white',
  [MessageStatus.HOLD]: 'bg-amber-600 text-white',
  [MessageStatus.DONE]: 'bg-slate-800 text-slate-400',
  [MessageStatus.REJECTED]: 'bg-slate-900 text-slate-600',
};

export const SOURCE_ICONS = {
  [MessageSource.EMAIL]: Mail,
  [MessageSource.FORM]: Monitor,
};