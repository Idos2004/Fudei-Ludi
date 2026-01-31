import React from 'react';
import { Flame, ChevronRight, Trophy, BookHeart } from 'lucide-react';
import { User, Tab } from '../types';

interface DashboardProps {
  user: User;
  onNavigate: (tab: Tab) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bonjour, {user.name}</h1>
          <p className="text-slate-500">Que la paix soit avec vous.</p>
        </div>
        <div className="flex items-center space-x-2 bg-orange-100 px-3 py-1.5 rounded-full border border-orange-200">
          <Flame className="text-orange-500" size={18} fill="currentColor" />
          <span className="font-bold text-orange-700">{user.streak} Jours</span>
        </div>
      </div>

      {/* Hero Card: Daily Challenge */}
      <div 
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-xl shadow-blue-200 cursor-pointer transition-transform active:scale-95"
        onClick={() => onNavigate('arena')}
      >
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-yellow-400 opacity-10 rounded-full blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <span className="bg-blue-500/50 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold uppercase tracking-wider border border-blue-400/30">
              L'Arène du Jour
            </span>
            <Trophy className="text-yellow-300" size={24} />
          </div>
          <h2 className="text-2xl font-bold mb-2">Le Défi des Évangiles</h2>
          <p className="text-blue-100 text-sm mb-6 max-w-[80%]">
            Testez vos connaissances sur l'Évangile de Marc. 15 questions, 3 minutes.
          </p>
          <button className="bg-white text-blue-700 px-5 py-2.5 rounded-xl font-bold text-sm flex items-center shadow-lg hover:bg-blue-50 transition-colors">
            Relever le défi
            <ChevronRight size={16} className="ml-1" />
          </button>
        </div>
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
            <span className="font-bold text-lg">XP</span>
          </div>
          <div className="text-center">
            <span className="block text-2xl font-bold text-slate-800">{user.xp}</span>
            <span className="text-xs text-slate-500 font-medium">Points d'Expérience</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <span className="font-bold text-lg">☧</span>
          </div>
          <div className="text-center">
            <span className="block text-2xl font-bold text-slate-800">{user.manna}</span>
            <span className="text-xs text-slate-500 font-medium">Manne Céleste</span>
          </div>
        </div>
      </div>

      {/* Daily Verse Teaser */}
      <div 
        className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 cursor-pointer"
        onClick={() => onNavigate('practice')}
      >
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
            <BookHeart size={20} />
          </div>
          <h3 className="font-bold text-slate-800">Parole du Jour</h3>
        </div>
        <p className="text-slate-600 italic text-sm border-l-4 border-emerald-200 pl-3 py-1">
          "Car là où est ton trésor, là aussi sera ton cœur."
        </p>
        <div className="mt-3 text-right">
          <span className="text-xs font-semibold text-emerald-600">Matthieu 6:21 &rarr;</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;