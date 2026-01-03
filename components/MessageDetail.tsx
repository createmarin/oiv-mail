import React, { useState } from 'react';
import { Message, MessageStatus, CornerType } from '../types';
import { CORNER_CONFIG, STATUS_LABELS, STATUS_COLORS, SOURCE_ICONS } from '../constants';
import { 
  User, 
  Clock, 
  Send, 
  Archive, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  MonitorPlay,
  Sparkles,
  Loader2
} from 'lucide-react';
import { summarizeMessage } from '../services/geminiService';

interface MessageDetailProps {
  message: Message | null;
  onUpdateStatus: (id: string, status: MessageStatus) => void;
  onOpenBroadcast: () => void;
  onUpdateSummary: (id: string, summary: string) => void;
}

const MessageDetail: React.FC<MessageDetailProps> = ({ 
  message, 
  onUpdateStatus,
  onOpenBroadcast,
  onUpdateSummary
}) => {
  const [isSummarizing, setIsSummarizing] = useState(false);

  if (!message) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 text-slate-500">
        <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mb-4">
          <User className="w-8 h-8 opacity-50" />
        </div>
        <p>メッセージを選択してください</p>
      </div>
    );
  }

  const SourceIcon = SOURCE_ICONS[message.source];
  const CornerIcon = CORNER_CONFIG[message.corner].icon;

  const handleSummarize = async () => {
    setIsSummarizing(true);
    const summary = await summarizeMessage(message.body);
    onUpdateSummary(message.id, summary);
    setIsSummarizing(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 overflow-hidden relative">
      {/* Header / Actions */}
      <div className="p-6 border-b border-slate-800 flex justify-between items-start bg-slate-900/50 backdrop-blur-sm">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <span className={`px-3 py-1 rounded text-xs font-bold shadow-sm ${STATUS_COLORS[message.status]}`}>
              {STATUS_LABELS[message.status]}
            </span>
            <div className={`flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700`}>
              <CornerIcon className="w-3 h-3" />
              <span>{message.corner}</span>
            </div>
          </div>
          <div className="text-xs text-slate-400 flex items-center space-x-4">
            <span className="flex items-center">
              <SourceIcon className="w-3 h-3 mr-1.5" />
              {message.source === 'EMAIL' ? 'メール受信' : 'フォーム投稿'}
            </span>
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1.5" />
              {new Date(message.receivedAt).toLocaleString('ja-JP')}
            </span>
          </div>
        </div>

        <div className="flex space-x-2">
          <button 
             onClick={onOpenBroadcast}
             className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded shadow-lg shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <MonitorPlay className="w-4 h-4" />
            <span>放送表示</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full">
        {/* Author Info */}
        <div className="bg-slate-900 rounded-lg p-6 mb-6 border border-slate-800 shadow-sm">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-xs text-slate-500 uppercase tracking-wider mb-1 block">ラジオネーム</label>
              <div className="text-xl font-bold text-rose-400">{message.radioName}</div>
            </div>
            <div>
              <label className="text-xs text-slate-500 uppercase tracking-wider mb-1 block">本名 (非公開)</label>
              <div className="text-lg text-slate-300">{message.contributorName}</div>
            </div>
          </div>
        </div>

        {/* AI Summary Section */}
        <div className="mb-6">
           {!message.aiSummary && (
             <button 
               onClick={handleSummarize}
               disabled={isSummarizing}
               className="text-xs flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 transition-colors disabled:opacity-50"
             >
               {isSummarizing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
               <span>AI要約を作成</span>
             </button>
           )}
           {message.aiSummary && (
             <div className="bg-emerald-950/30 border border-emerald-900/50 rounded p-3">
               <div className="flex items-center space-x-2 mb-1">
                 <Sparkles className="w-3 h-3 text-emerald-500" />
                 <span className="text-xs font-bold text-emerald-500">AIサマリー</span>
               </div>
               <p className="text-sm text-emerald-100">{message.aiSummary}</p>
             </div>
           )}
        </div>

        {/* Body */}
        <div className="prose prose-invert max-w-none">
          <div className="bg-slate-900/50 p-8 rounded-lg border border-slate-800 min-h-[300px] text-lg leading-loose whitespace-pre-wrap text-slate-200 shadow-inner">
            {message.body}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-center space-x-4">
        <ActionButton 
          icon={AlertCircle} label="保留" status={MessageStatus.HOLD} 
          current={message.status} onClick={() => onUpdateStatus(message.id, MessageStatus.HOLD)} 
          color="amber"
        />
        <ActionButton 
          icon={CheckCircle} label="候補にする" status={MessageStatus.CANDIDATE} 
          current={message.status} onClick={() => onUpdateStatus(message.id, MessageStatus.CANDIDATE)} 
          color="indigo"
        />
        <ActionButton 
          icon={Send} label="採用決定" status={MessageStatus.ADOPTED} 
          current={message.status} onClick={() => onUpdateStatus(message.id, MessageStatus.ADOPTED)} 
          color="rose"
        />
        <ActionButton 
          icon={Archive} label="読了/済" status={MessageStatus.DONE} 
          current={message.status} onClick={() => onUpdateStatus(message.id, MessageStatus.DONE)} 
          color="slate"
        />
        <ActionButton 
          icon={XCircle} label="不採用" status={MessageStatus.REJECTED} 
          current={message.status} onClick={() => onUpdateStatus(message.id, MessageStatus.REJECTED)} 
          color="slate"
        />
      </div>
    </div>
  );
};

const ActionButton = ({ icon: Icon, label, status, current, onClick, color }: any) => {
  const isActive = current === status;
  const colors: Record<string, string> = {
    amber: isActive ? 'bg-amber-600 text-white' : 'hover:bg-amber-900/30 text-amber-500',
    indigo: isActive ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-900/30 text-indigo-400',
    rose: isActive ? 'bg-rose-600 text-white' : 'hover:bg-rose-900/30 text-rose-500',
    slate: isActive ? 'bg-slate-600 text-white' : 'hover:bg-slate-800 text-slate-400',
  };

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-24 py-2 rounded-lg transition-all border border-transparent ${isActive ? '' : 'border-slate-800'} ${colors[color]}`}
    >
      <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-white' : ''}`} />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

export default MessageDetail;