
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Timer, 
  ShoppingBag, 
  BookOpenCheck, 
  Gamepad2,
  Bell,
  Coins,
  ChevronRight,
  Plus,
  LogOut,
  Settings
} from 'lucide-react';
import { ViewType, UserProfile, Task, Note, ShopItem, Goal } from './types';
import { SHOP_ITEMS } from './constants';
import { supabaseService } from './supabaseService';
import Dashboard from './views/Dashboard';
import Scheduler from './views/Scheduler';
import StudyTimer from './views/StudyTimer';
import GuardianShop from './views/GuardianShop';
import IncorrectNotes from './views/IncorrectNotes';
import MiniGames from './views/MiniGames';
import Login from './views/Login';
import ProfileEdit from './views/ProfileEdit';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<ViewType>('DASHBOARD');
  const [profile, setProfile] = useState<UserProfile>({
    name: '김공부',
    age: 17,
    gp: 1250,
    level: 1,
    avatar: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Mochi',
    theme: 'default',
    frame: '',
    background: ''
  });
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [shopItems, setShopItems] = useState<ShopItem[]>(SHOP_ITEMS);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  useEffect(() => {
    const initData = async () => {
      const authStatus = localStorage.getItem('guardian_is_logged_in');
      if (authStatus === 'true') {
        setIsLoggedIn(true);
        const savedProfile = localStorage.getItem('guardian_profile');
        if (savedProfile) {
          const profileData = JSON.parse(savedProfile);
          setProfile(profileData);
          
          // Try to load from cloud as well
          const cloudData = await supabaseService.loadUserData(profileData.name);
          if (cloudData) {
            setProfile(cloudData.profile);
            setTasks(cloudData.tasks || []);
            setGoals(cloudData.goals || []);
            setNotes(cloudData.notes || []);
            setShopItems(cloudData.shop_items || SHOP_ITEMS);
            return;
          }
        }

        // Fallback to localStorage if cloud load fails or no cloud data
        const savedTasks = localStorage.getItem('guardian_tasks');
        if (savedTasks) setTasks(JSON.parse(savedTasks));
        const savedGoals = localStorage.getItem('guardian_goals');
        if (savedGoals) setGoals(JSON.parse(savedGoals));
        const savedItems = localStorage.getItem('guardian_shop_items');
        if (savedItems) setShopItems(JSON.parse(savedItems));
        const savedNotes = localStorage.getItem('guardian_notes');
        if (savedNotes) setNotes(JSON.parse(savedNotes));
      }
    };

    initData();
  }, []);

  // Auto-sync to cloud when data changes
  useEffect(() => {
    if (isLoggedIn && profile.name) {
      const syncData = async () => {
        setIsSyncing(true);
        await supabaseService.saveUserData(profile.name, {
          profile,
          tasks,
          goals,
          notes,
          shopItems
        });
        setIsSyncing(false);
      };

      const timeoutId = setTimeout(syncData, 2000); // Debounce sync
      
      localStorage.setItem('guardian_tasks', JSON.stringify(tasks));
      localStorage.setItem('guardian_goals', JSON.stringify(goals));
      localStorage.setItem('guardian_shop_items', JSON.stringify(shopItems));
      localStorage.setItem('guardian_notes', JSON.stringify(notes));
      
      return () => clearTimeout(timeoutId);
    }
  }, [tasks, goals, shopItems, notes, profile, isLoggedIn]);

  const handleLogin = async (userName: string, age: number) => {
    setIsLoggedIn(true);
    localStorage.setItem('guardian_is_logged_in', 'true');

    // Try to load from cloud first
    const cloudData = await supabaseService.loadUserData(userName);
    if (cloudData) {
      setProfile(cloudData.profile);
      setTasks(cloudData.tasks || []);
      setGoals(cloudData.goals || []);
      setNotes(cloudData.notes || []);
      setShopItems(cloudData.shop_items || SHOP_ITEMS);
      localStorage.setItem('guardian_profile', JSON.stringify(cloudData.profile));
      return;
    }

    // 기존 데이터 확인 (닉네임이 같으면 데이터 유지)
    const savedProfileStr = localStorage.getItem('guardian_profile');
    if (savedProfileStr) {
      const savedProfile = JSON.parse(savedProfileStr);
      if (savedProfile.name === userName) {
        setProfile(savedProfile);
        const savedTasks = localStorage.getItem('guardian_tasks');
        if (savedTasks) setTasks(JSON.parse(savedTasks));
        const savedGoals = localStorage.getItem('guardian_goals');
        if (savedGoals) setGoals(JSON.parse(savedGoals));
        const savedItems = localStorage.getItem('guardian_shop_items');
        if (savedItems) setShopItems(JSON.parse(savedItems));
        return;
      }
    }

    // 새로운 사용자이거나 닉네임 불일치 시 초기화
    setTasks([]);
    setGoals([]);
    localStorage.removeItem('guardian_tasks');
    localStorage.removeItem('guardian_goals');
    
    const newProfile = { ...profile, name: userName, age, level: 1, gp: 1000, theme: 'default', frame: '', background: '' };
    setProfile(newProfile);
    localStorage.setItem('guardian_profile', JSON.stringify(newProfile));
  };

  const handleLogout = () => {
    localStorage.removeItem('guardian_is_logged_in');
    setIsLoggedIn(false);
    setCurrentView('DASHBOARD');
  };

  const updateGP = (amount: number) => {
    setProfile(prev => {
      const newProfile = { ...prev, gp: Math.max(0, prev.gp + amount) };
      localStorage.setItem('guardian_profile', JSON.stringify(newProfile));
      return newProfile;
    });
  };

  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => {
      const newProfile = { ...prev, ...updates };
      localStorage.setItem('guardian_profile', JSON.stringify(newProfile));
      return newProfile;
    });
    setCurrentView('DASHBOARD');
  };

  const completeTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: true } : t));
    updateGP(200);
  };

  const addRecommendedTask = (recTask: Partial<Task>) => {
    const now = new Date();
    const startTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const newTask: Task = {
      id: Date.now().toString(),
      title: recTask.title!,
      category: recTask.category!,
      durationMinutes: recTask.durationMinutes!,
      startTime: startTime,
      completed: false,
      isStarted: false,
      date: now.toISOString().split('T')[0]
    };
    setTasks(prev => [...prev, newTask]);
    alert(`${recTask.title}이(가) 스케줄에 추가되었습니다!`);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // 테마별 스타일 클래스 맵핑
  const themeStyles = {
    t1: {
      container: 'bg-slate-900 text-slate-100 border-slate-800',
      header: 'bg-slate-900/80 border-slate-800 text-slate-100',
      nav: 'bg-slate-900/90 border-slate-800',
      textMain: 'text-slate-100',
      bgOverlay: 'rgba(15, 23, 42, 0.85)'
    },
    t2: {
      container: 'bg-pink-50 text-pink-900 border-pink-100',
      header: 'bg-pink-100/80 border-pink-200 text-pink-900',
      nav: 'bg-pink-100/90 border-pink-200',
      textMain: 'text-pink-900',
      bgOverlay: 'rgba(255, 241, 242, 0.85)'
    },
    default: {
      container: 'bg-white text-slate-800 border-slate-100',
      header: 'bg-white/80 border-slate-200 text-slate-800',
      nav: 'bg-white/90 border-slate-200',
      textMain: 'text-slate-800',
      bgOverlay: 'rgba(255, 255, 255, 0.8)'
    }
  };

  const currentTheme = (themeStyles[profile.theme as keyof typeof themeStyles] || themeStyles.default);

  const renderView = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return (
          <Dashboard 
            profile={profile} 
            tasks={tasks} 
            onStartStudy={(task) => { setActiveTask(task); setCurrentView('TIMER'); }} 
            onGoToScheduler={() => setCurrentView('SCHEDULER')}
            onAddRecommended={addRecommendedTask}
          />
        );
      case 'SCHEDULER':
        return <Scheduler tasks={tasks} setTasks={setTasks} goals={goals} setGoals={setGoals} profile={profile} />;
      case 'TIMER':
        return <StudyTimer task={activeTask} profile={profile} onComplete={completeTask} onBack={() => setCurrentView('DASHBOARD')} updateGP={updateGP} />;
      case 'SHOP':
        return <GuardianShop profile={profile} items={shopItems} setItems={setShopItems} updateGP={updateGP} />;
      case 'NOTES':
        return <IncorrectNotes notes={notes} setNotes={setNotes} />;
      case 'GAMES':
        return <MiniGames allTasksDone={tasks.length > 0 && tasks.every(t => t.completed)} />;
      case 'PROFILE_EDIT':
        return <ProfileEdit profile={profile} shopItems={shopItems} onSave={handleUpdateProfile} onCancel={() => setCurrentView('DASHBOARD')} onLogout={handleLogout} />;
      default:
        return (
          <Dashboard 
            profile={profile} 
            tasks={tasks} 
            onStartStudy={(task) => { setActiveTask(task); setCurrentView('TIMER'); }} 
            onGoToScheduler={() => setCurrentView('SCHEDULER')}
            onAddRecommended={addRecommendedTask}
          />
        );
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewType, icon: any, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex flex-col items-center justify-center space-y-1 w-full py-2 transition-colors z-10 ${
        currentView === view ? 'text-blue-600' : 'text-slate-400'
      }`}
    >
      <Icon size={24} strokeWidth={currentView === view ? 2.5 : 2} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  return (
    <div 
      className={`flex flex-col h-screen max-w-md mx-auto shadow-xl overflow-hidden relative border-x transition-all duration-700 ${currentTheme.container}`}
      style={profile.background ? { 
        backgroundImage: `linear-gradient(${currentTheme.bgOverlay}, ${currentTheme.bgOverlay}), url(${profile.background})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center' 
      } : {}}
    >
      {/* Header */}
      <header className={`px-6 py-4 flex items-center justify-between border-b z-20 backdrop-blur-md sticky top-0 transition-colors duration-500 ${currentTheme.header}`}>
        <button 
          onClick={() => setCurrentView('PROFILE_EDIT')}
          className="flex items-center space-x-3 text-left hover:bg-slate-500/10 p-1 -m-1 rounded-xl transition-colors"
        >
          <div className="relative">
            <div className={`w-10 h-10 rounded-full border-2 overflow-hidden bg-slate-100 shadow-sm ${profile.frame ? 'ring-2 ring-yellow-400' : 'border-blue-500'}`} style={profile.frame ? { backgroundImage: `url(${profile.frame})`, backgroundSize: 'cover' } : {}}>
              <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full border border-white">
              Lv.{profile.level}
            </div>
          </div>
          <div>
            <h1 className={`text-sm font-bold leading-none flex items-center ${currentTheme.textMain}`}>
              {profile.name} <Settings size={12} className="ml-1 opacity-30" />
            </h1>
            <div className="flex items-center mt-1 space-x-2">
              <div className="flex items-center text-blue-600 font-bold">
                <Coins size={12} className="mr-1" />
                <span className="text-xs">{profile.gp.toLocaleString()} GP</span>
              </div>
              {isSyncing && (
                <div className="text-[8px] text-slate-400 animate-pulse flex items-center">
                  <div className="w-1 h-1 bg-green-500 rounded-full mr-1"></div>
                  Cloud Syncing...
                </div>
              )}
            </div>
          </div>
        </button>
        <div className="flex items-center space-x-1">
          <button className="p-2 text-slate-400 hover:bg-slate-500/10 rounded-full transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          <button 
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto custom-scroll relative z-10">
        {renderView()}
      </main>

      <nav className={`flex justify-around items-center border-t px-2 py-1 pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.03)] z-20 backdrop-blur-md transition-colors duration-500 ${currentTheme.nav}`}>
        <NavItem view="DASHBOARD" icon={LayoutDashboard} label="홈" />
        <NavItem view="SCHEDULER" icon={Calendar} label="스케줄" />
        <NavItem view="TIMER" icon={Timer} label="집중" />
        <NavItem view="NOTES" icon={BookOpenCheck} label="오답" />
        <NavItem view="SHOP" icon={ShoppingBag} label="상점" />
        <NavItem view="GAMES" icon={Gamepad2} label="게임" />
      </nav>
    </div>
  );
};

export default App;
