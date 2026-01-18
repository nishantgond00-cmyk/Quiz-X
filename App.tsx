
import React, { useState, useEffect } from 'react';
import { Subject, AppState, Question } from './types';
import { SUBJECT_CONFIGS, generateQuestions } from './constants';
import { storageService } from './services/storageService';
import { Logo } from './components/Logo';

const App: React.FC = () => {
  const [view, setView] = useState<AppState>('HOME');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [streak, setStreak] = useState(0);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const installApp = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(() => setDeferredPrompt(null));
    } else {
      alert("Installation is only available in Chrome/Edge on Mobile/Desktop.");
    }
  };

  const selectSubject = (sub: Subject) => {
    setSelectedSubject(sub);
    setView('LEVEL_SELECT');
  };

  const startLevel = (level: number) => {
    if (!selectedSubject) return;
    if (!storageService.isLevelUnlocked(selectedSubject, level)) {
      return;
    }
    setSelectedLevel(level);
    const qs = generateQuestions(selectedSubject, level);
    setQuestions(qs);
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsAnswered(false);
    setSelectedOption(null);
    setView('QUIZ');
  };

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    const isCorrect = index === questions[currentQuestionIndex].correctAnswerIndex;
    
    if (isCorrect) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
    } else {
      setStreak(0);
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]); 
      }
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(i => i + 1);
        setIsAnswered(false);
        setSelectedOption(null);
      } else {
        const finalScore = isCorrect ? score + 1 : score;
        storageService.saveProgress(selectedSubject!, selectedLevel, finalScore);
        setView('SUMMARY');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-black selection:text-white">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <div className="cursor-pointer" onClick={() => setView('HOME')}>
          <Logo />
        </div>
        <div className="flex items-center gap-3">
          {deferredPrompt && (
            <button 
              onClick={installApp}
              className="hidden md:block bg-black text-white px-3 py-1.5 rounded-full text-xs font-black"
            >
              INSTALL APP
            </button>
          )}
          <div className="flex items-center bg-gray-100 px-4 py-1.5 rounded-full text-sm font-bold border border-gray-200">
            🔥 {streak}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-8">
        {view === 'HOME' && <HomeView onStart={() => setView('LEVEL_SELECT')} onSelectSubject={selectSubject} onInstall={installApp} showInstall={!!deferredPrompt} />}
        {view === 'LEVEL_SELECT' && selectedSubject && (
          <LevelSelectView 
            subject={selectedSubject} 
            onSelectLevel={startLevel} 
            onBack={() => setView('HOME')} 
          />
        )}
        {view === 'QUIZ' && questions.length > 0 && (
          <QuizView 
            question={questions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            onOptionClick={handleOptionClick}
            isAnswered={isAnswered}
            selectedOption={selectedOption}
          />
        )}
        {view === 'SUMMARY' && (
          <SummaryView 
            score={score} 
            total={questions.length} 
            subject={selectedSubject!}
            level={selectedLevel}
            onRetry={() => startLevel(selectedLevel)}
            onNext={() => {
              if (selectedLevel < 50) startLevel(selectedLevel + 1);
              else setView('LEVEL_SELECT');
            }}
            onExit={() => setView('LEVEL_SELECT')}
          />
        )}
      </main>

      <footer className="py-8 text-center bg-gray-50 border-t border-gray-100">
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Designed for Mastery</p>
        <p className="text-black text-sm font-black">QUIZ X • OFFLINE EDITION</p>
      </footer>
    </div>
  );
};

