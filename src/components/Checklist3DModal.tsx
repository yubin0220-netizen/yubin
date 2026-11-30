import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CHECKLIST_QUESTIONS } from '../data/animals';
import {
  X,
  CheckSquare,
  Square,
  Sparkles,
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Heart,
} from 'lucide-react';

interface Checklist3DModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkedItems: number[];
  onToggleCheck: (id: number) => void;
  onOpenApplyModal: () => void;
  onScrollToProcess: () => void;
}

export const Checklist3DModal: React.FC<Checklist3DModalProps> = ({
  isOpen,
  onClose,
  checkedItems,
  onToggleCheck,
  onOpenApplyModal,
  onScrollToProcess,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const total = CHECKLIST_QUESTIONS.length;
  const count = checkedItems.length;
  const percentage = Math.round((count / total) * 100);
  const isAllChecked = count === total;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="checklist-3d-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-neutral-950/70 backdrop-blur-md"
        >
          <motion.div
            key="checklist-3d-card"
            initial={{ opacity: 0, scale: 0.86, rotateX: 18, y: 40 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateX: -12, y: 24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 23 }}
            style={{ transformPerspective: 1300, transformStyle: 'preserve-3d' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-white rounded-3xl shadow-[0_35px_80px_-15px_rgba(0,0,0,0.5)] border border-orange-200/70 overflow-hidden my-6 max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-orange-100 bg-gradient-to-r from-orange-50/80 via-amber-50/50 to-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-[0_3px_0_0_#065F46]">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-neutral-900">
                    입양 전 3D 준비도 자가진단
                  </h3>
                  <p className="text-[11px] sm:text-xs text-neutral-500">
                    15년 이상의 평생 약속, 다섯 가지 질문을 하나씩 눌러 점검해 보세요
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors"
                aria-label="닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 bg-[#FFFDF9]">
              {/* Interactive 3D Score Gauge Card */}
              <motion.div
                layout
                className={`p-5 rounded-2xl border-2 transition-colors shadow-sm ${
                  isAllChecked
                    ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-300'
                    : 'bg-white border-orange-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className={`w-4 h-4 ${isAllChecked ? 'text-emerald-600' : 'text-orange-500'}`} />
                    <span className="text-xs sm:text-sm font-extrabold text-neutral-900">
                      현재 나의 입양 준비 지수
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                    <span className={`text-2xl font-black ${isAllChecked ? 'text-emerald-600' : 'text-orange-600'}`}>
                      {percentage}%
                    </span>
                    <span className="text-xs text-neutral-500">
                      ({count}/{total} 완료)
                    </span>
                  </div>
                </div>

                <div className="w-full h-3 bg-neutral-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${percentage}%` }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                    className={`h-full rounded-full ${
                      isAllChecked
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                        : 'bg-gradient-to-r from-orange-400 to-amber-500'
                    }`}
                  />
                </div>

                <p className="text-xs text-neutral-600 mt-3 font-medium">
                  {isAllChecked
                    ? '5가지 항목이 모두 준비되었습니다! 이제 따뜻한 가족을 기다리는 아이를 만나러 가볼까요?'
                    : count >= 3
                    ? '거의 준비되셨습니다. 남은 항목들을 가족과 함께 확인한 뒤 신청해 보세요.'
                    : '체크되지 않은 항목에 대해 가족들과 충분히 상의한 후 입양을 진행해 주세요.'}
                </p>
              </motion.div>

              {/* 3D Interactive Check Cards */}
              <div className="space-y-3">
                {CHECKLIST_QUESTIONS.map((q, index) => {
                  const checked = checkedItems.includes(q.id);
                  return (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, y: 16, rotateX: 10 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        delay: index * 0.05,
                        type: 'spring',
                        stiffness: 260,
                        damping: 22,
                      }}
                      whileHover={{ y: -3, scale: 1.01 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => onToggleCheck(q.id)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer flex items-start gap-3.5 transition-colors ${
                        checked
                          ? 'bg-white border-orange-400 shadow-[0_8px_20px_-6px_rgba(249,115,22,0.25)]'
                          : 'bg-white/75 border-neutral-200 hover:border-orange-200 shadow-xs'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {checked ? (
                          <CheckSquare className="w-5 h-5 fill-orange-400 text-neutral-900" />
                        ) : (
                          <Square className="w-5 h-5 text-neutral-400" />
                        )}
                      </span>

                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className={`text-sm font-bold ${checked ? 'text-neutral-900' : 'text-neutral-700'}`}>
                            0{q.id}. {q.title}
                          </h4>
                          {checked && (
                            <span className="text-[11px] font-bold text-emerald-700 shrink-0">
                              ✓ 확인 완료
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-500 leading-relaxed">
                          {q.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 bg-white border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onScrollToProcess();
                }}
                className="text-xs font-bold text-neutral-500 hover:text-orange-600 flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>입양 4단계 절차 자세히 보기</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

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
                    onOpenApplyModal();
                  }}
                  className="flex-2 sm:flex-initial px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold shadow-[0_4px_0_0_#C2410C] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>입양 신청서 작성하기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
