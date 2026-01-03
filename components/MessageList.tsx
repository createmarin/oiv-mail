import React from 'react';
import { Message, MessageStatus, CornerType, FilterState } from '../types';
import { CORNER_CONFIG, STATUS_LABELS, STATUS_COLORS, SOURCE_ICONS } from '../constants';
import { Search, Filter, Clock } from 'lucide-react';

interface MessageListProps {
  messages: Message[];
  selectedMessageId: string | null;
  onSelectMessage: (id: string) => void;
  filter: FilterState;
  setFilter: React.Dispatch<React.SetStateAction<FilterState>>;
}

const MessageList: React.FC<MessageListProps> = ({ 
  messages, 
  selectedMessageId, 
  onSelectMessage,
  filter,
  setFilter
}) => {
  
  const filteredMessages = messages.filter(msg => {
    const matchesCorner = filter.corner === 'ALL' || msg.corner === filter.corner;
    const matchesStatus = filter.status === 'ALL' || msg.status === filter.status;
    const matchesSearch = 
      msg.body.includes(filter.searchQuery) || 
      msg.radioName.includes(filter.searchQuery) ||
      msg.contributorName.includes(filter.searchQuery);
    return matchesCorner && matchesStatus && matchesSearch;
  });

  const formatDate = (isoString: string) => {
    const d = new Date(isoString);
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 w-[450px]">
      {/* Filters Header */}
      <div className="p-4 border-b border-slate-800 space-y-3 bg-slate-900 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="キーワード検索..."
            value={filter.searchQuery}
            onChange={(e) => setFilter(prev => ({ ...prev, searchQuery: e.target.value }))}
            className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-md py-2 pl-9 pr-4 focus:outline-none focus:ring-1 focus:ring-rose-500 placeholder-slate-500"
          />
        </div>
        
        <div className="flex space-x-2">
          <select 
            value={filter.corner}
            onChange={(e) => setFilter(prev => ({ ...prev, corner: e.target.value as CornerType | 'ALL' }))}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1.5 flex-1 focus:outline-none focus:border-rose-500"
          >
            <option value="ALL">全コーナー</option>
            {Object.values(CornerType).map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          
          <select 
            value={filter.status}
            onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value as MessageStatus | 'ALL' }))}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1.5 flex-1 focus:outline-none focus:border-rose-500"
          >
            <option value="ALL">全ステータス</option>
            {Object.values(MessageStatus).map(s => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
        </div>
      </div>

      {/* List Area */}
      <div className="flex-1 overflow-y-auto">
        {filteredMessages.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-sm">
            <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
            条件に一致するメッセージがありません
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {filteredMessages.map((msg) => {
              const CornerIcon = CORNER_CONFIG[msg.corner].icon;
              const SourceIcon = SOURCE_ICONS[msg.source];
              const isSelected = selectedMessageId === msg.id;

              return (
                <div 
                  key={msg.id}
                  onClick={() => onSelectMessage(msg.id)}
                  className={`p-4 cursor-pointer transition-all border-l-4 hover:bg-slate-800 ${
                    isSelected 
                      ? 'bg-slate-800 border-l-rose-500' 
                      : 'border-l-transparent'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${STATUS_COLORS[msg.status]}`}>
                        {STATUS_LABELS[msg.status]}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center">
                        <SourceIcon className="w-3 h-3 mr-1" />
                        {formatDate(msg.receivedAt)}
                      </span>
                    </div>
                  </div>

                  <div className="mb-1 flex items-center space-x-2">
                    <CornerIcon className={`w-3 h-3 ${CORNER_CONFIG[msg.corner].color.replace('bg-', 'text-')}`} />
                    <span className="text-xs font-medium text-slate-400 truncate max-w-[150px]">
                      {msg.corner}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-200 text-sm mb-1 truncate">
                    {msg.radioName || '名無し'}
                  </h3>
                  
                  <p className="text-sm text-slate-400 line-clamp-2 text-xs leading-relaxed">
                    {msg.body}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      <div className="p-2 bg-slate-900 border-t border-slate-800 text-xs text-slate-500 text-center">
        {filteredMessages.length}件のメッセージ
      </div>
    </div>
  );
};

export default MessageList;