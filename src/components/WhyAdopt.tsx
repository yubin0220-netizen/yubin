import React from 'react';
import {
  XCircle,
  CheckCircle2,
  Shield,
  RefreshCw,
  Stethoscope,
  Gift,
  ArrowRight,
  Sparkles,
  Check,
} from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

interface WhyAdoptProps {
  onOpenApplyModal: () => void;
  onOpenFriends3D: () => void;
}

const GUARANTEES = [
  {
    num: '01',
    badge: '100% 완료 인계',
    title: '의료 검진 및 중성화 완료',
    summary: '종합백신, 심장사상충 검사, 중성화 수술과 내장형 마이크로칩 동물등록까지 완료 후 안전하게 인계합니다.',
    highlights: ['전 항목 진료 기록부 투명 공개', '내장형 동물등록 수수료 지원'],
    icon: Stethoscope,
    accentText: 'text-orange-300',
    accentBg: 'bg-orange-500/20',
    accentBorder: 'border-orange-400/40',
    glowClass: 'hover:border-orange-400/70 hover:shadow-[0_20px_45px_-12px_rgba(249,115,22,0.35)]',
  },
  {
    num: '02',
    badge: '6개월 무료 지원',
    title: '전문 훈련사 1:1 행동 케어',
    summary: '입양 초기 분리불안, 배변 습관, 산책 적응을 돕는 전문 훈련사의 온·오프라인 맞춤 코칭을 지원합니다.',
    highlights: ['방문·화상 1:1 행동 상담 바우처', '전담 입양 매니저 상시 매칭'],
    icon: Shield,
    accentText: 'text-emerald-300',
    accentBg: 'bg-emerald-500/20',
    accentBorder: 'border-emerald-400/40',
    glowClass: 'hover:border-emerald-400/70 hover:shadow-[0_20px_45px_-12px_rgba(16,185,129,0.32)]',
  },
  {
    num: '03',
    badge: '평생 최대 20% 할인',
    title: '협력 동물병원 진료비 우대',
    summary: '전국 80여 개 공식 협력 동물병원 네트워크를 통해 건강검진 및 일반 진료비 평생 할인 혜택을 제공합니다.',
    highlights: ['전국 80+ 제휴 병원 즉시 적용', '정기 예방접종 및 스케일링 우대'],
    icon: RefreshCw,
    accentText: 'text-amber-300',
    accentBg: 'bg-amber-500/20',
    accentBorder: 'border-amber-400/40',
    glowClass: 'hover:border-amber-400/70 hover:shadow-[0_20px_45px_-12px_rgba(245,158,11,0.32)]',
  },
  {
    num: '04',
    badge: '입양 가족 전원 증정',
    title: '안심 적응 웰컴 패키지',
    summary: '새 가족을 맞는 첫날부터 걱정 없도록 친환경 사료, 방석, 이중 안전 하네스, 식기 세트를 보내드립니다.',
    highlights: ['초기 필수 용품 올인원 구성', '아이 체형 맞춤 안전 리드줄'],
    icon: Gift,
    accentText: 'text-rose-300',
    accentBg: 'bg-rose-500/20',
    accentBorder: 'border-rose-400/40',
    glowClass: 'hover:border-rose-400/70 hover:shadow-[0_20px_45px_-12px_rgba(244,63,94,0.32)]',
  },
];

