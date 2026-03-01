
import React, { useState, useEffect } from 'react';
import { UserProfile, Task, Category } from '../types';
import { CATEGORY_COLORS, getInstantRecommendations } from '../constants';
import { ChevronRight, Play, Trophy, AlertCircle, BookOpenCheck, Sparkles, ArrowRight, Calendar, Plus, Loader2 } from 'lucide-react';
import { getDailyEncouragement } from '../geminiService';

interface Props {
  profile: UserProfile;
  tasks: Task[];
  onStartStudy: (task: Task) => void;
  onGoToScheduler: () => void;
  onAddRecommended: (task: Partial<Task>) => void;
}

const Dashboard: React.FC<Props> = ({ profile, tasks, onStartStudy, onGoToScheduler, onAddRecommended }) => {
  const [aiMessage, setAiMessage] = useState("오늘의 목표를 확인해보세요.");
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  useEffect(() => {
    const fetchAiData = async () => {
      const msg = await getDailyEncouragement(completedCount, tasks.length, profile.age);
      setAiMessage(msg);
      
      // 나이별 즉시 추천 학습 로드
      const recs = getInstantRecommendations(profile.age);
      setRecommendations(recs);
    };
    fetchAiData();
  }, [completedCount, tasks.length, profile.age]);

  return (
    <div className="p-5 space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2 opacity-80">
              <Trophy size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider">{profile.age}세 맞춤 피드백</span>
            </div>
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">{profile.age}세 모드</span>
          </div>
          <p className="text-lg font-bold leading-snug mb-4">"{aiMessage}"</p>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs opacity-80 font-medium">학습 진행도</span>
              <span className="text-sm font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div className="bg-white rounded-full h-2 transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center space-x-2">
            <Sparkles size={18} className="text-yellow-500 fill-yellow-500" />
            <h2 className="text-lg font-bold text-slate-800">{profile.age}세 가디언 추천 학습</h2>
          </div>
          <span className="text-[10px] text-slate-400 font-bold">과목별 랜덤 추천</span>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {recommendations.length > 0 ? (
            recommendations.map((rec, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 border flex items-center justify-between group hover:border-blue-300 transition-all shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${CATEGORY_COLORS[rec.category] || 'bg-slate-100'}`}>
                    <span className="text-[10px] font-black">{rec.category}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{rec.title}</h4>
                    <p className="text-[11px] text-slate-400">{rec.durationMinutes}분 집중 추천</p>
                  </div>
                </div>
                <button onClick={() => onAddRecommended(rec)} className="p-2 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                  <Plus size={20} />
                </button>
              </div>
            ))
          ) : (
            <div className="py-8 text-center bg-slate-50 rounded-xl border border-dashed text-slate-400 text-xs">
              가디언이 학습 데이터를 분석 중입니다...
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-bold text-slate-800">진행 중인 퀘스트</h2>
          <button onClick={onGoToScheduler} className="text-xs text-blue-600 font-bold flex items-center">전체보기 <ChevronRight size={14} /></button>
        </div>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 border-2 border-dashed border-slate-200 text-center space-y-4">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto"><Calendar size={32} /></div>
              <p className="text-sm text-slate-500">오늘의 스케줄을 짜고 가디언의 보호를 받으세요.</p>
              <button onClick={onGoToScheduler} className="bg-slate-900 text-white w-full py-3 rounded-xl font-bold text-sm">스케줄 짜러 가기</button>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className={`bg-white rounded-xl p-4 border transition-all flex items-center justify-between ${task.completed ? 'opacity-60 grayscale' : 'hover:shadow-md'}`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 border ${CATEGORY_COLORS[task.category]}`}><span className="text-xs font-bold leading-none text-center">{task.category}</span></div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">{task.title}</h3>
                    <div className="flex items-center mt-1 text-[11px] text-slate-400 font-medium">
                      <span>{task.startTime} 시작</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300 mx-2"></span>
                      <span>{task.durationMinutes}분</span>
                    </div>
                  </div>
                </div>
                {!task.completed ? (
                  <button onClick={() => onStartStudy(task)} className="bg-slate-900 text-white p-2.5 rounded-lg shadow-sm"><Play size={16} fill="white" /></button>
                ) : (
                  <div className="bg-green-500 text-white p-2 rounded-lg"><BookOpenCheck size={18} /></div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
