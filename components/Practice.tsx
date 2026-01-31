import React, { useState } from 'react';
import { BookOpen, Mic2, PenTool, Sparkles, Loader2 } from 'lucide-react';
import { getVerseInsight } from '../services/gemini';

const Practice: React.FC = () => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const verse = "Car là où est ton trésor, là aussi sera ton cœur. - Matthieu 6:21";

  const handleGetInsight = async () => {
    setLoading(true);
    const text = await getVerseInsight(verse);
    setInsight(text);
    setLoading(false);
  };

  const tasks = [
    { icon: BookOpen, title: "Lecture Guidée", subtitle: "Évangile selon Saint Marc", done: true },
    { icon: Mic2, title: "Verset Mémorable", subtitle: "Réciter Matthieu 6:21", done: false },
    { icon: PenTool, title: "Journal de Prière", subtitle: "3 intentions aujourd'hui", done: false },
  ];

  return (
    <div className="p-4 space-y-6 pb-24">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Pratique Quotidienne</h1>
      
      {/* Daily Verse Card with AI */}
      <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
        <div className="bg-emerald-600 p-6 text-white">
          <h3 className="font-bold text-emerald-100 text-xs uppercase tracking-wider mb-2">Verset du jour</h3>
          <p className="text-xl font-serif font-medium leading-relaxed">
            "{verse}"
          </p>
        </div>
        <div className="p-4">
          {!insight && !loading && (
            <button 
              onClick={handleGetInsight}
              className="w-full py-3 rounded-xl border border-emerald-200 text-emerald-700 font-semibold bg-emerald-50 flex items-center justify-center space-x-2 hover:bg-emerald-100 transition-colors"
            >
              <Sparkles size={18} />
              <span>Méditer avec l'IA</span>
            </button>
          )}

          {loading && (
            <div className="flex justify-center py-4 text-emerald-600">
              <Loader2 className="animate-spin" />
            </div>
          )}

          {insight && (
            <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 leading-relaxed border border-slate-100 animate-in fade-in">
              <div className="flex items-center space-x-2 mb-2 text-emerald-600 font-bold text-xs uppercase">
                <Sparkles size={12} />
                <span>Insight Spirituel</span>
              </div>
              {insight}
            </div>
          )}
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-3">
        {tasks.map((task, idx) => (
          <div key={idx} className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className={`p-3 rounded-full mr-4 ${task.done ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
              <task.icon size={20} />
            </div>
            <div className="flex-grow">
              <h4 className={`font-semibold ${task.done ? 'text-slate-800' : 'text-slate-500'}`}>{task.title}</h4>
              <p className="text-xs text-slate-400">{task.subtitle}</p>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${task.done ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
              {task.done && <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Practice;