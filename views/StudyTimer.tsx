
import React, { useState, useEffect, useRef } from 'react';
import { Task, Category, UserProfile } from '../types';
import { X, Play, RotateCcw, ShieldAlert, CheckCircle, Sparkles, Loader2 } from 'lucide-react';
import { getScoldingMessage, getInStudyFeedback } from '../geminiService';

interface Props {
  task: Task | null;
  profile: UserProfile;
  onComplete: (taskId: string) => void;
  onBack: () => void;
  updateGP: (amount: number) => void;
}

const StudyTimer: React.FC<Props> = ({ task, profile, onComplete, onBack, updateGP }) => {
  const [isActive, setIsActive] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [prepSeconds, setPrepSeconds] = useState(600);
  const [scolding, setScolding] = useState<string | null>(null);
  const [currentFeedback, setCurrentFeedback] = useState<string | null>(null);
  const [isLoadingScolding, setIsLoadingScolding] = useState(false);
  const [isFetchingFeedback, setIsFetchingFeedback] = useState(false);
  
  const timerRef = useRef<number | null>(null);
  const prepRef = useRef<number | null>(null);
  const elapsedSecondsRef = useRef(0);

  useEffect(() => {
    if (!task) return;
    setSeconds(task.durationMinutes * 60);

    prepRef.current = window.setInterval(() => {
      setPrepSeconds(prev => {
        if (prev <= 1) {
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (prepRef.current) clearInterval(prepRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [task]);

  const handleTimeOut = async () => {
    if (prepRef.current) clearInterval(prepRef.current);
    setIsLoadingScolding(true);
    const msg = await getScoldingMessage(task?.title || "학습", profile.age);
    setScolding(msg);
    setIsLoadingScolding(false);
    updateGP(-50);
  };

  const fetchPeriodicFeedback = async () => {
    if (!task) return;
    setIsFetchingFeedback(true);
    const elapsedMins = Math.floor(elapsedSecondsRef.current / 60);
    const feedback = await getInStudyFeedback(task.title, elapsedMins, profile.age);
    setCurrentFeedback(feedback);
    setIsFetchingFeedback(false);
  };

  const startStudy = () => {
    if (prepRef.current) clearInterval(prepRef.current);
    setIsStarted(true);
    setIsActive(true);
    setScolding(null);
    if (prepSeconds > 0) updateGP(50);

    timerRef.current = window.setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          finishStudy();
          return 0;
        }
        elapsedSecondsRef.current += 1;
        if (elapsedSecondsRef.current > 0 && elapsedSecondsRef.current % 300 === 0) {
          fetchPeriodicFeedback();
        }
        return prev - 1;
      });
    }, 1000);
    fetchPeriodicFeedback();
  };

  const finishStudy = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (task) onComplete(task.id);
    onBack();
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!task) return <div className="p-8 text-center space-y-4"><p className="text-slate-500">대기 중인 학습이 없습니다.</p><button onClick={onBack} className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold">홈으로</button></div>;

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white overflow-hidden relative">
      <div className="p-6 flex justify-between items-center border-b border-white/10 relative z-10">
        <h2 className="font-bold flex items-center"><ShieldAlert className="text-yellow-400 mr-2" size={18} />가디언 밀착 감시 ({profile.age}세 모드)</h2>
        <button onClick={onBack} className="text-white/40"><X /></button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-12 relative z-10">
        <div className="space-y-4">
          <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-bold rounded-full border border-blue-500/30">{task.category}</span>
          <h1 className="text-3xl font-black">{task.title}</h1>
        </div>

        {isStarted && (
          <div className={`transition-all duration-500 transform ${currentFeedback ? 'opacity-100' : 'opacity-0'} max-w-xs`}>
            <div className="bg-blue-600/20 border border-blue-500/30 backdrop-blur-md p-4 rounded-2xl relative">
              {isFetchingFeedback ? <div className="flex items-center space-x-2 py-2"><Loader2 size={16} className="animate-spin text-blue-400" /><span className="text-xs font-bold text-blue-300">가디언 분석 중...</span></div> : <p className="text-sm font-bold text-blue-100 leading-snug">"{currentFeedback || "지켜보고 있습니다."}"</p>}
            </div>
          </div>
        )}

        <div className="relative w-72 h-72 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-white/10"></div>
          <div className="text-center">
            {!isStarted ? (
              <>
                <div className="text-sm text-slate-400 font-bold uppercase mb-1">시작 대기 중</div>
                <div className="text-5xl font-mono font-black text-yellow-400">{formatTime(prepSeconds)}</div>
              </>
            ) : (
              <>
                <div className="text-sm text-blue-400 font-bold uppercase mb-1">학습 집중 중</div>
                <div className="text-6xl font-mono font-black">{formatTime(seconds)}</div>
              </>
            )}
          </div>
        </div>

        <div className="w-full max-w-xs">
          {!isStarted ? (
            <button onClick={startStudy} className="w-full bg-blue-600 py-5 rounded-2xl font-black text-xl shadow-lg flex items-center justify-center space-x-3 active:scale-95 transition-all"><Play fill="white" /><span>학습 시작</span></button>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white/10 py-4 rounded-xl font-bold flex flex-col items-center" onClick={() => setIsActive(!isActive)}><RotateCcw size={20} className="mb-1" /><span className="text-xs">멈춤</span></button>
              <button className="bg-green-600 py-4 rounded-xl font-bold flex flex-col items-center" onClick={finishStudy}><CheckCircle size={20} className="mb-1" /><span className="text-xs">완료</span></button>
            </div>
          )}
        </div>
      </div>

      {(scolding || isLoadingScolding) && !isStarted && (
        <div className="absolute inset-0 bg-black/95 z-20 flex flex-col items-center justify-center p-8 text-center">
          <ShieldAlert size={64} className="text-red-500 mb-6 animate-pulse" />
          <h3 className="text-2xl font-black text-red-500 mb-4">{profile.age}세 학습 지연!</h3>
          <div className="bg-white/5 p-6 rounded-2xl border border-red-500/30">
            {isLoadingScolding ? <p className="text-slate-400 italic font-bold">가디언이 {profile.age}세용 쓴소리를 준비 중...</p> : <p className="text-lg font-bold leading-relaxed">"{scolding}"</p>}
          </div>
          <button onClick={startStudy} className="mt-12 w-full max-w-xs bg-red-600 py-4 rounded-xl font-black">지금 당장 시작</button>
        </div>
      )}
    </div>
  );
};

export default StudyTimer;
