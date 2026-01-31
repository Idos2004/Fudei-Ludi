import React from 'react';
import { User, UserRank } from '../types';
import { Settings, Award, Flame, Star, History } from 'lucide-react';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="p-4 pb-24 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Mon Profil</h1>
        <button className="p-2 text-slate-400 hover:text-slate-600">
          <Settings size={24} />
        </button>
      </div>

      {/* Identity Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center">
        <div className="relative">
          <img 
            src={user.avatar} 
            alt="Profile" 
            className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-md mb-3" 
          />
          <div className="absolute bottom-2 right-0 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white">
            Niv. 12
          </div>
        </div>
        <h2 className="text-xl font-bold text-slate-800">{user.name}</h2>
        <span className="inline-block bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full mt-1 font-semibold border border-blue-100">
          {user.rank}
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-center space-x-3">
          <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
            <Flame size={20} />
          </div>
          <div>
            <div className="text-lg font-bold text-slate-800">{user.streak}</div>
            <div className="text-xs text-slate-500 font-medium">Jours consécutifs</div>
          </div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 flex items-center space-x-3">
          <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
            <Star size={20} />
          </div>
          <div>
            <div className="text-lg font-bold text-slate-800">{user.xp}</div>
            <div className="text-xs text-slate-500 font-medium">XP Total</div>
          </div>
        </div>
      </div>

      {/* Achievements / History */}
      <div>
        <h3 className="font-bold text-slate-800 mb-3 flex items-center space-x-2">
            <Award size={18} className="text-blue-600" />
            <span>Derniers Succès</span>
        </h3>
        <div className="space-y-3">
            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mr-3">
                    <History size={18} />
                </div>
                <div className="flex-grow">
                    <div className="font-semibold text-sm text-slate-800">Quiz : Les Apôtres</div>
                    <div className="text-xs text-slate-400">Il y a 2 heures</div>
                </div>
                <div className="text-emerald-600 font-bold text-sm">+150 XP</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                    <Award size={18} />
                </div>
                <div className="flex-grow">
                    <div className="font-semibold text-sm text-slate-800">Nouveau Grade</div>
                    <div className="text-xs text-slate-400">Hier</div>
                </div>
                <div className="text-blue-600 font-bold text-sm">Disciple</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;