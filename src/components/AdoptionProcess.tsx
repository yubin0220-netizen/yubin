import React from 'react';
import { CHECKLIST_QUESTIONS } from '../data/animals';
import { FileText, PhoneCall, HeartHandshake, Home, CheckSquare, Square, Sparkles, ArrowRight } from 'lucide-react';

interface AdoptionProcessProps {
  onOpenApplyModal: () => void;
  checkedItems: number[];
  onToggleCheck: (id: number) => void;
}

export const AdoptionProcess: React.FC<AdoptionProcessProps> = ({
  onOpenApplyModal,
  checkedItems,
  onToggleCheck,
}) => {
  const isAllChecked = checkedItems.length === CHECKLIST_QUESTIONS.length;

  const steps = [
    {
      step: '01',
      title: '온라인 신청서 접수',
      desc: '희망 동물과 주거 환경, 반려 경험, 가족 동의 등 기본 정보를 포함한 신청서를 작성합니다.',
      icon: FileText,
      detail: '소요 시간: 약 3분',
    },
    {
      step: '02',
      title: '1:1 심층 상담 & 매칭',
      desc: '보호소 전담 상담사가 유선으로 입양자의 라이프스타일에 아이의 성향이 잘 맞는지 면밀히 조율합니다.',
      icon: PhoneCall,
      detail: '접수 후 24~48시간 이내',
    },
    {
      step: '03',
      title: '보호소 대면 만남 & 교감',
      desc: '보호소를 방문하여 아이의 실물을 만나고, 냄새를 맡으며 함께 산책하고 교감하는 시간을 갖습니다.',
      icon: HeartHandshake,
      detail: '전문 훈련사 동행 안내',
    },
    {
      step: '04',
      title: '입양 확정 & 사후 케어',
      desc: '인식표 내장칩 등록, 입양 서약서 서명 후 웰컴 키트와 함께 평생 가족으로서의 새 삶을 시작합니다.',
      icon: Home,
      detail: '6개월 무료 행동교정 지원',
    },
  ];

  return (
    <section id="process" className="py-20 bg-white border-b border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Section 1: Process 4 Steps */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              안심 입양 로드맵
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              입양은 어떻게 진행되나요?
            </h2>
            <p className="text-base text-neutral-600">
              아이에게도, 입양자에게도 행복한 인연이 될 수 있도록 체계적인 4단계 검증 프로세스를 거칩니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-neutral-50/70 hover:bg-white rounded-3xl p-6 border border-neutral-200/80 hover:border-orange-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-orange-600 bg-orange-100/80 px-2.5 py-1 rounded-md">
                        STEP {item.step}
                      </span>
                      <div className="w-10 h-10 rounded-2xl bg-white text-neutral-700 group-hover:text-orange-600 flex items-center justify-center shadow-xs border border-neutral-100 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-900 group-hover:text-orange-600 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-200/50 text-[11px] font-semibold text-neutral-400 group-hover:text-neutral-600">
                    {item.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Interactive Adoption Readiness Checklist */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-amber-50/60 via-orange-50/40 to-white border border-orange-200/80 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Explanation & Score */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 bg-orange-100/90 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                <span>자가 진단 테스트</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight leading-tight">
                나는 새로운 가족을 맞이할<br />준비가 되었을까요?
              </h3>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                반려동물 입양은 단순한 호기심이 아닌 하나의 고귀한 생명을 15년 이상 끝까지 책임지는 평생의 약속입니다. 아래 5가지 체크리스트를 하나씩 확인해 보세요.
              </p>

              {/* Progress Card */}
              <div className="p-4 rounded-2xl bg-white border border-orange-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-neutral-700">입양 준비도 체크 현황</span>
                  <span className="text-orange-600 font-mono text-sm">{checkedItems.length} / {CHECKLIST_QUESTIONS.length} 항목 완료</span>
                </div>

                <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full transition-all duration-300"
                    style={{ width: `${(checkedItems.length / CHECKLIST_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                <p className="text-[11px] text-neutral-500 pt-1">
                  {isAllChecked
                    ? '🎉 5개 항목 모두 준비 완료! 아이와 만날 준비가 되셨습니다.'
                    : '체크되지 않은 항목은 입양 전 가족들과 충분히 상의해 보세요.'}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenApplyModal}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-[0_4px_0_0_#C2410C] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2"
              >
                <span>입양 신청서 바로 작성하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right: Checklist Items */}
            <div className="lg:col-span-7 space-y-3">
              {CHECKLIST_QUESTIONS.map((q) => {
                const checked = checkedItems.includes(q.id);
                return (
                  <div
                    key={q.id}
                    onClick={() => onToggleCheck(q.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                      checked
                        ? 'bg-white border-orange-300 shadow-xs'
                        : 'bg-white/60 border-neutral-200 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      className="mt-0.5 shrink-0"
                      aria-label={checked ? '선택 해제' : '선택'}
                    >
                      {checked ? (
                        <CheckSquare className="w-5 h-5 fill-orange-400 text-neutral-900" />
                      ) : (
                        <Square className="w-5 h-5 text-neutral-400" />
                      )}
                    </button>

                    <div className="space-y-1">
                      <h4 className={`text-sm font-bold ${checked ? 'text-neutral-900' : 'text-neutral-700'}`}>
                        {q.title}
                      </h4>
                      <p className="text-xs text-neutral-500 leading-relaxed">
                        {q.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
