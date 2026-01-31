import React, { useState, useEffect } from 'react';
import { Timer, CheckCircle2, XCircle, ArrowRight, RefreshCcw, Sparkles, Loader2 } from 'lucide-react';
import { QuizQuestion } from '../types';
import { generateDailyQuiz } from '../services/gemini';

// Fallback Data
const MOCK_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Qui a été englouti par un grand poisson ?",
    options: ["Moïse", "Jonas", "Noé", "Pierre"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Combien de jours Jésus a-t-il jeûné dans le désert ?",
    options: ["3 jours", "7 jours", "12 jours", "40 jours"],
    correctAnswer: 3
  },
  {
    id: 3,
    question: "Quel est le premier livre de la Bible ?",
    options: ["Genèse", "Exode", "Psaumes", "Matthieu"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "Qui a trahi Jésus pour 30 pièces d'argent ?",
    options: ["Pierre", "Jean", "Judas", "Thomas"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Sur quel mont Moïse a-t-il reçu les 10 commandements ?",
    options: ["Mont Sinaï", "Mont des Oliviers", "Mont Tabor", "Mont Carmel"],
    correctAnswer: 0
  }
];

const Arena: React.FC = () => {
  const [gameState, setGameState] = useState<'intro' | 'loading' | 'playing' | 'finished'>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>(MOCK_QUESTIONS);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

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
    
    // Tentative de génération via IA
    const aiQuestions = await generateDailyQuiz();
    
    if (aiQuestions && aiQuestions.length > 0) {
      setQuestions(aiQuestions);
    } else {
      setQuestions(MOCK_QUESTIONS); // Fallback si pas de clé API ou erreur
    }

    setScore(0);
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
      // Base score + time bonus
      setScore((prev) => prev + 100 + (timeLeft * 10));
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
      <div className="h-full flex flex-col items-center justify-center p-6 text-center pb-24">
        <div className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center mb-8 shadow-inner relative group">
          <span className="text-6xl z-10">⚔️</span>
          <div className="absolute inset-0 bg-yellow-200 rounded-full opacity-0 group-hover:opacity-20 animate-ping"></div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">L'Arène</h2>
        <p className="text-slate-600 mb-8 max-w-xs mx-auto">
          Défiez vos connaissances. Chaque jour, un nouveau combat spirituel généré par l'IA.
        </p>
        <button 
          onClick={handleStart}
          className="w-full max-w-xs bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-blue-700 transition-all transform active:scale-95 flex items-center justify-center space-x-2"
        >
          <Sparkles size={20} className="text-yellow-300" />
          <span>Générer un Combat</span>
        </button>
      </div>
    );
  }

  if (gameState === 'loading') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center pb-24">
        <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-6" />
        <h3 className="text-xl font-semibold text-slate-800">Préparation de l'épreuve...</h3>
        <p className="text-slate-500 mt-2">L'IA rédige vos questions.</p>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center pb-24">
        <div className="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <span className="text-6xl">🏆</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Victoire !</h2>
        <p className="text-slate-500 mb-6">Votre foi grandit chaque jour.</p>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 w-full max-w-xs mb-8">
          <div className="text-sm text-slate-400 uppercase font-semibold tracking-wider mb-1">Score Final</div>
          <div className="text-4xl font-black text-blue-600">{score} XP</div>
        </div>

        <button 
          onClick={() => setGameState('intro')}
          className="flex items-center justify-center space-x-2 text-slate-600 font-semibold hover:text-blue-600"
        >
          <RefreshCcw size={20} />
          <span>Retour à l'Arène</span>
        </button>
      </div>
    );
  }

  const currentQ = questions[currentQuestionIdx];

  return (
    <div className="flex flex-col h-full p-6 pb-24 max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="text-sm font-semibold text-slate-400">
          Question {currentQuestionIdx + 1}/{questions.length}
        </div>
        <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1 rounded-full">
          <Timer size={16} className={timeLeft < 5 ? 'text-red-500' : 'text-slate-600'} />
          <span className={`font-mono font-bold ${timeLeft < 5 ? 'text-red-500' : 'text-slate-700'}`}>
            00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
          </span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-grow animate-in fade-in slide-in-from-right-4 duration-300">
        <h3 className="text-xl font-bold text-slate-800 mb-8 leading-relaxed">
          {currentQ.question}
        </h3>

        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            let btnClass = "w-full p-4 rounded-xl text-left border-2 transition-all font-medium flex justify-between items-center ";
            
            if (isAnswered) {
              if (idx === currentQ.correctAnswer) {
                btnClass += "border-emerald-500 bg-emerald-50 text-emerald-800";
              } else if (idx === selectedOption) {
                btnClass += "border-red-500 bg-red-50 text-red-800";
              } else {
                btnClass += "border-slate-100 text-slate-400 opacity-50";
              }
            } else {
              btnClass += "border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 shadow-sm";
            }

            return (
              <button 
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
                className={btnClass}
              >
                <span>{option}</span>
                {isAnswered && idx === currentQ.correctAnswer && <CheckCircle2 size={20} className="text-emerald-500" />}
                {isAnswered && idx === selectedOption && idx !== currentQ.correctAnswer && <XCircle size={20} className="text-red-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Next Button */}
      {isAnswered && (
        <button 
          onClick={nextQuestion}
          className="mt-6 w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-800 transition-colors animate-in fade-in slide-in-from-bottom-4"
        >
          <span>{currentQuestionIdx < questions.length - 1 ? 'Suivant' : 'Terminer'}</span>
          <ArrowRight size={18} />
        </button>
      )}
    </div>
  );
};

export default Arena;