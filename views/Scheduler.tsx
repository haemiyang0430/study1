
import React, { useState } from 'react';
import { Task, Category, Goal, UserProfile } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { Plus, Trash2, CalendarDays, CheckCircle2, Circle, Sparkles, Lock, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';
import { generateDetailedPlan } from '../geminiService';

interface Props {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  profile: UserProfile;
}

type SchedulerTab = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY';

const Scheduler: React.FC<Props> = ({ tasks, setTasks, goals, setGoals, profile }) => {
  const [activeTab, setActiveTab] = useState<SchedulerTab>('DAILY');
  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [newTask, setNewTask] = useState({ title: '', category: Category.KOREAN, startTime: '09:00', duration: profile.age < 13 ? 30 : 60 });
  const [newGoal, setNewGoal] = useState({ title: '' });

  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];
  
  const isPeriodActive = (startDate: string, endDate: string) => todayStr >= startDate && todayStr <= endDate;

  const getDatesForType = (type: SchedulerTab) => {
    const start = new Date();
    const end = new Date();
    if (type === 'DAILY') return { start: todayStr, end: todayStr };
    if (type === 'WEEKLY') {
      const day = start.getDay();
      start.setDate(start.getDate() - day + (day === 0 ? -6 : 1));
      end.setDate(start.getDate() + 6);
    } else if (type === 'MONTHLY') {
      start.setDate(1); end.setMonth(end.getMonth() + 1); end.setDate(0);
    } else {
      start.setMonth(0, 1); end.setMonth(11, 31);
    }
    return { start: start.toISOString().split('T')[0], end: end.toISOString().split('T')[0] };
  };

  const addTask = () => {
    if (!newTask.title) return;
    const task: Task = { id: Date.now().toString(), title: newTask.title, category: newTask.category, startTime: newTask.startTime, durationMinutes: newTask.duration, completed: false, isStarted: false, date: todayStr };
    setTasks([...tasks, task]);
    setShowAddTask(false);
    setNewTask({ title: '', category: Category.KOREAN, startTime: '09:00', duration: profile.age < 13 ? 30 : 60 });
  };

  const addGoal = () => {
    if (!newGoal.title) return;
    const dates = getDatesForType(activeTab);
    const goal: Goal = { id: Date.now().toString(), title: newGoal.title, completed: false, type: activeTab as any, startDate: dates.start, endDate: dates.end, isAiGenerated: false };
    setGoals([...goals, goal]);
    setShowAddGoal(false);
    setNewGoal({ title: '' });
  };

  const handleAiPlan = async (goal: Goal) => {
    if (isGenerating) return;
    setIsGenerating(true);
    const plans = await generateDetailedPlan(goal.title, goal.type, profile.age);
    setGoals(prev => prev.map(g => g.id === goal.id ? { ...g, subPlans: plans, isAiGenerated: true } : g));
    setIsGenerating(false);
  };

  const TabButton = ({ type, label }: { type: SchedulerTab, label: string }) => (
    <button onClick={() => setActiveTab(type)} className={`flex-1 py-3 text-xs font-bold transition-all border-b-2 ${activeTab === type ? 'text-blue-600 border-blue-600' : 'text-slate-400 border-transparent'}`}>{label}</button>
  );

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="bg-white px-5 flex border-b sticky top-0 z-10 shadow-sm">
        <TabButton type="DAILY" label="일간" />
        <TabButton type="WEEKLY" label="주간" />
        <TabButton type="MONTHLY" label="월간" />
        <TabButton type="YEARLY" label="연간" />
      </div>

      <div className="p-5 space-y-6 flex-1 overflow-y-auto custom-scroll pb-20">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-800">{activeTab} 학습 로드맵</h2>
            <p className="text-[10px] text-slate-400 font-bold flex items-center"><ShieldCheck size={10} className="mr-1 text-blue-500" /> {profile.age}세 기준 보호 모드 작동 중</p>
          </div>
          <button onClick={() => activeTab === 'DAILY' ? setShowAddTask(true) : setShowAddGoal(true)} className="bg-blue-600 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center shadow-lg"><Plus size={14} className="mr-1" /> 추가</button>
        </div>

        {activeTab === 'DAILY' ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            {tasks.filter(t => t.date === todayStr).length === 0 ? <div className="py-12 text-center text-slate-400"><CalendarDays size={40} className="mx-auto mb-2" /><p className="text-sm">오늘 계획을 세우고 GP를 받으세요!</p></div> : (
              <div className="relative pl-6 space-y-8 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                {tasks.filter(t => t.date === todayStr).map(task => (
                  <div key={task.id} className="relative group">
                    <div className={`absolute -left-6 top-1 w-4 h-4 rounded-full border-4 border-white shadow-md z-10 ${task.completed ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                    <div className="flex justify-between items-start">
                      <div><div className="flex items-center space-x-2"><span className="text-xs font-black text-slate-800">{task.startTime}</span><span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${CATEGORY_COLORS[task.category]}`}>{task.category}</span></div><h3 className={`text-sm font-bold ${task.completed ? 'text-slate-300 line-through' : 'text-slate-700'}`}>{task.title}</h3></div>
                      <Lock size={14} className="text-slate-200" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {goals.filter(g => g.type === activeTab as any).map(goal => (
              <div key={goal.id} className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3"><button onClick={() => setGoals(goals.map(g => g.id === goal.id ? { ...g, completed: !g.completed } : g))}>{goal.completed ? <CheckCircle2 size={24} className="text-green-500" /> : <Circle size={24} className="text-slate-300" />}</button><div><h3 className="text-base font-black">{goal.title}</h3><p className="text-[10px] text-slate-400 font-bold">{goal.startDate} ~ {goal.endDate}</p></div></div>
                  {isPeriodActive(goal.startDate, goal.endDate) && <Lock size={14} className="text-blue-500" />}
                </div>
                {goal.subPlans ? (
                  <div className="bg-slate-50 rounded-2xl p-4 space-y-2"><span className="text-[10px] font-black text-blue-600 flex items-center"><Sparkles size={12} className="mr-1" /> {profile.age}세용 AI 로드맵</span>{goal.subPlans.map((sub, idx) => <p key={idx} className="text-xs text-slate-600 leading-tight">• {sub}</p>)}</div>
                ) : <button onClick={() => handleAiPlan(goal)} disabled={isGenerating} className="w-full bg-slate-900 text-white py-3 rounded-2xl text-xs font-black flex items-center justify-center space-x-2 disabled:opacity-50">{isGenerating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}<span>가디언 AI 세부 계획 (나이 맞춤)</span></button>}
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddTask && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 space-y-6 animate-in zoom-in-95">
            <h3 className="text-xl font-black">오늘의 퀘스트</h3>
            <div className="space-y-4">
              <input type="text" placeholder="학습 내용" className="w-full bg-slate-50 border rounded-2xl py-4 px-5 text-sm font-bold outline-none" value={newTask.title} onChange={e => setNewTask(prev => ({ ...prev, title: e.target.value }))} />
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-[10px] font-bold text-slate-400">시작</label><input type="time" className="w-full bg-slate-50 border rounded-xl py-2 px-3" value={newTask.startTime} onChange={e => setNewTask(prev => ({ ...prev, startTime: e.target.value }))} /></div>
                <div><label className="text-[10px] font-bold text-slate-400">분</label><input type="number" className="w-full bg-slate-50 border rounded-xl py-2 px-3" value={newTask.duration} onChange={e => setNewTask(prev => ({ ...prev, duration: parseInt(e.target.value) }))} /></div>
              </div>
            </div>
            <div className="flex space-x-3"><button onClick={() => setShowAddTask(false)} className="flex-1 font-bold text-slate-400">취소</button><button onClick={addTask} className="flex-2 bg-slate-900 text-white py-3 rounded-2xl font-black px-6 shadow-lg">확정</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Scheduler;