export const WhyAdopt: React.FC<WhyAdoptProps> = ({
  onOpenApplyModal,
  onOpenFriends3D,
}) => {
  return (
    <section id="about" className="py-20 bg-white border-y border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            캠페인 코어 가치
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
            왜 ‘구매’ 대신 ‘입양’이어야 할까요?
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            화려한 조명 뒤에 숨겨진 번식장의 비극을 멈추고, 당신의 품에서 비로소 피어날 소중한 생명을 맞이해 주세요.
          </p>
        </div>

        {/* 1. Side-by-Side Comparison: Pet Shop vs Adoption */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Pet Shop Reality Box */}
          <div className="rounded-3xl p-8 bg-neutral-50/80 border border-neutral-200 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <XCircle className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-neutral-900">펫숍 구매의 그늘</h3>
                <p className="text-xs text-neutral-500">생명을 상품으로 유통하는 상업적 구조</p>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-neutral-700">
              <li className="flex items-start gap-3">
                <span className="text-rose-500 font-bold mt-0.5">✕</span>
                <div>
                  <strong className="font-semibold text-neutral-900">불법 번식장(퍼피밀)의 악순환:</strong>
                  <p className="text-neutral-600 text-xs mt-0.5">뜬장에 갇혀 평생 임신과 출산을 반복하는 모견의 고통을 영속화합니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-500 font-bold mt-0.5">✕</span>
                <div>
                  <strong className="font-semibold text-neutral-900">모견과의 강제 조기 분리:</strong>
                  <p className="text-neutral-600 text-xs mt-0.5">생후 2개월도 안 된 시기에 젖을 떼어 면역력 결핍과 초기 사회화 결여를 겪습니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-500 font-bold mt-0.5">✕</span>
                <div>
                  <strong className="font-semibold text-neutral-900">충동구매와 손쉬운 파양:</strong>
                  <p className="text-neutral-600 text-xs mt-0.5">예쁘다는 이유만으로 쉽게 샀다가 성견이 되거나 병들면 유기되는 주요 원인이 됩니다.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Shelter Adoption Miracle Box */}
          <div className="rounded-3xl p-8 bg-gradient-to-br from-orange-50/70 to-amber-50/50 border border-orange-200/90 space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-neutral-900">PawForward 유기동물 입양</h3>
                <p className="text-xs text-orange-700">안락사 위기에서 한 생명을 구하는 두 번째 기회</p>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-neutral-700">
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <div>
                  <strong className="font-semibold text-neutral-900">직접적인 생명 구제:</strong>
                  <p className="text-neutral-600 text-xs mt-0.5">14일 공고 후 안락사 위험에 처한 동물에게 유일한 생명줄이 되어줍니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <div>
                  <strong className="font-semibold text-neutral-900">성격과 기질의 투명한 파악:</strong>
                  <p className="text-neutral-600 text-xs mt-0.5">임시보호자와 훈련사가 파악한 배변 습관, 분리불안, 짖음 등 실제 생활 데이터를 투명하게 공유합니다.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <div>
                  <strong className="font-semibold text-neutral-900">깊은 유대감과 헌신적인 사랑:</strong>
                  <p className="text-neutral-600 text-xs mt-0.5">구조된 아이들은 새 가족의 온기를 기억하고 그 누구보다 깊은 충성심과 사랑을 돌려줍니다.</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* 2. Emphasized PawForward 4 Key Adoption Guarantees */}
        <div className="relative rounded-3xl p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-neutral-900 via-[#1D1B1A] to-neutral-950 text-white border border-orange-500/30 shadow-[0_30px_70px_-15px_rgba(24,24,27,0.55)] overflow-hidden space-y-10">
          
          {/* Subtle Warm Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[240px] rounded-full bg-orange-500/15 blur-3xl"
          />

          {/* Emphasized Header */}
          <div className="relative z-10 text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-orange-300 tracking-wide">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span>유기동물 입양, 끝까지 혼자가 아닙니다</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span className="text-emerald-300">전액 비영리 사후 책임 지원</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-snug">
              PawForward <span className="text-orange-400">안심 입양 4대 지원 체계</span>
            </h3>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto">
              "혹시 아프거나 적응하지 못하면 어떡하지?"라는 걱정을 덜어드리기 위해
              의료 검진부터 행동 교정, 평생 진료비 우대까지 네 가지 핵심 안전망을 공식 보장합니다.
            </p>
          </div>

          {/* 4 Emphasized 3D Guarantee Cards */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <Tilt3DCard
                  key={item.num}
                  maxTilt={7}
                  scaleOnHover={1.02}
                  className={`group rounded-2xl p-6 bg-neutral-800/75 backdrop-blur-sm border border-neutral-700/80 transition-all duration-300 flex flex-col justify-between space-y-5 ${item.glowClass}`}
                >
                  <div className="space-y-4">
                    {/* Top Row: Editorial Number + Icon */}
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl ${item.accentBg} ${item.accentText} border ${item.accentBorder} flex items-center justify-center shadow-inner`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-black font-mono tabular-nums text-neutral-600 group-hover:text-neutral-400 transition-colors">
                        {item.num}
                      </span>
                    </div>

                    {/* Key Metric Highlight & Title */}
                    <div className="space-y-1.5">
                      <div className={`text-xs font-extrabold tracking-wide ${item.accentText}`}>
                        {item.badge}
                      </div>
                      <h4 className="font-black text-white text-lg leading-snug">
                        {item.title}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  {/* Concrete Deliverables */}
                  <ul className="pt-4 border-t border-neutral-700/70 space-y-2 text-[11px] sm:text-xs text-neutral-200">
                    {item.highlights.map((hl, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className={`w-3.5 h-3.5 shrink-0 ${item.accentText}`} />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </Tilt3DCard>
              );
            })}
          </div>

          {/* Bottom Action Strip */}
          <div className="relative z-10 pt-6 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left space-y-1">
              <div className="text-sm sm:text-base font-bold text-white">
                건강하고 검증된 아이들이 평생 가족을 기다리고 있습니다
              </div>
              <div className="text-xs text-neutral-400">
                모든 입양 가정에 4대 안심 지원 혜택이 조건 없이 동일하게 적용됩니다.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <button
                type="button"
                onClick={onOpenFriends3D}
                className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-600 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                지원 대상 아이들 만나보기
              </button>
              <button
                type="button"
                onClick={onOpenApplyModal}
                className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold shadow-[0_4px_0_0_#C2410C] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>안심 입양 신청하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
