import React, { useState, useEffect } from 'react';
import { Timer, CheckCircle2, XCircle, ArrowRight, RefreshCcw, Sparkles, Loader2, Zap } from 'lucide-react';
import { QuizQuestion } from '../types';
import { generateDailyQuiz } from '../services/gemini';

const MOCK_QUESTIONS: QuizQuestion[] = [
  { id: 1, question: "Qui a été englouti par un grand poisson ?", options: ["Moïse", "Jonas", "Noé", "Pierre"], correctAnswer: 1 },
  { id: 2, question: "Combien de jours Jésus a-t-il jeûné dans le désert ?", options: ["3 jours", "7 jours", "12 jours", "40 jours"], correctAnswer: 3 },
  { id: 3, question: "Quel est le premier livre de la Bible ?", options: ["Genèse", "Exode", "Psaumes", "Matthieu"], correctAnswer: 0 },
  { id: 4, question: "Qui a trahi Jésus pour 30 pièces d'argent ?", options: ["Pierre", "Jean", "Judas", "Thomas"], correctAnswer: 2 },
  { id: 5, question: "Sur quel mont Moïse a-t-il reçu les 10 commandements ?", options: ["Mont Sinaï", "Mont des Oliviers", "Mont Tabor", "Mont Carmel"], correctAnswer: 0 }
];

