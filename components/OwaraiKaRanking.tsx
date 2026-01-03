import React, { useMemo } from 'react';
import { UserPoint, Message } from '../types';
import { Trophy, PlusCircle, MinusCircle, History, TrendingUp } from 'lucide-react';

interface OwaraiKaRankingProps {
  points: UserPoint[];
  onAdjustPoints: (radioName: string, amount: number) => void;
}

const OwaraiKaRanking: React.FC<OwaraiKaRankingProps> = ({ points, onAdjustPoints }) => {
  
  // Sort by points desc
  const sortedPoints = useMemo(() => {
    return [...points].sort((a, b) => b.totalPoints - a.totalPoints);
  }, [points]);

  return (
    <div className="flex-1 bg-slate-950 p-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8 flex items-end justify-between border-b border-slate-800 pb-6">
          <div>
            <h2 className="text-3xl font-bold text-yellow-500 flex items-center mb-2">
              <Trophy className="w-8 h-8 mr-3" />
              初星学園お笑い科
            </h2>
            <p className="text-slate-400">「先生ポイント」ランキング（現行クール）</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500 mb-1">Top Candidate</div>
            <div className="text-xl font-bold text-white">
              {sortedPoints[0]?.radioName || '---'} 
              <span className="text-yellow-500 text-sm ml-2">★ 一番星候補</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Ranking Table */}
          <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-xl">
            <table className="w-full text-left">
              <thead className="bg-slate-950 text-slate-400 uppercase text-xs font-semibold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4 text-center">Points</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {sortedPoints.map((user, index) => {
                  let rankColor = "text-slate-400";
                  if (index === 0) rankColor = "text-yellow-400";
                  if (index === 1) rankColor = "text-slate-300";
                  if (index === 2) rankColor = "text-amber-600";

                  return (
                    <tr key={user.radioName} className="hover:bg-slate-800/50 transition-colors">
                      <td className={`px-6 py-4 font-mono text-xl font-bold ${rankColor}`}>
                        #{index + 1}
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-200 text-lg">
                        {user.radioName}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-block bg-slate-950 border border-slate-800 rounded px-3 py-1 text-xl font-mono text-yellow-500">
                          {user.totalPoints}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                           <button 
                            onClick={() => onAdjustPoints(user.radioName, -1)}
                            className="p-1 hover:bg-rose-900/30 text-slate-500 hover:text-rose-500 rounded transition-colors"
                          >
                            <MinusCircle className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => onAdjustPoints(user.radioName, 1)}
                            className="p-1 hover:bg-emerald-900/30 text-slate-500 hover:text-emerald-500 rounded transition-colors"
                          >
                            <PlusCircle className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {sortedPoints.length === 0 && (
              <div className="p-8 text-center text-slate-500">データがありません</div>
            )}
          </div>

          {/* Stats / Info */}
          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <h3 className="text-slate-400 font-bold mb-4 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2" />
                集計ルール
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start">
                  <span className="bg-slate-800 p-1 rounded mr-2 text-xs">期間</span>
                  3ヶ月（1クール）ごとにリセット
                </li>
                <li className="flex items-start">
                  <span className="bg-slate-800 p-1 rounded mr-2 text-xs">加算</span>
                  採用: 1pt / MVP: 3pt (手動加算)
                </li>
                <li className="flex items-start">
                  <span className="bg-slate-800 p-1 rounded mr-2 text-xs">特典</span>
                  上位者は「一番星」としてスタジオ招待
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <h3 className="text-slate-400 font-bold mb-4 flex items-center">
                <History className="w-4 h-4 mr-2" />
                最近の変動
              </h3>
              <div className="space-y-4">
                 {/* Mock history visualizer */}
                 {[...sortedPoints].slice(0, 3).map(u => (
                   <div key={u.radioName} className="text-xs">
                     <div className="flex justify-between mb-1">
                       <span className="text-slate-300">{u.radioName}</span>
                       <span className="text-emerald-400">+1pt</span>
                     </div>
                     <div className="text-slate-600">昨日 (採用)</div>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwaraiKaRanking;