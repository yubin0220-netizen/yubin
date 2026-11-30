import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Animal, AnimalType } from '../types/animal';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  AlertCircle,
  ArrowRight,
  ArrowDown,
  Sparkles,
} from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

interface Friends3DShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  animals: Animal[];
  favorites: string[];
  onToggleFavorite: (animalId: string) => void;
  onSelectAnimalDetail: (animal: Animal) => void;
  onApplyForAnimal: (animal: Animal) => void;
  onScrollToGallery: () => void;
}

export const Friends3DShowcaseModal: React.FC<Friends3DShowcaseModalProps> = ({
  isOpen,
  onClose,
  animals,
  favorites,
  onToggleFavorite,
  onSelectAnimalDetail,
  onApplyForAnimal,
  onScrollToGallery,
}) => {
  const [filterType, setFilterType] = useState<AnimalType | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const visibleAnimals = useMemo(() => {
    if (filterType === 'all') return animals;
    return animals.filter((a) => a.type === filterType);
  }, [animals, filterType]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filterType, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % visibleAnimals.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + visibleAnimals.length) % visibleAnimals.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, visibleAnimals.length, onClose]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + visibleAnimals.length) % visibleAnimals.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % visibleAnimals.length);
  };

  const activeAnimal = visibleAnimals[activeIndex] || visibleAnimals[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="friends-3d-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-neutral-950/75 backdrop-blur-md"
        >
          <motion.div
            key="friends-3d-stage"
            initial={{ opacity: 0, scale: 0.86, rotateX: 18, y: 40 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateX: -12, y: 24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            style={{ transformPerspective: 1400, transformStyle: 'preserve-3d' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-gradient-to-b from-[#FFFDF9] to-[#FAF4EA] rounded-3xl shadow-[0_35px_80px_-15px_rgba(0,0,0,0.55)] border border-orange-200/70 overflow-hidden my-4 flex flex-col"
          >
            {/* Header Bar */}
            <div className="px-5 sm:px-8 py-4 border-b border-orange-100 bg-white/80 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-[0_3px_0_0_#C2410C]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-neutral-900">
                    입양 대기 친구들 3D 만나보기
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    카드를 좌우로 넘기거나 마우스를 올려 아이들을 입체적으로 살펴보세요
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Species Filter Tabs */}
                <div className="inline-flex p-1 bg-neutral-100 rounded-xl text-xs">
                  <button
                    type="button"
                    onClick={() => setFilterType('all')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap ${
                      filterType === 'all'
                        ? 'bg-white text-neutral-900 shadow-xs'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    전체 ({animals.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterType('dog')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap ${
                      filterType === 'dog'
                        ? 'bg-orange-500 text-white shadow-xs'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    강아지 ({animals.filter((a) => a.type === 'dog').length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterType('cat')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all whitespace-nowrap ${
                      filterType === 'cat'
                        ? 'bg-orange-500 text-white shadow-xs'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    고양이 ({animals.filter((a) => a.type === 'cat').length})
                  </button>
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
            </div>

            {/* 3D Coverflow Stage */}
            <div className="relative py-8 sm:py-10 px-4 overflow-hidden">
              {/* Ambient warm 3D stage glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 bg-radial from-orange-200/40 via-amber-100/20 to-transparent blur-2xl"
              />

              <div
                className="relative h-[430px] sm:h-[450px] flex items-center justify-center"
                style={{ perspective: '1300px', transformStyle: 'preserve-3d' }}
              >
                {visibleAnimals.map((animal, idx) => {
                  const total = visibleAnimals.length;
                  let offset = idx - activeIndex;
                  if (offset > total / 2) offset -= total;
                  if (offset < -total / 2) offset += total;

                  const isCenter = offset === 0;
                  const absOffset = Math.abs(offset);
                  const isVisible = absOffset <= 2;

                  if (!isVisible) return null;

                  const isFav = favorites.includes(animal.id);

                  return (
                    <motion.div
                      key={animal.id}
                      initial={false}
                      animate={{
                        x: offset * 230,
                        scale: isCenter ? 1 : absOffset === 1 ? 0.82 : 0.66,
                        rotateY: offset * -24,
                        z: isCenter ? 40 : -absOffset * 90,
                        opacity: isCenter ? 1 : absOffset === 1 ? 0.72 : 0.35,
                      }}
                      transition={{ type: 'spring', stiffness: 250, damping: 26 }}
                      style={{
                        zIndex: 30 - absOffset * 10,
                        transformStyle: 'preserve-3d',
                      }}
                      onClick={() => {
                        if (!isCenter) {
                          setActiveIndex(idx);
                        }
                      }}
                      className={`absolute w-[290px] sm:w-[360px] ${
                        isCenter ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      {isCenter ? (
                        <Tilt3DCard maxTilt={9} scaleOnHover={1.015} className="group">
                          <div className="bg-white rounded-3xl overflow-hidden border-2 border-orange-200 shadow-[0_25px_50px_-12px_rgba(234,88,12,0.28)]">
                            {/* Photo */}
                            <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden">
                              <img
                                src={animal.imageUrl}
                                alt={`${animal.name} - ${animal.breed}`}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                              {animal.urgentNotice && animal.noticeDeadlineDays !== undefined && (
                                <div className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                                  <AlertCircle className="w-3.5 h-3.5" />
                                  <span>안락사 D-{animal.noticeDeadlineDays}</span>
                                </div>
                              )}

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleFavorite(animal.id);
                                }}
                                className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-transform active:scale-90 ${
                                  isFav
                                    ? 'bg-rose-500 text-white'
                                    : 'bg-white/90 text-neutral-600 hover:text-rose-500'
                                }`}
                                aria-label="관심 동물 찜하기"
                              >
                                <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                              </button>

                              <div className="absolute bottom-3 left-4 right-4 text-white flex items-end justify-between gap-2">
                                <div>
                                  <div className="text-[11px] font-semibold text-orange-200">
                                    {animal.breed} · {animal.age}
                                  </div>
                                  <h4 className="text-2xl font-black leading-tight">{animal.name}</h4>
                                </div>
                                <div className="text-[11px] text-neutral-100 flex items-center gap-1 shrink-0">
                                  <MapPin className="w-3.5 h-3.5 text-orange-300" />
                                  <span>{animal.shelterLocation}</span>
                                </div>
                              </div>
                            </div>

                            {/* Body */}
                            <div className="p-5 space-y-3.5">
                              <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                                "{animal.personality}"
                              </p>

                              <div className="flex items-center gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    onSelectAnimalDetail(animal);
                                  }}
                                  className="flex-1 py-2.5 px-3 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800 text-xs font-bold transition-colors whitespace-nowrap"
                                >
                                  상세 프로필 보기
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    onApplyForAnimal(animal);
                                  }}
                                  className="flex-1 py-2.5 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-[0_3px_0_0_#C2410C] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
                                >
                                  <span>입양 신청하기</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </Tilt3DCard>
                      ) : (
                        <div className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-xl select-none">
                          <div className="relative aspect-[4/3] bg-neutral-100">
                            <img
                              src={animal.imageUrl}
                              alt={animal.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-4 text-white">
                              <div className="text-[11px] text-orange-200">{animal.breed}</div>
                              <h4 className="text-lg font-black">{animal.name}</h4>
                            </div>
                          </div>
                          <div className="p-4 text-xs text-neutral-500 truncate">
                            {animal.personality}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Left / Right 3D Stage Controls */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="이전 친구"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-orange-500 text-neutral-800 hover:text-white border border-neutral-200 shadow-lg flex items-center justify-center transition-all active:scale-90"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="다음 친구"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-white/95 hover:bg-orange-500 text-neutral-800 hover:text-white border border-neutral-200 shadow-lg flex items-center justify-center transition-all active:scale-90"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Dot Pagination + Scroll to Full Grid */}
            <div className="px-6 py-4 bg-white border-t border-orange-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Animal Quick Thumbnail Dots */}
              <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1">
                {visibleAnimals.map((a, idx) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                      idx === activeIndex
                        ? 'bg-orange-500 text-white shadow-sm scale-105'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {a.name}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onScrollToGallery();
                }}
                className="text-xs font-bold text-neutral-600 hover:text-orange-600 flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>아래 전체 갤러리에서 필터로 보기</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
