import React, { useState } from 'react';
import { FAQ_LIST } from '../data/animals';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_LIST.filter((faq) => {
    if (activeCategory === 'all') return true;
    return faq.category === activeCategory;
  });

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            궁금증 해결
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
            자주 묻는 질문 (FAQ)
          </h2>
          <p className="text-base text-neutral-600">
            입양 전 가장 궁금해하시는 점들을 투명하고 솔직하게 안내해 드립니다.
          </p>
        </div>

        {/* Category Filter Segments */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeCategory === 'all'
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            전체 질문
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('procedure')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeCategory === 'procedure'
                ? 'bg-orange-500 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            입양 절차
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('cost')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeCategory === 'cost'
                ? 'bg-orange-500 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            비용 및 지원
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('eligibility')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeCategory === 'eligibility'
                ? 'bg-orange-500 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            입양 자격 & 환경
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('care')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeCategory === 'care'
                ? 'bg-orange-500 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            사후 적응 지원
          </button>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-neutral-200 overflow-hidden bg-white transition-all shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold text-xs">
                      Q
                    </span>
                    <span className="text-sm sm:text-base font-bold text-neutral-900">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 bg-neutral-50/40">
                    <div className="pl-11">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-center space-y-2">
          <HelpCircle className="w-6 h-6 text-orange-500 mx-auto" />
          <h4 className="text-sm font-bold text-neutral-800">더 궁금한 점이 있으신가요?</h4>
          <p className="text-xs text-neutral-500">
            PawForward 입양 전담 상담팀 (02-582-7799 / 상담시간: 평일 10:00~18:00)으로 문의해 주시면 친절히 안내해 드립니다.
          </p>
        </div>

      </div>
    </section>
  );
};
