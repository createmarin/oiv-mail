import React from 'react';
import { 
  LayoutList, 
  GraduationCap, 
  Settings, 
  LogOut,
  Radio
} from 'lucide-react';

interface SidebarProps {
  activeTab: 'MESSAGES' | 'RANKING';
  setActiveTab: (tab: 'MESSAGES' | 'RANKING') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
        <div className="bg-rose-600 p-2 rounded-lg">
          <Radio className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-wider text-slate-100">OnAir Connect</h1>
          <p className="text-xs text-slate-400">Message Manager v1.0</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        <button
          onClick={() => setActiveTab('MESSAGES')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'MESSAGES' 
              ? 'bg-rose-600/10 text-rose-500 border border-rose-600/20' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <LayoutList className="w-5 h-5" />
          <span className="font-medium">メッセージ一覧</span>
        </button>

        <button
          onClick={() => setActiveTab('RANKING')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeTab === 'RANKING'
              ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <GraduationCap className="w-5 h-5" />
          <span className="font-medium">お笑い科・先生ポイント</span>
        </button>
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <button className="w-full flex items-center space-x-3 px-4 py-2 text-slate-500 hover:text-slate-300 transition-colors">
          <Settings className="w-5 h-5" />
          <span className="text-sm">設定</span>
        </button>
        <button className="w-full flex items-center space-x-3 px-4 py-2 text-slate-500 hover:text-red-400 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="text-sm">ログアウト</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;