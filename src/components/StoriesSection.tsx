import React from 'react';
import { ADOPTION_STORIES } from '../data/animals';
import { Heart, Quote, Sparkles } from 'lucide-react';
import { Tilt3DCard } from './Tilt3DCard';

export const StoriesSection: React.FC = () => {
  return (
    <section id="stories" className="py-20 bg-[#FAFAF7] border-b border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            행복한 결말
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
            입양이 바꾼 기적 같은 이야기
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            차가운 철창에서 사랑이 가득한 거실로. 입양 가족들이 직접 전해온 따뜻한 변화를 만나보세요.
          </p>
        </div>

        {/* Stories Grid (2x2 balanced horizontal cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ADOPTION_STORIES.map((story) => (
            <Tilt3DCard
              key={story.id}
              maxTilt={5}
              scaleOnHover={1.015}
              className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/80 hover:border-orange-300 shadow-xs hover:shadow-[0_24px_45px_-12px_rgba(234,88,12,0.16)] transition-shadow duration-300 flex flex-col sm:flex-row"
            >
              {/* Story Image */}
              <div className="sm:w-5/12 relative aspect-[4/3] sm:aspect-auto bg-neutral-100 overflow-hidden shrink-0">
                <img
                  src={story.imageUrl}
                  alt={`${story.animalName} 입양 후 행복한 모습`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-neutral-800 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                  <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                  <span>{story.adoptionDate}</span>
                </div>
              </div>

              {/* Story Content */}
              <div className="p-6 sm:w-7/12 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-extrabold text-neutral-900 group-hover:text-orange-600 transition-colors">
                      {story.animalName}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500 mt-1">
                      <span>{story.breed}</span>
                      <span aria-hidden="true">·</span>
                      <span>입양 가족: {story.adopterName}</span>
                    </div>
                  </div>

                  <div className="relative p-3.5 rounded-2xl bg-orange-50/60 border border-orange-100 text-xs sm:text-sm font-semibold text-neutral-800 leading-relaxed">
                    <Quote className="w-4 h-4 text-orange-400 mb-1 rotate-180" />
                    <p>{story.quote}</p>
                  </div>

                  <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                    {story.story}
                  </p>
                </div>

                {/* Before & After summary */}
                <div className="pt-4 border-t border-neutral-100 space-y-2 text-[11px] sm:text-xs">
                  <div className="flex items-start gap-2 text-neutral-500">
                    <span className="font-bold text-neutral-700 shrink-0">입양 전</span>
                    <span aria-hidden="true" className="text-neutral-300">·</span>
                    <span>{story.beforeStatus}</span>
                  </div>
                  <div className="flex items-start gap-2 text-emerald-700">
                    <span className="font-bold shrink-0">현재</span>
                    <span aria-hidden="true" className="text-emerald-300">·</span>
                    <span className="font-semibold">{story.afterStatus}</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* Small Campaign Motto Card */}
        <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 p-6 sm:p-8 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div className="space-y-1">
            <h4 className="text-lg font-bold flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>다음 기적의 주인공은 당신이 될 수 있습니다.</span>
            </h4>
            <p className="text-xs text-orange-100">
              오늘 한 아이의 가족이 되어주시면, 평생 잊지 못할 사랑과 온기가 찾아옵니다.
            </p>
          </div>
          <a
            href="#gallery"
            className="px-5 py-2.5 rounded-xl bg-white text-orange-600 hover:bg-orange-50 text-xs sm:text-sm font-bold shadow-xs transition-colors shrink-0 whitespace-nowrap"
          >
            아이들 보러 가기
          </a>
        </div>

      </div>
    </section>
  );
};
