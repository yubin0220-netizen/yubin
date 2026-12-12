import React, { useState, useEffect } from 'react';
import { ArrowRight, AlertTriangle, ShieldCheck, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

const HERO_PHOTOS = [
  {
    src: new URL('../assets/images/hero_adopt_dog_1794211269645.jpg', import.meta.url).href,
    alt: '구조된 믹스견과 고양이가 따뜻한 가정에서 평화롭게 휴식하는 모습',
  },
  {
    src: new URL('../assets/images/hero_adopt_family_walk_1796024039798.jpg', import.meta.url).href,
    alt: '가을 공원 산책길에서 입양된 구조견과 보호자가 환하게 웃으며 포옹하는 모습',
  },
  {
    src: new URL('../assets/images/hero_adopt_cat_window_1796024039574.jpg', import.meta.url).href,
    alt: '따뜻한 햇살이 드는 거실 창가에서 보호자의 손길을 받으며 쉬고 있는 구조묘',
  },
  {
    src: new URL('../assets/images/hero_adopt_cuddle_1796024040485.jpg', import.meta.url).href,
    alt: '포근한 니트 담요에 감싸여 보호자를 사랑스럽게 바라보는 작은 구조견',
  },
];

const HERO_PHOTO_STORAGE_KEY = 'pawforward_hero_photo_idx';

interface HeroProps {
  onOpenFriends3D: () => void;
  onOpenChecklist3D: () => void;
  totalAvailableCount: number;
  urgentCount: number;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenFriends3D,
  onOpenChecklist3D,
  totalAvailableCount,
  urgentCount,
}) => {
  const [heroPhotoIdx] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(HERO_PHOTO_STORAGE_KEY);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed < HERO_PHOTOS.length) {
          return (parsed + 1) % HERO_PHOTOS.length;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return 0;
  });

  useEffect(() => {
    try {
      localStorage.setItem(HERO_PHOTO_STORAGE_KEY, String(heroPhotoIdx));
    } catch {
      // Ignore storage write errors
    }
  }, [heroPhotoIdx]);

  const currentHeroPhoto = HERO_PHOTOS[heroPhotoIdx] || HERO_PHOTOS[0];
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-amber-50/30 to-[#FAFAF7]">
      {/* 1. Urgent Impact Alert Banner */}
      <div className="bg-rose-600 text-white py-2.5 px-4 text-xs sm:text-sm font-semibold shadow-inner">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center flex-wrap">
          <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />
          <span>
            지금 이 순간에도 <strong className="underline underline-offset-4 decoration-amber-300 font-extrabold">하루 평균 300마리</strong>의 동물이 버려집니다.
            펫숍 대신 <span className="font-extrabold text-amber-200">입양</span>으로 한 생명의 온 세상을 밝혀주세요.
          </span>
        </div>
      </div>

      {/* 2. Hero Split Viewport */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Campaign Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 text-orange-800 text-xs sm:text-sm font-bold border border-orange-200">
              <Sparkles className="w-4 h-4 text-orange-600" />
              <span>유기동물 평생 가족 맺기 캠페인</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight leading-[1.25]">
              돈으로 생명을 사지 마세요.<br />
              <span className="text-orange-600 relative inline-block">
                "사지 말고, 따뜻한 가족이 되어주세요"
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-400" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                  <path d="M2 9C60 2 140 2 198 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl font-normal">
              쇼윈도 유리장 속 번식견 대신, 오늘 하루도 보호소 차가운 바닥에서 애타게 당신을 기다리는 아이들의 손을 잡아주세요. 
              PawForward는 구조된 아이들이 다시는 버림받지 않도록 신뢰할 수 있는 입양 매칭과 사후 케어를 전액 비영리로 지원합니다.
            </p>

            {/* Quick Urgent Count Pill & Direct CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenFriends3D}
                className="px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-base shadow-[0_4px_0_0_#C2410C] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#C2410C] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <span>입양 대기 친구들 만나기 ({totalAvailableCount}마리)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenChecklist3D}
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-800 font-bold text-sm shadow-[0_4px_0_0_#D4D4D4] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#D4D4D4] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>입양 전 자가진단 해보기</span>
              </button>
            </div>

            {/* Trust Bullet Items */}
            <div className="pt-4 flex items-center gap-6 text-xs sm:text-sm text-neutral-500">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% 기본 건강검진 완료</span>
              </div>
              <span className="text-neutral-300" aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-orange-500" />
                <span>6개월 행동교정 전문 케어</span>
              </div>
              <span className="text-neutral-300" aria-hidden="true">·</span>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-rose-600">긴급 안락사 임박 {urgentCount}마리</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero High-Impact Visual Card */}
          <div className="lg:col-span-5 relative">
            <Tilt3DCard maxTilt={6} scaleOnHover={1.015} className="group">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.28)] border-4 border-white bg-white">
                <img
                  src={currentHeroPhoto.src}
                  alt={currentHeroPhoto.alt}
                  className="w-full h-[380px] sm:h-[420px] object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-wider font-semibold text-orange-300">Rescued & Loved</p>
                  <h3 className="text-lg sm:text-xl font-bold mt-0.5">
                    "우리는 당신의 평생 가족이 될 준비가 되었습니다."
                  </h3>
                  <p className="text-xs text-neutral-200 mt-1 line-clamp-2">
                    작은 배려와 입양이 한 유기동물의 세상을 영원히 바꿉니다.
                  </p>
                </div>

                {/* Floating urgent badge on image */}
                <div className="absolute top-4 right-4 bg-rose-600/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 animate-pulse">
                  <span>골든타임 14일의 기적</span>
                </div>
              </div>
            </Tilt3DCard>
          </div>

        </div>

        {/* 3. Full-Width Proof Metric Strip */}
        <div className="mt-14 pt-8 border-t border-orange-200/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-2xl bg-white/80 border border-orange-100 shadow-xs flex flex-col items-center justify-center">
            <div className="text-2xl sm:text-3xl font-black text-orange-600 tabular-nums leading-tight tracking-tight">4,820+</div>
            <div className="text-xs sm:text-sm font-semibold text-neutral-700 mt-1.5">새 가족을 만난 아이들</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">누적 입양 성사 건수</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-orange-100 shadow-xs flex flex-col items-center justify-center">
            <div className="text-2xl sm:text-3xl font-black text-rose-600 tabular-nums leading-tight tracking-tight">14일</div>
            <div className="text-xs sm:text-sm font-semibold text-neutral-700 mt-1.5">안락사 공고 골든타임</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">보호소 법적 공고 기간</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-orange-100 shadow-xs flex flex-col items-center justify-center">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 tabular-nums leading-tight tracking-tight">100%</div>
            <div className="text-xs sm:text-sm font-semibold text-neutral-700 mt-1.5">건강검진 & 중성화 원칙</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">예방접종 및 진료 기록 공개</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 border border-orange-100 shadow-xs flex flex-col items-center justify-center">
            <div className="text-2xl sm:text-3xl font-black text-neutral-900 tabular-nums leading-tight tracking-tight">38개소</div>
            <div className="text-xs sm:text-sm font-semibold text-neutral-700 mt-1.5">전국 협력 지자체 보호소</div>
            <div className="text-[11px] text-neutral-400 mt-0.5">투명한 공식 공공 연계</div>
          </div>
        </div>
      </section>
    </div>
  );
};
