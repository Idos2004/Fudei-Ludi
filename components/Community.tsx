import React from 'react';
import { LeaderboardEntry } from '../types';

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'Marie L.', xp: 12450, avatar: 'https://picsum.photos/100/100?random=1', rank: 1 },
  { id: '2', name: 'Thomas B.', xp: 11200, avatar: 'https://picsum.photos/100/100?random=2', rank: 2 },
  { id: '3', name: 'Sarah J.', xp: 10890, avatar: 'https://picsum.photos/100/100?random=3', rank: 3 },
  { id: '4', name: 'Vous', xp: 8500, avatar: 'https://picsum.photos/100/100?random=4', rank: 42 },
  { id: '5', name: 'Pierre P.', xp: 8400, avatar: 'https://picsum.photos/100/100?random=5', rank: 43 },
];

const Community: React.FC = () => {
  return (
    <div className="p-4 pb-24 space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Communauté</h1>
        <p className="text-slate-500 text-sm">Une émulation bienveillante.</p>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-slate-200 rounded-xl mb-6">
        <button className="flex-1 py-2 bg-white rounded-lg shadow-sm text-sm font-bold text-slate-800">Mondial</button>
        <button className="flex-1 py-2 text-slate-500 text-sm font-medium hover:text-slate-700">Paroisse</button>
        <button className="flex-1 py-2 text-slate-500 text-sm font-medium hover:text-slate-700">Amis</button>
      </div>

      {/* Top 3 Podium (Simplified visual) */}
      <div className="flex justify-center items-end space-x-4 mb-8 h-40">
        {/* Second Place */}
        <div className="flex flex-col items-center">
          <img src={MOCK_LEADERBOARD[1].avatar} className="w-12 h-12 rounded-full border-2 border-slate-300 mb-2" alt="" />
          <div className="w-20 h-24 bg-blue-100 rounded-t-lg flex flex-col justify-end items-center pb-2">
            <span className="font-bold text-blue-800">2</span>
            <span className="text-[10px] text-blue-600 font-semibold">{MOCK_LEADERBOARD[1].xp}</span>
          </div>
        </div>
        {/* First Place */}
        <div className="flex flex-col items-center z-10">
           <div className="text-yellow-500 mb-1">👑</div>
           <img src={MOCK_LEADERBOARD[0].avatar} className="w-16 h-16 rounded-full border-4 border-yellow-400 mb-2 shadow-md" alt="" />
           <div className="w-24 h-32 bg-yellow-100 rounded-t-lg flex flex-col justify-end items-center pb-4 shadow-lg">
            <span className="font-bold text-yellow-800 text-xl">1</span>
            <span className="text-xs text-yellow-700 font-semibold">{MOCK_LEADERBOARD[0].xp} XP</span>
          </div>
        </div>
        {/* Third Place */}
        <div className="flex flex-col items-center">
          <img src={MOCK_LEADERBOARD[2].avatar} className="w-12 h-12 rounded-full border-2 border-orange-300 mb-2" alt="" />
          <div className="w-20 h-20 bg-orange-100 rounded-t-lg flex flex-col justify-end items-center pb-2">
            <span className="font-bold text-orange-800">3</span>
            <span className="text-[10px] text-orange-600 font-semibold">{MOCK_LEADERBOARD[2].xp}</span>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-2">
        {MOCK_LEADERBOARD.slice(3).map((entry) => (
          <div 
            key={entry.id} 
            className={`flex items-center p-3 rounded-xl border ${entry.id === '4' ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-100'}`}
          >
            <span className="w-8 font-bold text-slate-400 text-sm">{entry.rank}</span>
            <img src={entry.avatar} className="w-10 h-10 rounded-full mr-3" alt="" />
            <div className="flex-grow">
              <span className={`font-bold block ${entry.id === '4' ? 'text-blue-900' : 'text-slate-700'}`}>{entry.name}</span>
            </div>
            <span className="font-semibold text-slate-500 text-sm">{entry.xp} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;