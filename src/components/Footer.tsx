import React from 'react';
import { PawPrint, Phone, Mail, MapPin, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand & Vision */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 text-xl font-black text-white">
              <span className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center">
                <PawPrint className="w-5 h-5" />
              </span>
              <span>
                Paw<span className="text-orange-500">Forward</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              PawForward는 "사지 말고 입양하세요" 캠페인을 통해 유기동물에 대한 편견을 없애고, 안락사 위기 유기견·유기묘와 준비된 반려 가족을 올바르게 이어주는 비영리 입양 플랫폼입니다.
            </p>

            <div className="pt-2 text-xs text-neutral-500">
              <span className="inline-block mr-4">상호명: 비영리 사단법인 포포워드</span>
              <span>대표: 유기동물 입양 추진위원회</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">
              바로가기
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-white transition-colors">캠페인 비전 소개</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">입양 대기 아이들</a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">4단계 입양 절차</a>
              </li>
              <li>
                <a href="#stories" className="hover:text-white transition-colors">입양 후기 이야기</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">자주 묻는 질문 FAQ</a>
              </li>
            </ul>
          </div>

          {/* Emergency & Shelters Hotline */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-200">
              유기동물 구조 및 긴급 상담
            </h4>
            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-orange-400 font-bold">
                <Phone className="w-4 h-4" />
                <span>정부 유기동물 보호센터 종합 안내: 1577-0954</span>
              </div>
              <p className="text-[11px] text-neutral-400">
                길 잃은 동물 발견 시 가까운 관할 시·군·구청 동물보호부서 또는 국가동물보호정보시스템으로 즉시 신고해 주세요.
              </p>
            </div>
            <div className="text-[11px] text-neutral-500 space-y-1">
              <div>이메일 문의: contact@pawforward.kr</div>
              <div>협력 기관: 전국 38개 지자체 동물보호센터 및 비영리 연합회</div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-600 gap-4">
          <p>© 2026 PawForward. All rights reserved. "사지 말고, 따뜻하게 입양해 주세요."</p>
          <div className="flex items-center gap-1 text-neutral-500">
            <span>생명을 살리는 가치와 사랑으로 제작되었습니다</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
