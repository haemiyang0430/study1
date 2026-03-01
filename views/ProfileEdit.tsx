
import React, { useState } from 'react';
import { UserProfile, ShopItem, ItemType } from '../types';
import { Camera, Check, User, Save, X, Palette, Image, Shield, LogOut } from 'lucide-react';

interface Props {
  profile: UserProfile;
  shopItems: ShopItem[];
  onSave: (updates: Partial<UserProfile>) => void;
  onCancel: () => void;
  onLogout: () => void;
}

const ProfileEdit: React.FC<Props> = ({ profile, shopItems, onSave, onCancel, onLogout }) => {
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(profile.age);
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar);
  const [selectedFrame, setSelectedFrame] = useState(profile.frame);
  const [selectedBackground, setSelectedBackground] = useState(profile.background);
  const [selectedTheme, setSelectedTheme] = useState(profile.theme);

  const ownedItems = shopItems.filter(item => item.owned);

  const handleSave = () => {
    if (!name.trim()) {
      alert('이름을 입력해주세요.');
      return;
    }
    onSave({ 
      name, 
      age: Math.max(1, age),
      avatar: selectedAvatar, 
      frame: selectedFrame,
      background: selectedBackground,
      theme: selectedTheme
    });
  };

  // 실시간 테마 프리뷰 스타일
  const getThemePreviewClasses = () => {
    switch (selectedTheme) {
      case 't1': return 'bg-slate-900 text-slate-100';
      case 't2': return 'bg-pink-50 text-pink-900';
      default: return 'bg-white text-slate-800';
    }
  };

  const SelectionSection = ({ type, title, icon: Icon, current, setter }: { type: ItemType, title: string, icon: any, current: string, setter: (val: string) => void }) => {
    const items = ownedItems.filter(i => i.type === type);
    return (
      <div className="space-y-3">
        <label className={`text-[10px] font-black uppercase tracking-widest flex items-center space-x-2 ${selectedTheme === 't1' ? 'text-slate-500' : 'text-slate-400'}`}><Icon size={12} /><span>{title}</span></label>
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => setter('')} 
            className={`w-14 h-14 shrink-0 rounded-xl border-2 flex items-center justify-center transition-all ${
              current === '' ? 'border-blue-600 bg-blue-50' : selectedTheme === 't1' ? 'border-slate-800 bg-slate-800' : 'border-slate-100 bg-white'
            }`}
          >
            <X size={16} className="text-slate-300" />
          </button>
          {items.map(item => (
            <button 
              key={item.id} 
              onClick={() => setter(item.type === 'THEME' ? item.id : item.image)} 
              className={`relative w-14 h-14 shrink-0 rounded-xl overflow-hidden border-2 p-1 transition-all ${
                (item.type === 'THEME' ? current === item.id : current === item.image) 
                  ? 'border-blue-600 bg-blue-50' 
                  : selectedTheme === 't1' ? 'border-slate-800 bg-slate-800' : 'border-slate-100 bg-white'
              }`}
            >
              <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
              {(item.type === 'THEME' ? current === item.id : current === item.image) && <div className="absolute top-1 right-1 bg-blue-600 text-white p-0.5 rounded-full"><Check size={6} strokeWidth={4} /></div>}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={`p-6 space-y-8 pb-40 min-h-full transition-colors duration-500 ${getThemePreviewClasses()}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black">프로필 편집 ({profile.age}세)</h2>
        <button onClick={onCancel} className="p-2 opacity-50 hover:opacity-100 transition-opacity"><X size={24} /></button>
      </div>

      <div className="space-y-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="relative">
            <div className={`w-32 h-32 rounded-full border-4 overflow-hidden shadow-xl ${selectedFrame ? 'border-yellow-400' : 'border-white'} ${selectedTheme === 't1' ? 'bg-slate-800' : 'bg-slate-100'}`} style={selectedFrame ? { backgroundImage: `url(${selectedFrame})`, backgroundSize: 'cover' } : {}}>
              <img src={selectedAvatar} alt="Avatar" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full border-4 border-white shadow-lg"><Camera size={16} /></div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 space-y-2">
            <label className={`text-[10px] font-black uppercase tracking-widest pl-1 ${selectedTheme === 't1' ? 'text-slate-500' : 'text-slate-400'}`}>가디언 네임</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className={`w-full border rounded-2xl py-3 px-4 text-sm font-bold outline-none transition-all ${
                selectedTheme === 't1' ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500' : 'bg-white border-slate-200 text-slate-800 focus:border-blue-500'
              }`} 
            />
          </div>
          <div className="space-y-2">
            <label className={`text-[10px] font-black uppercase tracking-widest pl-1 ${selectedTheme === 't1' ? 'text-slate-500' : 'text-slate-400'}`}>나이</label>
            <div className="relative">
              <input 
                type="number" 
                value={age} 
                onChange={(e) => setAge(parseInt(e.target.value))} 
                className={`w-full border rounded-2xl py-3 px-4 text-sm font-bold outline-none transition-all ${
                  selectedTheme === 't1' ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500' : 'bg-white border-slate-200 text-slate-800 focus:border-blue-500'
                }`} 
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <SelectionSection type="AVATAR" title="아바타 변경" icon={User} current={selectedAvatar} setter={setSelectedAvatar} />
          <SelectionSection type="FRAME" title="프레임 효과" icon={Shield} current={selectedFrame} setter={setSelectedFrame} />
          <SelectionSection type="BACKGROUND" title="메인 배경화면" icon={Image} current={selectedBackground} setter={setSelectedBackground} />
          <SelectionSection type="THEME" title="UI 테마" icon={Palette} current={selectedTheme} setter={setSelectedTheme} />
        </div>

        {/* 로그아웃 버튼 영역 */}
        <div className={`pt-4 border-t flex justify-center ${selectedTheme === 't1' ? 'border-slate-800' : 'border-slate-100'}`}>
          <button 
            type="button"
            onClick={() => onLogout()}
            className={`flex items-center justify-center space-x-2 py-2.5 px-6 text-red-500 font-bold rounded-xl transition-all border active:scale-95 text-xs shadow-sm cursor-pointer ${
              selectedTheme === 't1' ? 'bg-slate-800 border-red-900/30 hover:bg-red-900/20' : 'bg-white border-red-100 hover:bg-red-50'
            }`}
          >
            <LogOut size={14} />
            <span>서비스 로그아웃</span>
          </button>
        </div>

        {/* 하단 고정 버튼 영역 */}
        <div className={`fixed bottom-[3.5rem] left-0 right-0 mx-auto max-w-md px-6 pb-6 pt-12 z-30 bg-gradient-to-t ${selectedTheme === 't1' ? 'from-slate-900 via-slate-900/95 to-transparent' : 'from-white via-white/95 to-transparent'}`}>
          <div className="flex space-x-3">
            <button 
              onClick={onCancel} 
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold shadow-lg active:scale-95 transition-all ${
                selectedTheme === 't1' ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              취소
            </button>
            <button 
              onClick={handleSave} 
              className="flex-[2] py-3 px-4 bg-slate-900 text-white rounded-xl text-sm font-black shadow-xl flex items-center justify-center space-x-2 active:scale-95 transition-all hover:bg-blue-600"
            >
              <Save size={18} />
              <span>설정 저장</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;
