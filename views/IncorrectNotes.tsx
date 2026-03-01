
import React, { useState, useRef, useEffect } from 'react';
import { Note, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { Camera, Search, Filter, Plus, Calendar, BookOpenCheck, X as CloseIcon, RefreshCw, Check, Trash2 } from 'lucide-react';

interface Props {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
}

const IncorrectNotes: React.FC<Props> = ({ notes, setNotes }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [newNote, setNewNote] = useState({ category: Category.MATH, memo: '', imageUrl: '' });
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' }, 
        audio: false 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraOpen(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("카메라에 접근할 수 없습니다. 권한을 확인해주세요.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setNewNote(prev => ({ ...prev, imageUrl: dataUrl }));
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewNote(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const saveNote = () => {
    if (!newNote.imageUrl) {
      alert('문제를 촬영하거나 업로드해주세요.');
      return;
    }
    const note: Note = {
      id: Date.now().toString(),
      category: newNote.category,
      imageUrl: newNote.imageUrl,
      memo: newNote.memo,
      date: new Date().toLocaleDateString()
    };
    const updatedNotes = [note, ...notes];
    setNotes(updatedNotes);
    localStorage.setItem('guardian_notes', JSON.stringify(updatedNotes));
    setIsAdding(false);
    setNewNote({ category: Category.MATH, memo: '', imageUrl: '' });
  };

  const deleteNote = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // 카드 클릭 이벤트(상세보기) 방지
    if (window.confirm('이 오답 노트를 삭제할까요?')) {
      const updatedNotes = notes.filter(n => n.id !== id);
      setNotes(updatedNotes);
      localStorage.setItem('guardian_notes', JSON.stringify(updatedNotes));
      if (selectedNote?.id === id) {
        setSelectedNote(null);
      }
    }
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="p-5 flex flex-col h-full space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-800">오답 가디언</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 text-white p-2.5 rounded-full shadow-lg hover:bg-blue-500 transition-all active:scale-90"
        >
          <Plus size={24} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {notes.length === 0 ? (
          <div className="col-span-2 py-12 text-center text-slate-400">
            <BookOpenCheck size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-sm font-medium">등록된 오답 노트가 없습니다.</p>
            <p className="text-xs">상단의 + 버튼을 눌러 추가해보세요.</p>
          </div>
        ) : (
          notes.map(note => (
            <div 
              key={note.id} 
              onClick={() => setSelectedNote(note)}
              className="bg-white rounded-xl border overflow-hidden shadow-sm flex flex-col cursor-pointer active:scale-[0.98] transition-all hover:border-blue-300 relative group"
            >
              <div className="h-40 bg-slate-100 relative">
                <img src={note.imageUrl} alt="Problem" className="w-full h-full object-cover" />
                {/* 목록에서 바로 삭제 버튼 */}
                <button 
                  onClick={(e) => deleteNote(e, note.id)}
                  className="absolute top-2 right-2 bg-black/40 backdrop-blur-md text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="p-3 space-y-2">
                <div className="flex justify-between items-center">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${CATEGORY_COLORS[note.category]}`}>
                    {note.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">{note.date}</span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{note.memo || '입력된 메모가 없습니다.'}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Note Detail Modal */}
      {selectedNote && (
        <div className="fixed inset-0 bg-black/80 z-[110] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="p-4 flex justify-between items-center border-b">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${CATEGORY_COLORS[selectedNote.category]}`}>
                  {selectedNote.category}
                </span>
                <span className="text-xs text-slate-400 font-bold">{selectedNote.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={(e) => deleteNote(e, selectedNote.id)}
                  className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
                <button 
                  onClick={() => setSelectedNote(null)}
                  className="p-2 text-slate-400"
                >
                  <CloseIcon size={24} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto custom-scroll">
              <img src={selectedNote.imageUrl} alt="Detail" className="w-full h-auto" />
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">메모 & 원인 분석</label>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">
                      {selectedNote.memo || '작성된 메모가 없습니다.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-slate-50 border-t">
              <button 
                onClick={() => setSelectedNote(null)}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-sm active:scale-[0.98] transition-all"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Camera UI Overlay */}
      {isCameraOpen && (
        <div className="fixed inset-0 bg-black z-[100] flex flex-col">
          <div className="p-4 flex justify-between items-center text-white">
            <h3 className="font-bold">문제 촬영</h3>
            <button onClick={stopCamera}><CloseIcon size={24} /></button>
          </div>
          <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-10 border-2 border-white/30 rounded-xl pointer-events-none flex items-center justify-center">
              <div className="text-white/50 text-[10px] font-bold uppercase tracking-widest bg-black/20 px-2 py-1 rounded">가이드에 맞춰 촬영하세요</div>
            </div>
          </div>
          <div className="p-8 flex justify-center items-center bg-black">
            <button 
              onClick={takePhoto}
              className="w-20 h-20 bg-white rounded-full border-8 border-slate-300 active:scale-90 transition-transform shadow-2xl"
            />
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

      {/* Add Note Modal Overlay */}
      {isAdding && !isCameraOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 space-y-6 shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">오답 추가</h3>
              <button onClick={() => setIsAdding(false)} className="text-slate-400"><CloseIcon size={24} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">과목 선택</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(Category).map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setNewNote(prev => ({ ...prev, category: cat }))}
                      className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                        newNote.category === cat ? 'bg-blue-50 border-blue-500 text-blue-600' : 'bg-white border-slate-200 text-slate-500'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">문제 촬영/업로드</label>
                {newNote.imageUrl ? (
                  <div className="relative h-48 rounded-xl overflow-hidden border group">
                    <img src={newNote.imageUrl} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                      <button 
                        onClick={startCamera}
                        className="p-2 bg-white rounded-full text-slate-900 shadow-lg"
                      >
                        <RefreshCw size={18} />
                      </button>
                      <button 
                        onClick={() => setNewNote(prev => ({ ...prev, imageUrl: '' }))}
                        className="p-2 bg-red-500 rounded-full text-white shadow-lg"
                      >
                        <CloseIcon size={18} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={startCamera}
                      className="flex flex-col items-center justify-center h-40 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-colors"
                    >
                      <Camera size={32} className="text-blue-500 mb-2" />
                      <span className="text-[11px] text-slate-600 font-bold">지금 촬영</span>
                    </button>
                    <label className="flex flex-col items-center justify-center h-40 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                      <Plus size={32} className="text-slate-300 mb-2" />
                      <span className="text-[11px] text-slate-600 font-bold">파일 선택</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                    </label>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">실수 원인 / 개념 메모</label>
                <textarea 
                  value={newNote.memo}
                  onChange={e => setNewNote(prev => ({ ...prev, memo: e.target.value }))}
                  placeholder="예: 계산 실수, 미분 계수 정의 혼동 등"
                  className="w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[80px]"
                ></textarea>
              </div>
            </div>

            <button 
              onClick={saveNote}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center space-x-2 shadow-xl active:scale-[0.98]"
            >
              <Check size={20} />
              <span>노트 저장하기</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IncorrectNotes;
