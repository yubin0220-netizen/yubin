import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Animal } from '../types/animal';
import { X, Heart, Share2, MapPin, Calendar, ShieldCheck, AlertTriangle, Check, ArrowRight, UserCheck } from 'lucide-react';

interface AnimalDetailModalProps {
  animal: Animal | null;
  onClose: () => void;
  onApplyForAnimal: (animal: Animal) => void;
  isFavorite: boolean;
  onToggleFavorite: (animalId: string) => void;
  onShare: (animal: Animal) => void;
}

export const AnimalDetailModal: React.FC<AnimalDetailModalProps> = ({
  animal,
  onClose,
  onApplyForAnimal,
  isFavorite,
  onToggleFavorite,
  onShare,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {animal && (
        <motion.div
          key="detail-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-neutral-950/70 backdrop-blur-md"
        >
          <motion.div
            key={animal.id}
            initial={{ opacity: 0, scale: 0.86, rotateX: 16, y: 36 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateX: -12, y: 20 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            style={{ transformPerspective: 1300, transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-3xl bg-white rounded-3xl shadow-[0_35px_80px_-15px_rgba(0,0,0,0.5)] border border-orange-200/60 overflow-hidden my-8 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Sticky Modal Top Bar with Close */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShare(animal)}
            className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-neutral-700 hover:text-orange-600 flex items-center justify-center shadow-md transition-colors"
            title="공유하기"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite(animal.id)}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
              isFavorite
                ? 'bg-rose-500 text-white'
                : 'bg-white/90 hover:bg-white text-neutral-700 hover:text-rose-500'
            }`}
            title="관심 등록"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-neutral-700 hover:text-neutral-900 flex items-center justify-center shadow-md transition-colors"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Container */}
        <div className="overflow-y-auto flex-1">
          {/* Main Visual Header */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-neutral-100">
            <img
              src={animal.imageUrl}
              alt={`${animal.name} 상세 사진`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Urgent Badge if applicable */}
            {animal.urgentNotice && animal.noticeDeadlineDays !== undefined && (
              <div className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>안락사 공고 D-{animal.noticeDeadlineDays} 긴급 입양 대상</span>
              </div>
            )}

            {/* Floating Title on Scrim */}
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-orange-300">
                <span>{animal.breed}</span>
                <span>·</span>
                <span>{animal.type === 'dog' ? '반려견' : '반려묘'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">{animal.name}</h2>
              <p className="text-xs sm:text-sm text-neutral-200 line-clamp-1">"{animal.personality}"</p>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 sm:p-8 space-y-8">
            
            {/* Quick Fact Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-neutral-50 p-4 rounded-2xl border border-neutral-100 text-xs">
              <div>
                <span className="text-neutral-400 block font-medium">추정 나이</span>
                <strong className="text-neutral-900 font-bold text-sm">{animal.age}</strong>
              </div>
              <div>
                <span className="text-neutral-400 block font-medium">성별 및 중성화</span>
                <strong className="text-neutral-900 font-bold text-sm">{animal.gender}</strong>
              </div>
              <div>
                <span className="text-neutral-400 block font-medium">체격 / 몸무게</span>
                <strong className="text-neutral-900 font-bold text-sm">{animal.weight}</strong>
              </div>
              <div>
                <span className="text-neutral-400 block font-medium">입소 보호소</span>
                <strong className="text-neutral-900 font-bold text-sm truncate block">{animal.shelterName}</strong>
              </div>
            </div>

            {/* Health & Medical Status */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>건강 검진 및 의료 현황</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-2.5 text-xs">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <div>
                    <span className="text-emerald-950 font-bold">기본 예방접종</span>
                    <p className="text-emerald-700 text-[11px]">{animal.vaccinated ? '접종 완료' : '진행 예정'}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-2.5 text-xs">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <div>
                    <span className="text-emerald-950 font-bold">중성화 수술</span>
                    <p className="text-emerald-700 text-[11px]">{animal.neutered ? '수술 완료' : '상담 후 지원'}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center gap-2.5 text-xs">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <div>
                    <span className="text-emerald-950 font-bold">심장사상충 / 범백</span>
                    <p className="text-emerald-700 text-[11px]">{animal.heartwormNegative ? '음성 판정' : '치료 완료'}</p>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-50 text-xs text-neutral-700 leading-relaxed border border-neutral-100">
                <strong className="text-neutral-900">상세 소견: </strong>
                {animal.health}
              </div>
            </div>

            {/* Rescue Story */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-neutral-900">
                {animal.name}의 구조 이야기
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
                {animal.rescueStory}
              </p>
            </div>

            {/* Daily Routine & Foster Care Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-2">
                <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-700" />
                  <span>하루 일과 및 습관</span>
                </h4>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  {animal.dailyNotes}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-100 space-y-2">
                <h4 className="text-xs font-bold text-orange-900 uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-orange-700" />
                  <span>임시보호자 한마디</span>
                </h4>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  {animal.fosterNotes}
                </p>
              </div>
            </div>

            {/* Shelter Notice Info */}
            <div className="flex items-center justify-between text-xs text-neutral-500 pt-2 border-t border-neutral-100">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <span>위치: {animal.shelterLocation} ({animal.shelterName})</span>
              </div>
              <div>
                <span>입소 등록일: {animal.intakeDate}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Sticky Bottom Action */}
        <div className="p-4 sm:p-5 bg-white border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-neutral-500 text-center sm:text-left">
            <span className="font-semibold text-neutral-800">{animal.name}</span>의 새로운 삶을 시작해 줄 가족을 찾고 있습니다.
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-neutral-300 text-neutral-700 text-xs sm:text-sm font-semibold hover:bg-neutral-50"
            >
              닫기
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onApplyForAnimal(animal);
              }}
              className="flex-2 sm:flex-initial px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold shadow-[0_3px_0_0_#C2410C] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <span>{animal.name} 입양 신청서 작성하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