const Arena: React.FC = () => {
  const [gameState, setGameState] = useState<'intro' | 'loading' | 'playing' | 'finished'>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>(MOCK_QUESTIONS);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [combo, setCombo] = useState(0);

  useEffect(() => {
    let timer: number;
    if (gameState === 'playing' && !isAnswered && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(-1); // Time out
    }
    return () => clearInterval(timer);
  }, [timeLeft, gameState, isAnswered]);

  const handleStart = async () => {
    setGameState('loading');
    const aiQuestions = await generateDailyQuiz();
    setQuestions(aiQuestions && aiQuestions.length > 0 ? aiQuestions : MOCK_QUESTIONS);
    setScore(0);
    setCombo(0);
    setCurrentQuestionIdx(0);
    resetQuestion();
    setGameState('playing');
  };

  const resetQuestion = () => {
    setTimeLeft(15);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleAnswer = (optionIdx: number) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOption(optionIdx);

    const currentQ = questions[currentQuestionIdx];
    if (optionIdx === currentQ.correctAnswer) {
      const timeBonus = timeLeft * 10;
      const comboBonus = combo * 20;
      setScore((prev) => prev + 100 + timeBonus + comboBonus);
      setCombo((prev) => prev + 1);
    } else {
      setCombo(0);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
      resetQuestion();
    } else {
      setGameState('finished');
    }
  };

  if (gameState === 'intro') {
    return (
      <div className="h-full flex flex-col relative bg-slate-50">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-[#0f172a] rounded-b-[3rem] z-0"></div>
        
        <div className="relative z-10 flex-grow flex flex-col items-center justify-center p-6 text-center pb-24">
          <div className="w-40 h-40 bg-gradient-to-br from-yellow-300 to-orange-500 rounded-3xl rotate-12 flex items-center justify-center mb-10 shadow-2xl border-4 border-white/20 relative group">
            <span className="text-7xl drop-shadow-md -rotate-12">⚔️</span>
            <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-xl animate-pulse-glow"></div>
          </div>
          
          <h2 className="text-4xl font-black text-slate-800 mb-4 mix-blend-overlay">L'Arène</h2>
          <p className="text-slate-500 font-medium mb-12 max-w-xs mx-auto leading-relaxed">
            Prouvez votre connaissance des Écritures. <br/>
            <span className="text-orange-500 font-bold">5 Questions</span> • Rapidité • Précision
          </p>
          
          <button 
            onClick={handleStart}
            className="w-full max-w-xs bg-[#0f172a] text-white font-bold py-5 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center space-x-3 group"
          >
            <Zap className="text-yellow-400 group-hover:animate-pulse" size={24} fill="currentColor" />
            <span className="text-lg">Entrer dans l'Arène</span>
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'loading') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
        <div className="relative">
           <div className="w-20 h-20 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
           <div className="absolute inset-0 flex items-center justify-center">
             <Sparkles size={24} className="text-blue-600 animate-pulse" />
           </div>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mt-8">Invocation du savoir...</h3>
        <p className="text-slate-400 mt-2 text-sm">L'IA prépare vos épreuves spirituelles.</p>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50 pb-24 relative overflow-hidden">
        {/* Confetti effect background simplified */}
        <div className="absolute inset-0 overflow-hidden opacity-50 pointer-events-none">
            <div className="absolute top-10 left-10 w-4 h-4 bg-yellow-400 rounded-full animate-float"></div>
            <div className="absolute top-20 right-20 w-3 h-3 bg-blue-400 rounded animate-float" style={{animationDelay: '1s'}}></div>
            <div className="absolute bottom-40 left-1/2 w-6 h-6 bg-emerald-400 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="w-32 h-32 bg-gradient-to-tr from-yellow-300 to-yellow-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(234,179,8,0.4)] animate-in zoom-in duration-500">
          <span className="text-6xl">🏆</span>
        </div>
        
        <h2 className="text-4xl font-black text-slate-900 mb-2">Victoire !</h2>
        <p className="text-slate-500 mb-10 font-medium">La sagesse est votre récompense.</p>
        
        <div className="glass w-full max-w-xs p-8 rounded-3xl border border-slate-200 shadow-xl mb-8">
          <div className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-2">Score Final</div>
          <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            {score}
          </div>
          <div className="text-xs font-semibold text-emerald-500 mt-2 bg-emerald-50 inline-block px-2 py-1 rounded">
            + {Math.floor(score / 10)} XP gagnés
          </div>
        </div>

        <button 
          onClick={() => setGameState('intro')}
          className="flex items-center justify-center space-x-2 text-slate-600 font-bold hover:text-blue-600 transition-colors bg-white px-6 py-3 rounded-xl shadow-sm border border-slate-200"
        >
          <RefreshCcw size={18} />
          <span>Nouvelle épreuve</span>
        </button>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIdx];
  const progressPercent = ((currentQuestionIdx) / questions.length) * 100;

  return (
    <div className="flex flex-col h-full bg-slate-50 pb-24">
      {/* Game Header */}
      <div className="bg-[#0f172a] text-white p-6 pt-12 rounded-b-3xl shadow-lg z-10">
        <div className="flex justify-between items-center mb-4">
          <div className="flex flex-col">
             <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Question {currentQuestionIdx + 1} / {questions.length}</span>
             <span className="text-xl font-bold font-mono text-yellow-400">{score} pts</span>
          </div>
          <div className="relative w-12 h-12 flex items-center justify-center">
             <svg className="w-full h-full transform -rotate-90">
                <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="none" />
                <circle 
                  cx="24" cy="24" r="20" 
                  stroke={timeLeft < 5 ? '#ef4444' : '#fbbf24'} 
                  strokeWidth="4" 
                  fill="none" 
                  strokeDasharray="125" 
                  strokeDashoffset={125 - (125 * timeLeft) / 15}
                  className="transition-all duration-1000 ease-linear"
                />
             </svg>
             <span className={`absolute text-sm font-bold ${timeLeft < 5 ? 'text-red-400' : 'text-white'}`}>{timeLeft}</span>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
           <div className="h-full bg-blue-500 transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-grow p-6 flex flex-col justify-center">
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
           {combo > 1 && (
             <div className="text-orange-500 font-bold text-xs uppercase tracking-widest mb-2 animate-bounce">
               Combo x{combo} 🔥
             </div>
           )}
           <h3 className="text-2xl font-bold text-slate-800 leading-snug font-serif">
            {currentQ.question}
           </h3>
        </div>

        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            let btnClass = "w-full p-4 rounded-xl text-left border-2 transition-all duration-200 font-medium flex justify-between items-center relative overflow-hidden group ";
            
            if (isAnswered) {
              if (idx === currentQ.correctAnswer) {
                btnClass += "border-emerald-500 bg-emerald-500 text-white shadow-emerald-200";
              } else if (idx === selectedOption) {
                btnClass += "border-red-500 bg-red-500 text-white shadow-red-200";
              } else {
                btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
              }
            } else {
              btnClass += "border-white bg-white shadow-sm hover:border-blue-400 hover:shadow-md text-slate-700 active:scale-[0.98]";
            }

            return (
              <button 
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
                className={btnClass}
              >
                <span className="z-10 relative">{option}</span>
                {isAnswered && idx === currentQ.correctAnswer && <CheckCircle2 size={20} className="text-white z-10" />}
                {isAnswered && idx === selectedOption && idx !== currentQ.correctAnswer && <XCircle size={20} className="text-white z-10" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Action */}
      <div className="p-6 pt-0 h-24">
        {isAnswered && (
          <button 
            onClick={nextQuestion}
            className="w-full bg-[#0f172a] text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 shadow-xl animate-in slide-in-from-bottom-10 active:scale-95 transition-transform"
          >
            <span>{currentQuestionIdx < questions.length - 1 ? 'Question Suivante' : 'Terminer le Combat'}</span>
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Arena;