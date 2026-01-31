import React from 'react';
import { Flame, ChevronRight, Trophy, Sparkles, BookHeart, Target } from 'lucide-react';
import { User, Tab } from '../types';

interface DashboardProps {
  user: User;
  onNavigate: (tab: Tab) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bonjour";
    if (hour < 18) return "Bonne après-midi";
    return "Bonsoir";
  };

  return (
    <div className="pb-32">
      {/* Immersive Header */}
      <div className="relative bg-[#0f172a] text-white pt-12 pb-24 px-6 rounded-b-[2.5rem] shadow-xl overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-blue-200 text-sm font-medium tracking-wider uppercase mb-1">{getGreeting()}</p>
              <h1 className="text-3xl font-bold font-serif">{user.name}</h1>
            </div>
            <div className="glass-dark px-3 py-1.5 rounded-full flex items-center space-x-2 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
              <Flame className="text-orange-500 fill-orange-500 animate-pulse-glow" size={16} />
              <span className="font-bold text-orange-100 text-sm">{user.streak} Jours</span>
            </div>
          </div>

          {/* Daily Quest Card (Hero) */}
          <div 
            onClick={() => onNavigate('arena')}
            className="glass-dark p-0 rounded-2xl border border-white/10 shadow-2xl overflow-hidden group active:scale-[0.98] transition-transform duration-200 cursor-pointer"
          >
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-0.5">
               <div className="bg-[#0f172a] rounded-t-[14px] p-5 relative overflow-hidden">
                  <div className="absolute right-[-20px] top-[-20px] opacity-10 rotate-12">
                     <Trophy size={100} />
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-blue-500/20">
                      Défi du Jour
                    </span>
                    <span className="text-yellow-400 font-bold text-xs flex items-center">
                      +150 XP <Sparkles size={12} className="ml-1" />
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-1">Le Secret de Marc</h2>
                  <p className="text-slate-400 text-xs mb-4">Évangile selon Saint Marc • Chapitre 4</p>
                  
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mb-1">
                    <div className="bg-blue-500 h-1.5 rounded-full w-2/3 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                  </div>
                  <div className="text-right text-[10px] text-slate-500">Progression globale: 66%</div>
               </div>
               <div className="bg-indigo-600/20 backdrop-blur-md p-3 flex justify-between items-center group-hover:bg-indigo-600/30 transition-colors">
                  <span className="text-xs font-medium text-indigo-200">Commencer l'épreuve</span>
                  <div className="bg-white/10 p-1.5 rounded-full">
                    <ChevronRight size={14} className="text-white" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content (Shifted up) */}
      <div className="px-5 -mt-16 relative z-20 space-y-5">
        
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex flex-col justify-between h-32">
             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-100 to-amber-100 flex items-center justify-center text-amber-600 shadow-inner">
                <Target size={20} />
             </div>
             <div>
                <span className="text-3xl font-black text-slate-800 tracking-tight">{user.xp}</span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide block">Expérience</span>
             </div>
          </div>
          <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex flex-col justify-between h-32">
             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center text-blue-600 shadow-inner">
                <Sparkles size={20} />
             </div>
             <div>
                <span className="text-3xl font-black text-slate-800 tracking-tight">{user.manna}</span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide block">Manne</span>
             </div>
          </div>
        </div>

        {/* Verse of the Day (Teaser) */}
        <div 
          onClick={() => onNavigate('practice')}
          className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden group active:scale-[0.99] transition-transform cursor-pointer"
        >
          <div className="h-2 bg-emerald-500 w-full"></div>
          <div className="p-5">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                <BookHeart size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Parole du Jour</h3>
                <p className="text-[10px] text-slate-400 font-medium uppercase">Inspiration quotidienne</p>
              </div>
            </div>
            <p className="font-serif text-slate-700 italic text-lg leading-relaxed mb-4">
              "Car là où est ton trésor, là aussi sera ton cœur."
            </p>
            <div className="flex justify-between items-center pt-4 border-t border-slate-50">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">Matthieu 6:21</span>
              <span className="text-xs text-slate-400 group-hover:text-emerald-600 transition-colors flex items-center">
                Méditer maintenant <ChevronRight size={14} className="ml-1" />
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;