const HomeView: React.FC<{ onStart: () => void; onSelectSubject: (s: Subject) => void; onInstall: () => void; showInstall: boolean }> = ({ onStart, onSelectSubject, onInstall, showInstall }) => (
  <div className="space-y-16 animate-in fade-in slide-in-from-bottom-6 duration-1000">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-zinc-100 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Ready for SSC & Exams
        </div>
        <h1 className="text-7xl md:text-8xl font-black text-black tracking-tighter leading-[0.85]">
          Crack Every <br />
          <span className="text-zinc-300">Exam.</span>
        </h1>
        <p className="text-lg text-zinc-500 max-w-lg font-medium leading-relaxed">
          1,000+ handpicked questions with detailed explanations. Works completely offline. No signup required.
        </p>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={onStart}
            className="bg-black text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-zinc-300"
          >
            Start Learning
          </button>
          {showInstall && (
            <button 
              onClick={onInstall}
              className="bg-white border-2 border-black text-black px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-zinc-50 transition-all active:scale-95"
            >
              Install App
            </button>
          )}
        </div>
      </div>
      <div className="relative group">
        <div className="absolute -inset-4 bg-zinc-100 rounded-[3rem] rotate-2 transition-transform group-hover:rotate-1"></div>
        <img 
          src="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=800" 
          alt="Study" 
          className="relative rounded-[2.5rem] shadow-2xl w-full h-[500px] object-cover border-8 border-white grayscale"
        />
      </div>
    </div>

    <section className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-4xl font-black tracking-tight">Choose Subject</h2>
          <p className="text-zinc-400 font-bold uppercase text-[10px] tracking-[0.3em]">50 Levels per category</p>
        </div>
        <div className="w-full md:w-1/3 h-px bg-zinc-100 hidden md:block"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SUBJECT_CONFIGS.map(sub => (
          <button 
            key={sub.id}
            onClick={() => onSelectSubject(sub.id)}
            className="group text-left p-10 bg-white border border-zinc-100 rounded-[3rem] hover:border-black transition-all hover:shadow-2xl relative overflow-hidden"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${sub.color} text-white shadow-xl mb-8 group-hover:scale-110 transition-transform`}>
              {sub.icon}
            </div>
            <h3 className="text-2xl font-black text-black mb-3">{sub.id}</h3>
            <p className="text-zinc-500 font-medium leading-snug mb-8">{sub.description}</p>
            <div className="inline-flex items-center px-6 py-2 bg-black text-white rounded-full font-black text-xs uppercase tracking-widest">
              Level Select <span className="ml-2">→</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  </div>
);

const LevelSelectView: React.FC<{ subject: Subject; onSelectLevel: (l: number) => void; onBack: () => void }> = ({ subject, onSelectLevel, onBack }) => {
  const progress = storageService.getProgress();
  const subjectProgress = progress[subject] || {};

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <button onClick={onBack} className="text-zinc-400 text-xs font-black uppercase mb-2 hover:text-black">← Back Home</button>
          <h1 className="text-6xl font-black text-black tracking-tighter">{subject}</h1>
        </div>
        <div className="bg-zinc-900 text-white px-8 py-4 rounded-[1.5rem] shadow-xl text-center">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Completion</p>
          <p className="text-xl font-black">{Math.round((Object.values(subjectProgress).filter(p => p.completed).length / 50) * 100)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-4">
        {Array.from({ length: 50 }).map((_, i) => {
          const level = i + 1;
          const isUnlocked = storageService.isLevelUnlocked(subject, level);
          const levelData = subjectProgress[level];
          const isCompleted = levelData?.completed;

          return (
            <button
              key={level}
              disabled={!isUnlocked}
              onClick={() => onSelectLevel(level)}
              className={`
                aspect-square rounded-[1.5rem] flex flex-col items-center justify-center transition-all relative group
                ${isUnlocked ? 'cursor-pointer hover:scale-110 active:scale-95 shadow-md hover:shadow-xl' : 'cursor-not-allowed opacity-30 grayscale bg-zinc-100'}
                ${isCompleted ? 'bg-black text-white' : isUnlocked ? 'bg-white border-2 border-zinc-100 text-black' : 'text-zinc-300'}
              `}
            >
              <span className="text-2xl font-black">{level}</span>
              {levelData && <span className="text-[10px] font-black opacity-60 mt-1">{levelData.score}/10</span>}
              {!isUnlocked && <span className="absolute top-2 right-2 text-[10px]">🔒</span>}
              {isCompleted && <span className="absolute -top-1 -right-1 bg-emerald-500 rounded-full w-6 h-6 border-4 border-white flex items-center justify-center text-[10px]">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const QuizView: React.FC<{ 
  question: Question; 
  currentIndex: number; 
  totalQuestions: number; 
  onOptionClick: (i: number) => void; 
  isAnswered: boolean;
  selectedOption: number | null;
}> = ({ question, currentIndex, totalQuestions, onOptionClick, isAnswered, selectedOption }) => {
  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-6 animate-in fade-in duration-500">
      <div className="space-y-4">
        <div className="flex justify-between items-end px-2">
           <div className="space-y-1">
             <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Mastery Challenge</p>
             <h3 className="text-3xl font-black">Question {currentIndex + 1} of {totalQuestions}</h3>
           </div>
           <span className="text-xs font-black bg-zinc-100 px-4 py-2 rounded-full border border-zinc-200">{Math.round(progressPercent)}%</span>
        </div>
        <div className="h-4 w-full bg-zinc-50 rounded-full overflow-hidden border border-zinc-100">
          <div 
            className="h-full bg-black transition-all duration-700 ease-out" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white p-8 md:p-16 rounded-[4rem] border border-zinc-100 shadow-2xl space-y-12">
        <h2 className="text-3xl md:text-5xl font-black text-black leading-[1.1] tracking-tight">
          {question.text}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.options.map((option, idx) => {
            const isCorrect = idx === question.correctAnswerIndex;
            const isSelected = idx === selectedOption;
            
            let buttonClass = "p-8 rounded-[2rem] border-4 font-black text-left transition-all flex items-center justify-between text-xl ";
            
            if (isAnswered) {
              if (isCorrect) {
                buttonClass += "bg-emerald-50 border-emerald-500 text-emerald-900";
              } else if (isSelected) {
                buttonClass += "bg-rose-50 border-rose-500 text-rose-900 animate-headshake";
              } else {
                buttonClass += "bg-white border-zinc-50 text-zinc-200 scale-95 opacity-50";
              }
            } else {
              buttonClass += "bg-white border-zinc-100 text-black hover:border-black hover:translate-y-[-4px] active:translate-y-0";
            }

            return (
              <button
                key={idx}
                onClick={() => onOptionClick(idx)}
                className={buttonClass}
              >
                <span>{option}</span>
                {isAnswered && isCorrect && <span className="text-2xl">✓</span>}
                {isAnswered && isSelected && !isCorrect && <span className="text-2xl">✕</span>}
              </button>
            );
          })}
        </div>
      </div>

      {isAnswered && (
        <div className="p-10 bg-black rounded-[3rem] text-white animate-in slide-in-from-bottom-8 duration-500 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-black">?</div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">The Context</p>
          </div>
          <p className="text-2xl leading-relaxed font-bold text-zinc-100 tracking-tight">
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};

const SummaryView: React.FC<{ 
  score: number; 
  total: number; 
  subject: Subject;
  level: number;
  onRetry: () => void; 
  onNext: () => void;
  onExit: () => void;
}> = ({ score, total, subject, level, onRetry, onNext, onExit }) => {
  const isPassed = score >= 6;

  return (
    <div className="max-w-2xl mx-auto text-center space-y-12 py-10 animate-in zoom-in-95 duration-700">
      <div className="space-y-6">
        <div className="relative inline-block scale-110">
          <div className={`absolute -inset-6 rounded-full blur-3xl opacity-20 ${isPassed ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
          <div className={`relative inline-flex items-center justify-center w-48 h-48 rounded-full border-[12px] bg-white shadow-2xl ${isPassed ? 'border-emerald-500' : 'border-rose-500'}`}>
            <span className="text-6xl font-black">{score}/{total}</span>
          </div>
        </div>
        <div className="space-y-2 pt-6">
            <h1 className="text-6xl font-black tracking-tighter">
            {isPassed ? "Mastered!" : "Defeated."}
            </h1>
            <p className="text-zinc-500 font-bold uppercase text-xs tracking-[0.4em]">Level {level} Progress</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
        {isPassed ? (
          <button 
            onClick={onNext}
            className="bg-black text-white p-7 rounded-[2rem] font-black text-2xl hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-300"
          >
            Level {level + 1} →
          </button>
        ) : (
          <button 
            onClick={onRetry}
            className="bg-black text-white p-7 rounded-[2rem] font-black text-2xl hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-300"
          >
            Retry Level {level}
          </button>
        )}
        <button 
          onClick={onExit}
          className="bg-zinc-100 text-black p-7 rounded-[2rem] font-black text-2xl hover:bg-zinc-200 transition-colors"
        >
          Quit Session
        </button>
      </div>

      <div className="pt-12 grid grid-cols-3 gap-8">
        <div>
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">XP Gained</p>
          <p className="text-3xl font-black">+{score * 25}</p>
        </div>
        <div>
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Accuracy</p>
          <p className="text-3xl font-black">{score * 10}%</p>
        </div>
        <div>
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Next Level</p>
          <p className={`text-3xl font-black ${isPassed ? 'text-emerald-500' : 'text-zinc-300'}`}>{isPassed ? 'UNLOCKED' : 'LOCKED'}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
