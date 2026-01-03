import React, { useState } from 'react';
import { Message } from '../types';
import { X, Eye, EyeOff, Type, ZoomIn, ZoomOut, Eraser } from 'lucide-react';

interface BroadcastViewProps {
  message: Message;
  onClose: () => void;
}

const BroadcastView: React.FC<BroadcastViewProps> = ({ message, onClose }) => {
  const [showName, setShowName] = useState(true);
  const [fontSize, setFontSize] = useState(2); // 1: sm, 2: md, 3: lg
  const [maskedIndices, setMaskedIndices] = useState<Set<number>>(new Set());
  const [isMaskMode, setIsMaskMode] = useState(false);

  const fontSizes = ['text-3xl', 'text-5xl', 'text-7xl'];
  const leading = ['leading-relaxed', 'leading-normal', 'leading-tight'];

  // Simple masking logic: split text by chars, allow clicking to toggle mask
  const chars = message.body.split('');

  const toggleMask = (index: number) => {
    if (!isMaskMode) return;
    const newMasked = new Set(maskedIndices);
    if (newMasked.has(index)) {
      newMasked.delete(index);
    } else {
      newMasked.add(index);
    }
    setMaskedIndices(newMasked);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Control Panel (Operator View - Hidden on actual projection if separate window, but sticky here) */}
      <div className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center space-x-6">
          <span className="text-rose-500 font-bold uppercase tracking-widest text-sm border border-rose-500 px-2 py-1 rounded">
            ON AIR MODE
          </span>
          <div className="h-6 w-px bg-slate-700" />
          
          {/* Toggle Name */}
          <button 
            onClick={() => setShowName(!showName)}
            className={`flex items-center space-x-2 text-sm ${showName ? 'text-green-400' : 'text-slate-500'}`}
          >
            {showName ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>名前表示</span>
          </button>

          {/* Font Size */}
          <div className="flex items-center space-x-2 bg-slate-800 rounded-lg p-1">
            <button onClick={() => setFontSize(Math.max(0, fontSize - 1))} className="p-1 hover:bg-slate-700 rounded text-slate-300">
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-400 w-8 text-center"><Type className="w-3 h-3 inline mr-1"/>{fontSize + 1}</span>
            <button onClick={() => setFontSize(Math.min(2, fontSize + 1))} className="p-1 hover:bg-slate-700 rounded text-slate-300">
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Mask Mode */}
          <button 
             onClick={() => setIsMaskMode(!isMaskMode)}
             className={`flex items-center space-x-2 px-3 py-1.5 rounded text-sm transition-colors ${isMaskMode ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'}`}
          >
            <Eraser className="w-4 h-4" />
            <span>伏字モード: {isMaskMode ? 'ON (クリックで隠す)' : 'OFF'}</span>
          </button>
        </div>

        <button 
          onClick={onClose}
          className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Broadcast Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-12 overflow-y-auto">
        <div className="max-w-[90vw] w-full text-center space-y-12">
          
          {/* Header/Corner Name (Optional decoration) */}
          <div className="inline-block px-6 py-2 bg-slate-800/50 rounded-full text-slate-400 text-2xl font-medium tracking-wider mb-8">
            {message.corner}
          </div>

          {/* Body */}
          <div className={`font-medium text-white ${fontSizes[fontSize]} ${leading[fontSize]} font-serif whitespace-pre-wrap`}>
            {chars.map((char, idx) => (
              <span 
                key={idx} 
                onClick={() => toggleMask(idx)}
                className={`
                  ${isMaskMode ? 'cursor-pointer hover:bg-slate-800' : ''}
                  ${maskedIndices.has(idx) ? 'bg-white text-transparent select-none rounded-sm' : ''}
                `}
              >
                {char}
              </span>
            ))}
          </div>

          {/* Footer / Name */}
          <div className={`transition-opacity duration-500 ${showName ? 'opacity-100' : 'opacity-0'}`}>
            <div className="inline-block border-t-2 border-rose-500 pt-6 px-12">
              <p className="text-2xl text-slate-400 mb-2">ラジオネーム</p>
              <p className="text-6xl font-bold text-rose-400">{message.radioName}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BroadcastView;