
import React, { useState } from 'react';
import { ShieldCheck, User, Users, ArrowRight, Lock, UserPlus, ArrowLeft, Fingerprint, Link as LinkIcon, Baby } from 'lucide-react';

interface Props {
  onLogin: (userName: string, age: number) => void;
}

const Login: React.FC<Props> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [role, setRole] = useState<'STUDENT' | 'PARENT'>('STUDENT');
  const [formData, setFormData] = useState({
    id: '',
    pw: '',
    name: '',
    age: '17', // Default age
    parentId: '', 
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.pw || (isRegistering && !formData.name)) {
      alert('필수 정보를 모두 입력해주세요.');
      return;
    }
    
    setIsLoading(true);
    setTimeout(() => {
      const displayName = isRegistering ? formData.name : (role === 'STUDENT' ? formData.id : `${formData.id}(학부모)`);
      onLogin(displayName, parseInt(formData.age));
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-gradient-to-b from-blue-600 to-indigo-800 text-white overflow-hidden p-8 justify-center">
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center space-y-3 mb-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl backdrop-blur-md border border-white/30 shadow-2xl">
            <ShieldCheck size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter">가디언 학습 비서</h1>
            <p className="text-blue-200 text-xs font-medium">나이 맞춤형 AI 밀착 관리</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-2xl text-slate-800 space-y-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-800">
              {isRegistering ? '신규 가디언 등록' : '가디언 로그인'}
            </h2>
            {isRegistering && (
              <button 
                onClick={() => setIsRegistering(false)}
                className="text-blue-600 text-xs font-bold flex items-center hover:bg-blue-50 px-2 py-1 rounded-lg transition-colors"
              >
                <ArrowLeft size={14} className="mr-1" /> 로그인
              </button>
            )}
          </div>

          <div className="flex p-1 bg-slate-100 rounded-xl">
            <button 
              onClick={() => setRole('STUDENT')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                role === 'STUDENT' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'
              }`}
            >
              <User size={14} />
              <span>학생</span>
            </button>
            <button 
              onClick={() => setRole('PARENT')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                role === 'PARENT' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'
              }`}
            >
              <Users size={14} />
              <span>학부모</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegistering && (
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">NAME</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="실명" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">AGE</label>
                  <div className="relative">
                    <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">ID</label>
              <input type="text" name="id" value={formData.id} onChange={handleInputChange} placeholder="아이디" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">PASSWORD</label>
              <div className="relative">
                <input type="password" name="pw" value={formData.pw} onChange={handleInputChange} placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                <Lock size={16} className="absolute right-4 top-3 text-slate-300" />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-base shadow-xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-all"
            >
              {isLoading ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <span>{isRegistering ? '시작하기' : '로그인'}</span>}
            </button>
          </form>

          {!isRegistering && (
            <div className="pt-2 text-center">
              <button onClick={() => setIsRegistering(true)} className="text-xs text-slate-400 font-bold">계정이 없으신가요? <span className="text-blue-600 underline">회원가입</span></button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
