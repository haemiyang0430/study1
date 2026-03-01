
import React, { useState } from 'react';
import { ShopItem, UserProfile, ItemType } from '../types';
import { Coins, Check, Lock, X, Sparkles, Info } from 'lucide-react';

interface Props {
  profile: UserProfile;
  items: ShopItem[];
  setItems: React.Dispatch<React.SetStateAction<ShopItem[]>>;
  updateGP: (amount: number) => void;
}

const GuardianShop: React.FC<Props> = ({ profile, items, setItems, updateGP }) => {
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ItemType | 'ALL'>('ALL');

  const handleBuy = (item: ShopItem) => {
    if (profile.gp >= item.price) {
      updateGP(-item.price);
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, owned: true } : i));
      setSelectedItem(prev => prev ? { ...prev, owned: true } : null);
      alert(`${item.name}을(를) 구매했습니다! 프로필 편집에서 확인하세요.`);
    } else {
      alert('GP가 부족합니다.');
    }
  };

  const filteredItems = activeFilter === 'ALL' ? items : items.filter(i => i.type === activeFilter);

  const FilterButton = ({ type, label }: { type: ItemType | 'ALL', label: string }) => (
    <button 
      onClick={() => setActiveFilter(type)}
      className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 transition-all ${
        activeFilter === type 
          ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
          : 'bg-white text-slate-400 border border-slate-100'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="p-5 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-800">가디언 상점</h2>
        <div className="bg-blue-100 px-3 py-1.5 rounded-full flex items-center text-blue-700 font-bold border border-blue-200">
          <Coins size={16} className="mr-1.5" />
          <span>{profile.gp.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
        <FilterButton type="ALL" label="전체" />
        <FilterButton type="AVATAR" label="아바타" />
        <FilterButton type="FRAME" label="프레임" />
        <FilterButton type="BACKGROUND" label="배경" />
        <FilterButton type="THEME" label="테마" />
      </div>

      <div className="grid grid-cols-2 gap-4 pb-20">
        {filteredItems.map(item => (
          <div 
            key={item.id} 
            onClick={() => setSelectedItem(item)}
            className="bg-white rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer active:scale-95"
          >
            <div className="h-32 bg-slate-50 relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              {item.owned && (
                <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full shadow-sm">
                  <Check size={10} strokeWidth={4} />
                </div>
              )}
              <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur-sm rounded text-[8px] text-white font-black uppercase tracking-widest">
                {item.type}
              </div>
            </div>
            <div className="p-3">
              <h3 className="text-sm font-bold text-slate-800 truncate">{item.name}</h3>
              <div className="mt-1 flex items-center text-blue-600 text-xs font-black">
                <Coins size={12} className="mr-1" />
                {item.price.toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/80 z-[60] flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
            <div className="relative h-64 bg-slate-100">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/40 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <span className="text-[10px] font-black uppercase tracking-widest bg-blue-600 px-2 py-0.5 rounded-full">{selectedItem.type}</span>
                <h3 className="text-2xl font-black mt-2">{selectedItem.name}</h3>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                  <Info size={12} className="mr-1" /> 상품 설명
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium italic">
                  "{selectedItem.description}"
                </p>
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 flex items-center space-x-3">
                <Sparkles size={20} className="text-blue-500" />
                <div>
                  <h4 className="text-xs font-bold text-blue-800">적용 효과</h4>
                  <p className="text-[11px] text-blue-600">
                    {selectedItem.type === 'AVATAR' && '프로필 아이콘이 이 이미지로 변경됩니다.'}
                    {selectedItem.type === 'FRAME' && '프로필 사진 테두리에 특별한 효과가 적용됩니다.'}
                    {selectedItem.type === 'BACKGROUND' && '앱 메인 화면의 배경 이미지가 변경됩니다.'}
                    {selectedItem.type === 'THEME' && '앱 전체의 색상 구성과 버튼 스타일이 변경됩니다.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">가격</span>
                  <div className="flex items-center text-blue-600 text-xl font-black">
                    <Coins size={20} className="mr-1" />
                    {selectedItem.price.toLocaleString()}
                  </div>
                </div>
                {selectedItem.owned ? (
                  <button disabled className="bg-slate-100 text-slate-400 py-4 px-8 rounded-2xl font-black flex items-center space-x-2">
                    <Check size={20} />
                    <span>보유 중</span>
                  </button>
                ) : (
                  <button 
                    onClick={() => handleBuy(selectedItem)}
                    className="bg-slate-900 text-white py-4 px-10 rounded-2xl font-black shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95"
                  >
                    구매하기
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuardianShop;
