import React, { useState } from 'react';
import { BookOpen, Mic2, PenTool, Sparkles, Loader2, Share2, Bookmark } from 'lucide-react';
import { getVerseInsight } from '../services/gemini';

const Practice: React.FC = () => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const verse = "Car là où est ton trésor, là aussi sera ton cœur. - Matthieu 6:21";

  const handleGetInsight = async () => {
    setLoading(true);
    // Smooth scroll to insight area preparation
    setInsight(null);
    const text = await getVerseInsight(verse);
    setInsight(text);
    setLoading(false);
  };

  const tasks = [
    { icon: BookOpen, title: "Lecture Guidée", subtitle: "Évangile selon Saint Marc", done: true, time: "10 min" },
    { icon: Mic2, title: "Verset Mémorable", subtitle: "Réciter Matthieu 6:21", done: false, time: "2 min" },
    { icon: PenTool, title: "Journal de Prière", subtitle: "3 intentions aujourd'hui", done: false, time: "5 min" },
  ];

  return (
    <div className="pb-32 bg-[#f8fafc] min-h-screen">
      {/* Header Image/Gradient */}
      <div className="h-48 bg-gradient-to-br from-emerald-800 to-teal-900 relative">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-[#f8fafc] to-transparent">
            <h1 className="text-3xl font-bold text-slate-900 pt-10">Sanctuaire</h1>
            <p className="text-slate-600">Votre pratique quotidienne</p>
         </div>
      </div>
      
      <div className="px-6 -mt-4 space-y-8">
        
        {/* Daily Verse Card Card - The "Paper" feel */}
        <div className="bg-[#fffdf5] rounded-xl shadow-xl border border-stone-200 overflow-hidden relative">
          <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
          
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <span className="text-xs font-bold tracking-widest text-emerald-600 uppercase">Verset du Jour</span>
              <div className="flex space-x-3 text-stone-400">
                <Bookmark size={18} className="hover:text-emerald-600 cursor-pointer transition-colors" />
                <Share2 size={18} className="hover:text-emerald-600 cursor-pointer transition-colors" />
              </div>
            </div>

            <p className="text-2xl font-serif text-stone-800 leading-relaxed text-center mb-6">
              "{verse}"
            </p>

            <div className="flex justify-center">
              <div className="w-16 h-1 bg-emerald-100 rounded-full"></div>
            </div>
          </div>

          {/* AI Insight Section */}
          <div className="bg-stone-50 p-6 border-t border-stone-100">
            {!insight && !loading && (
              <button 
                onClick={handleGetInsight}
                className="w-full py-4 rounded-xl border border-emerald-200 text-emerald-800 font-semibold bg-emerald-50/50 flex items-center justify-center space-x-2 hover:bg-emerald-100 transition-all group"
              >
                <Sparkles size={18} className="group-hover:animate-pulse" />
                <span>Révéler la sagesse (IA)</span>
              </button>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center py-6 text-emerald-600 space-y-3">
                <Loader2 className="animate-spin w-8 h-8" />
                <span className="text-xs font-medium uppercase tracking-wider animate-pulse">Méditation en cours...</span>
              </div>
            )}

            {insight && (
              <div className="animate-fade-in relative">
                <div className="absolute -left-3 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-300 to-transparent rounded-full"></div>
                <div className="pl-4">
                  <div className="flex items-center space-x-2 mb-3 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                    <Sparkles size={14} />
                    <span>Éclairage Spirituel</span>
                  </div>
                  <p className="text-stone-600 text-sm leading-7 font-medium">
                    {insight}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Daily Tasks List */}
        <div>
          <h3 className="font-bold text-slate-900 mb-4 px-1">Rituel du jour</h3>
          <div className="space-y-3">
            {tasks.map((task, idx) => (
              <div 
                key={idx} 
                className={`group flex items-center p-4 rounded-2xl border transition-all duration-300 ${
                  task.done 
                    ? 'bg-white border-emerald-100 shadow-sm opacity-60' 
                    : 'bg-white border-slate-100 shadow-md hover:border-blue-200 hover:translate-x-1'
                }`}
              >
                <div className={`p-3 rounded-xl mr-4 transition-colors ${
                  task.done ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-50 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600'
                }`}>
                  <task.icon size={20} />
                </div>
                <div className="flex-grow">
                  <h4 className={`font-bold text-sm ${task.done ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                    {task.title}
                  </h4>
                  <p className="text-xs text-slate-400">{task.subtitle}</p>
                </div>
                <div className="flex flex-col items-end space-y-1">
                   <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{task.time}</span>
                   <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                     task.done ? 'border-emerald-500 bg-emerald-500 scale-110' : 'border-slate-200'
                   }`}>
                     {task.done && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Practice;