import React, { useState, useMemo } from 'react';
import { Animal, AnimalType, AgeGroup, AnimalSize } from '../types/animal';
import { Heart, Search, Filter, AlertCircle, MapPin, Sparkles, X } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

interface AnimalGalleryProps {
  animals: Animal[];
  onSelectAnimal: (animal: Animal) => void;
  favorites: string[];
  onToggleFavorite: (animalId: string) => void;
  isShowingFavoritesOnly: boolean;
  onClearFavoritesFilter: () => void;
}

export const AnimalGallery: React.FC<AnimalGalleryProps> = ({
  animals,
  onSelectAnimal,
  favorites,
  onToggleFavorite,
  isShowingFavoritesOnly,
  onClearFavoritesFilter,
}) => {
  const [selectedType, setSelectedType] = useState<AnimalType | 'all'>('all');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeGroup | 'all'>('all');
  const [selectedSize, setSelectedSize] = useState<AnimalSize | 'all'>('all');
  const [urgentOnly, setUrgentOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter logic
  const filteredAnimals = useMemo(() => {
    return animals.filter((animal) => {
      if (isShowingFavoritesOnly && !favorites.includes(animal.id)) {
        return false;
      }
      if (selectedType !== 'all' && animal.type !== selectedType) {
        return false;
      }
      if (selectedAgeGroup !== 'all' && animal.ageGroup !== selectedAgeGroup) {
        return false;
      }
      if (selectedSize !== 'all' && animal.size !== selectedSize) {
        return false;
      }
      if (urgentOnly && !animal.urgentNotice) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.trim().toLowerCase();
        const matchesName = animal.name.toLowerCase().includes(query);
        const matchesBreed = animal.breed.toLowerCase().includes(query);
        const matchesShelter = animal.shelterLocation.toLowerCase().includes(query);
        const matchesPersonality = animal.personalityTags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesName && !matchesBreed && !matchesShelter && !matchesPersonality) {
          return false;
        }
      }
      return true;
    });
  }, [animals, selectedType, selectedAgeGroup, selectedSize, urgentOnly, searchQuery, isShowingFavoritesOnly, favorites]);

  const resetFilters = () => {
    setSelectedType('all');
    setSelectedAgeGroup('all');
    setSelectedSize('all');
    setUrgentOnly(false);
    setSearchQuery('');
    if (isShowingFavoritesOnly) {
      onClearFavoritesFilter();
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Adopt Me Today</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              입양을 기다리는 소중한 천사들
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2">
              한 아이를 입양하는 것은 그 아이의 모든 세상을 구하는 일입니다. 평생의 동반자를 찾아보세요.
            </p>
          </div>

          {/* Quick Active Filter Pill or Reset */}
          <div className="flex items-center gap-3">
            {isShowingFavoritesOnly && (
              <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg text-xs font-bold text-rose-700">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                <span>내가 찜한 아이들만 표시 중</span>
                <button
                  type="button"
                  onClick={onClearFavoritesFilter}
                  className="hover:text-rose-900 text-rose-500 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <span className="text-xs text-neutral-500 tabular-nums">
              총 <strong className="text-neutral-900 font-bold">{filteredAnimals.length}</strong>마리 보호 중
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-xs mb-10 space-y-4">
          
          {/* Top row: Species Segments & Search Input */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Species Segmented Button */}
            <div className="inline-flex p-1 bg-neutral-100 rounded-xl">
              <button
                type="button"
                onClick={() => setSelectedType('all')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedType === 'all'
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                전체 아이들
              </button>
              <button
                type="button"
                onClick={() => setSelectedType('dog')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedType === 'dog'
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                강아지 🐶
              </button>
              <button
                type="button"
                onClick={() => setSelectedType('cat')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedType === 'cat'
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                고양이 🐱
              </button>
            </div>

            {/* Keyword Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="이름, 품종, 지역(예: 사하구, 수원, 마포)..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-neutral-50 hover:bg-neutral-100 focus:bg-white border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Bottom row: Sub-filters (Age, Size, Urgency Toggle) */}
          <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-neutral-400 flex items-center gap-1 font-medium mr-1">
                <Filter className="w-3.5 h-3.5" /> 상세 필터:
              </span>

              {/* Age select */}
              <select
                value={selectedAgeGroup}
                onChange={(e) => setSelectedAgeGroup(e.target.value as AgeGroup | 'all')}
                className="bg-neutral-50 border border-neutral-200 text-neutral-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-orange-500"
              >
                <option value="all">모든 연령대</option>
                <option value="puppy_kitten">1살 미만 (자견/자묘)</option>
                <option value="adult">1살 ~ 6살 (성견/성묘)</option>
                <option value="senior">7살 이상 (시니어)</option>
              </select>

              {/* Size select */}
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value as AnimalSize | 'all')}
                className="bg-neutral-50 border border-neutral-200 text-neutral-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-orange-500"
              >
                <option value="all">모든 체형 크기</option>
                <option value="small">소형 (5kg 미만)</option>
                <option value="medium">중형 (5~15kg)</option>
                <option value="large">대형 (15kg 이상)</option>
              </select>
            </div>

            {/* Urgency toggle button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUrgentOnly(!urgentOnly)}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors border ${
                  urgentOnly
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                }`}
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>안락사 임박 긴급 공고만</span>
              </button>

              {(selectedType !== 'all' || selectedAgeGroup !== 'all' || selectedSize !== 'all' || urgentOnly || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-neutral-500 hover:text-neutral-800 underline underline-offset-2 ml-1"
                >
                  초기화
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Gallery Grid */}
        {filteredAnimals.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-neutral-200/80 space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-neutral-100 text-neutral-400 flex items-center justify-center">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-neutral-800">조건에 부합하는 아이가 없습니다.</h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto">
              필터 조건을 변경하거나 검색어를 재입력해 보세요. 모든 아이들이 따뜻한 가족의 연락을 기다리고 있습니다.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 px-4 py-2 bg-neutral-900 text-white text-xs font-semibold rounded-xl hover:bg-neutral-800"
            >
              필터 전체 초기화
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAnimals.map((animal) => {
              const isFavorite = favorites.includes(animal.id);

              return (
                <Tilt3DCard
                  key={animal.id}
                  maxTilt={7}
                  scaleOnHover={1.02}
                  onClick={() => onSelectAnimal(animal)}
                  className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/80 hover:border-orange-300 hover:shadow-[0_24px_45px_-12px_rgba(234,88,12,0.18)] transition-shadow duration-300 cursor-pointer flex flex-col"
                >
                  {/* Card Image Slot with Scrim and Badges */}
                  <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden">
                    <img
                      src={animal.imageUrl}
                      alt={`${animal.name} - ${animal.breed} 유기동물 프로필`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />

                    {/* Urgent D-Day Badge */}
                    {animal.urgentNotice && animal.noticeDeadlineDays !== undefined && (
                      <div className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md flex items-center gap-1.5 animate-pulse">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>안락사 D-{animal.noticeDeadlineDays} 긴급</span>
                      </div>
                    )}

                    {/* Shelter Tag */}
                    <div className="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1 drop-shadow-md">
                      <MapPin className="w-3.5 h-3.5 text-orange-400" />
                      <span>{animal.shelterLocation}</span>
                    </div>

                    {/* Favorite Heart Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(animal.id);
                      }}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        isFavorite
                          ? 'bg-rose-500 text-white shadow-md scale-110'
                          : 'bg-white/80 hover:bg-white text-neutral-600 hover:text-rose-500'
                      }`}
                      aria-label="관심 동물 찜하기"
                    >
                      <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      {/* Name & Age Header */}
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-xl font-bold text-neutral-900 group-hover:text-orange-600 transition-colors">
                          {animal.name}
                        </h3>
                        <span className="text-xs text-neutral-500 font-medium">{animal.age}</span>
                      </div>

                      {/* Zero-Pill Unboxed Metadata with · separator */}
                      <div className="flex items-center gap-1.5 text-xs text-neutral-500 mt-1.5 flex-wrap">
                        <span className="font-medium text-neutral-700">{animal.breed}</span>
                        <span aria-hidden="true">·</span>
                        <span>{animal.gender}</span>
                        <span aria-hidden="true">·</span>
                        <span>{animal.sizeLabel}</span>
                      </div>

                      {/* Personality Quote */}
                      <p className="text-xs sm:text-sm text-neutral-600 mt-3 line-clamp-2 leading-relaxed bg-neutral-50 p-3 rounded-xl border border-neutral-100">
                        "{animal.personality}"
                      </p>

                      {/* Personality Inline Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {animal.personalityTags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] text-neutral-600 bg-neutral-100/90 px-2.5 py-0.5 rounded-md font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                      <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                        ✓ 접종 & 중성화 완료
                      </span>
                      <span className="text-xs font-bold text-orange-600 group-hover:underline underline-offset-2 flex items-center gap-1">
                        프로필 상세보기 →
                      </span>
                    </div>

                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
