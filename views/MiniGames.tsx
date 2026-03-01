
import React from 'react';
import { Gamepad2, Lock, Play } from 'lucide-react';

interface Props {
  allTasksDone: boolean;
}

const MiniGames: React.FC<Props> = ({ allTasksDone }) => {
  const games = [
    { id: 1, name: '브레인 퍼즐', description: '논리력을 키우는 10분 퍼즐', image: 'https://picsum.photos/seed/puzzle/200/200', unlocked: true },
    { id: 2, name: '가디언 런', description: '오늘의 복습 단어 피하기', image: 'https://picsum.photos/seed/run/200/200', unlocked: false },
    { id: 3, name: '매쓰 히어로', description: '암산으로 적을 무찌르자', image: 'https://picsum.photos/seed/math/200/200', unlocked: false },
  ];

  return (
    <div className="p-5 space-y-6">
      <div className="flex items-center space-x-2">
        <Gamepad2 className="text-blue-600" size={28} />
        <h2 className="text-2xl font-black text-slate-800">보상 미니게임</h2>
      </div>

      {!allTasksDone && (
        <div className="bg-blue-600 rounded-2xl p-5 text-white shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-xl">
            <Lock size={24} />
          </div>
          <div>
            <h3 className="font-bold">학습 완료 후 잠금 해제!</h3>
            <p className="text-xs text-blue-100 mt-1">오늘의 모든 학습 계획을 완료해야 게임을 플레이할 수 있습니다.</p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {games.map(game => (
          <div key={game.id} className={`relative bg-white rounded-2xl border overflow-hidden flex transition-all ${!allTasksDone && !game.unlocked ? 'opacity-70' : 'hover:shadow-md'}`}>
            <div className="w-28 h-28 shrink-0">
              <img src={game.image} alt={game.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex flex-col justify-center flex-1">
              <h3 className="font-bold text-slate-800">{game.name}</h3>
              <p className="text-xs text-slate-400 mt-1">{game.description}</p>
              
              <div className="mt-3">
                {allTasksDone || game.unlocked ? (
                  <button className="bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center">
                    <Play size={10} fill="white" className="mr-1" /> 플레이 시작
                  </button>
                ) : (
                  <div className="flex items-center text-slate-400 text-[10px] font-bold">
                    <Lock size={10} className="mr-1" /> 잠김 (퀘스트 미완료)
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MiniGames;
