import React, { useState, useEffect, useCallback } from 'react';
import { Message, UserPoint, CornerType, MessageStatus, FilterState } from './types';
import { INITIAL_MESSAGES } from './services/mockData';
import Sidebar from './components/Sidebar';
import MessageList from './components/MessageList';
import MessageDetail from './components/MessageDetail';
import BroadcastView from './components/BroadcastView';
import OwaraiKaRanking from './components/OwaraiKaRanking';

const App: React.FC = () => {
  // --- State ---
  const [activeTab, setActiveTab] = useState<'MESSAGES' | 'RANKING'>('MESSAGES');
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [isBroadcastMode, setIsBroadcastMode] = useState(false);
  const [points, setPoints] = useState<UserPoint[]>([]);
  
  const [filter, setFilter] = useState<FilterState>({
    corner: 'ALL',
    status: 'ALL',
    searchQuery: '',
  });

  // --- Init ---
  useEffect(() => {
    // Load mock data
    setMessages(INITIAL_MESSAGES);

    // Calculate initial points from mock data (just for demo purposes)
    const initialPoints: Record<string, number> = {};
    INITIAL_MESSAGES.forEach(msg => {
      if (msg.corner === CornerType.OWARAI_KA && msg.status === MessageStatus.ADOPTED) {
        initialPoints[msg.radioName] = (initialPoints[msg.radioName] || 0) + 1;
      }
    });

    const pointList: UserPoint[] = Object.entries(initialPoints).map(([name, pt]) => ({
      radioName: name,
      totalPoints: pt,
      history: []
    }));
    setPoints(pointList);
  }, []);

  // --- Handlers ---

  const handleSelectMessage = (id: string) => {
    setSelectedMessageId(id);
  };

  const handleUpdateStatus = useCallback((id: string, newStatus: MessageStatus) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id !== id) return msg;

      // Special Logic: If Owarai-ka message becomes ADOPTED, add point automatically?
      // For this app, let's keep it manual or separate logic to avoid accidental points.
      // But we can trigger a toast or log.
      
      return { ...msg, status: newStatus };
    }));
  }, []);

  const handleUpdateSummary = useCallback((id: string, summary: string) => {
    setMessages(prev => prev.map(msg => msg.id === id ? { ...msg, aiSummary: summary } : msg));
  }, []);

  const handleAdjustPoints = useCallback((radioName: string, amount: number) => {
    setPoints(prev => {
      const exists = prev.find(p => p.radioName === radioName);
      if (exists) {
        return prev.map(p => p.radioName === radioName ? { ...p, totalPoints: p.totalPoints + amount } : p);
      } else {
        // Create new user entry if adding points to someone new
        if (amount > 0) {
          return [...prev, { radioName, totalPoints: amount, history: [] }];
        }
        return prev;
      }
    });
  }, []);

  const selectedMessage = messages.find(m => m.id === selectedMessageId) || null;

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {activeTab === 'MESSAGES' ? (
          <>
            <MessageList 
              messages={messages} 
              selectedMessageId={selectedMessageId}
              onSelectMessage={handleSelectMessage}
              filter={filter}
              setFilter={setFilter}
            />
            <MessageDetail 
              message={selectedMessage}
              onUpdateStatus={handleUpdateStatus}
              onOpenBroadcast={() => setIsBroadcastMode(true)}
              onUpdateSummary={handleUpdateSummary}
            />
          </>
        ) : (
          <OwaraiKaRanking 
            points={points}
            onAdjustPoints={handleAdjustPoints}
          />
        )}
      </div>

      {/* Broadcast Modal Overlay */}
      {isBroadcastMode && selectedMessage && (
        <BroadcastView 
          message={selectedMessage}
          onClose={() => setIsBroadcastMode(false)}
        />
      )}
    </div>
  );
};

export default App;