import React, { useState } from 'react';
import { Heart, Menu, X, PawPrint } from 'lucide-react';

interface HeaderProps {
  onOpenApplyModal: () => void;
  favoritesCount: number;
  onFilterFavorites: () => void;
  isShowingFavorites: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenApplyModal,
  favoritesCount,
  onFilterFavorites,
  isShowingFavorites,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-orange-100/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <a href="#" className="flex items-center gap-2.5 text-xl sm:text-2xl font-black tracking-tight text-neutral-900 whitespace-nowrap shrink-0 group">
          <span className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <PawPrint className="w-6 h-6" />
          </span>
          <span>
            Paw<span className="text-orange-500">Forward</span>
          </span>
        </a>

        {/* Zone 2: Navigation Links (Single-line, quiet hover) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          <a href="#about" className="hover:text-orange-600 transition-colors whitespace-nowrap shrink-0">
            캠페인 소개
          </a>
          <a href="#gallery" className="hover:text-orange-600 transition-colors whitespace-nowrap shrink-0">
            입양 대기 아이들
          </a>
          <a href="#process" className="hover:text-orange-600 transition-colors whitespace-nowrap shrink-0">
            입양 절차
          </a>
          <a href="#stories" className="hover:text-orange-600 transition-colors whitespace-nowrap shrink-0">
            입양 후기
          </a>
          <a href="#faq" className="hover:text-orange-600 transition-colors whitespace-nowrap shrink-0">
            FAQ
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA Button + Favorites Trigger */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onFilterFavorites}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
              isShowingFavorites
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:bg-neutral-100'
            }`}
            title="관심 등록한 아이들 모아보기"
          >
            <Heart className={`w-3.5 h-3.5 ${isShowingFavorites ? 'fill-rose-500 text-rose-500' : 'text-neutral-500'}`} />
            <span>관심 {favoritesCount}</span>
          </button>

          <button
            type="button"
            onClick={onOpenApplyModal}
            className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 shadow-[0_3px_0_0_#C2410C] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>입양 신청하기</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onFilterFavorites}
            className="p-2 text-neutral-600 hover:text-rose-600 transition-colors relative"
            aria-label="관심 목록"
          >
            <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {favoritesCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-rose-500 text-white rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-700 hover:text-orange-600 transition-colors"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-neutral-200 px-6 py-4 space-y-3 shadow-xl">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-neutral-800 hover:text-orange-600"
          >
            캠페인 소개
          </a>
          <a
            href="#gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-neutral-800 hover:text-orange-600"
          >
            입양 대기 아이들
          </a>
          <a
            href="#process"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-neutral-800 hover:text-orange-600"
          >
            입양 절차 & 자가진단
          </a>
          <a
            href="#stories"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-neutral-800 hover:text-orange-600"
          >
            입양 후기
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-neutral-800 hover:text-orange-600"
          >
            자주 묻는 질문 FAQ
          </a>
          <div className="pt-2 border-t border-neutral-100 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApplyModal();
              }}
              className="w-full py-3 bg-orange-500 text-white rounded-xl font-bold text-center shadow flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>입양 신청서 작성하기</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
