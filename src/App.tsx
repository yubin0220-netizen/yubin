/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { INITIAL_ANIMALS } from './data/animals';
import { Animal, AdoptionApplication } from './types/animal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyAdopt } from './components/WhyAdopt';
import { AnimalGallery } from './components/AnimalGallery';
import { AnimalDetailModal } from './components/AnimalDetailModal';
import { AdoptionProcess } from './components/AdoptionProcess';
import { StoriesSection } from './components/StoriesSection';
import { FaqSection } from './components/FaqSection';
import { AdoptionFormModal } from './components/AdoptionFormModal';
import { Friends3DShowcaseModal } from './components/Friends3DShowcaseModal';
import { Checklist3DModal } from './components/Checklist3DModal';
import { Footer } from './components/Footer';
import { Toast, ToastMessage } from './components/Toast';

export default function App() {
  const [animals] = useState<Animal[]>(INITIAL_ANIMALS);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState<boolean>(false);
  const [applyTargetAnimal, setApplyTargetAnimal] = useState<Animal | null>(null);

  // 3D Showcase & 3D Checklist Modal States
  const [isFriends3DOpen, setIsFriends3DOpen] = useState<boolean>(false);
  const [isChecklist3DOpen, setIsChecklist3DOpen] = useState<boolean>(false);

  // Shared readiness checklist state (synced between 3D Modal and AdoptionProcess section)
  const [checkedItems, setCheckedItems] = useState<number[]>([1, 2]);

  // Favorites state (persisted to localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pawforward_favorites');
      return saved ? JSON.parse(saved) : ['choco', 'nabi'];
    } catch {
      return ['choco', 'nabi'];
    }
  });

  const [isShowingFavoritesOnly, setIsShowingFavoritesOnly] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Sync favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('pawforward_favorites', JSON.stringify(favorites));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [favorites]);

  // Toast auto-dismiss timer
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast(null);
    }, 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (title: string, message: string, type: 'success' | 'heart' | 'info' = 'info') => {
    setToast({
      id: Date.now().toString(),
      title,
      message,
      type,
    });
  };

  const handleToggleChecklistItem = (id: number) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleFavorite = (animalId: string) => {
    const animal = animals.find((a) => a.id === animalId);
    if (!animal) return;

    if (favorites.includes(animalId)) {
      setFavorites((prev) => prev.filter((id) => id !== animalId));
      showToast('관심 목록 해제', `${animal.name}을(를) 관심 목록에서 제외했습니다.`, 'info');
    } else {
      setFavorites((prev) => [...prev, animalId]);
      showToast('관심 등록 완료 ♥', `${animal.name}을(를) 관심 목록에 담았습니다. 상단에서 모아볼 수 있습니다.`, 'heart');
    }
  };

  const handleOpenApplyModal = (target?: Animal | null) => {
    setApplyTargetAnimal(target || null);
    setIsApplyModalOpen(true);
  };

  const handleCloseApplyModal = () => {
    setIsApplyModalOpen(false);
  };

  const handleSubmitSuccess = (application: AdoptionApplication) => {
    showToast(
      '입양 신청 접수 완료!',
      `${application.applicantName} 님의 입양 신청서가 정상 접수되었습니다. 48시간 내 전화 연락을 드립니다.`,
      'success'
    );
  };

  const handleShare = (animal: Animal) => {
    const text = `[PawForward] 사지 말고 입양하세요! 안락사 위기 유기동물 "${animal.name}"(${animal.breed}, ${animal.age})의 평생 가족을 찾습니다.`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      showToast('링크 복사 완료', `${animal.name}의 입양 홍보 링크가 클립보드에 복사되었습니다! SNS나 카카오톡에 공유해 주세요.`, 'info');
    } else {
      showToast('공유 안내', `${animal.name}의 소식을 지인들에게 널리 알려주세요!`, 'info');
    }
  };

  const handleScrollToGallery = () => {
    const el = document.getElementById('gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToProcess = () => {
    const el = document.getElementById('process');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const urgentCount = animals.filter((a) => a.urgentNotice).length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-neutral-900 selection:bg-orange-500 selection:text-white">
        {/* 1. Header */}
        <Header
          onOpenApplyModal={() => handleOpenApplyModal(null)}
          favoritesCount={favorites.length}
          onFilterFavorites={() => setIsShowingFavoritesOnly((prev) => !prev)}
          isShowingFavorites={isShowingFavoritesOnly}
        />

        {/* Main Content Sections */}
        <main className="flex-1">
          {/* 2. Hero Section with Urgent Alert, Stats & 3D Triggers */}
          <Hero
            onOpenFriends3D={() => setIsFriends3DOpen(true)}
            onOpenChecklist3D={() => setIsChecklist3DOpen(true)}
            totalAvailableCount={animals.length}
            urgentCount={urgentCount}
          />

          {/* 3. Why Adopt Campaign & Core Values */}
          <WhyAdopt
            onOpenApplyModal={() => handleOpenApplyModal(null)}
            onOpenFriends3D={() => setIsFriends3DOpen(true)}
          />

          {/* 4. Animals Profiles Gallery with Filters, Search & 3D Tilt Cards */}
          <AnimalGallery
            animals={animals}
            onSelectAnimal={(animal) => setSelectedAnimal(animal)}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            isShowingFavoritesOnly={isShowingFavoritesOnly}
            onClearFavoritesFilter={() => setIsShowingFavoritesOnly(false)}
          />

          {/* 5. Adoption Process (4-Step Infographic & Readiness Checklist) */}
          <AdoptionProcess
            onOpenApplyModal={() => handleOpenApplyModal(null)}
            checkedItems={checkedItems}
            onToggleCheck={handleToggleChecklistItem}
          />

          {/* 6. Happy Adoption Stories (Before & After) */}
          <StoriesSection />

          {/* 7. Frequently Asked Questions (Accordion) */}
          <FaqSection />
        </main>

        {/* 8. Footer */}
        <Footer />

        {/* 3D Interactive Modals & Overlays */}
        <Friends3DShowcaseModal
          isOpen={isFriends3DOpen}
          onClose={() => setIsFriends3DOpen(false)}
          animals={animals}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectAnimalDetail={(animal) => setSelectedAnimal(animal)}
          onApplyForAnimal={(animal) => handleOpenApplyModal(animal)}
          onScrollToGallery={handleScrollToGallery}
        />

        <Checklist3DModal
          isOpen={isChecklist3DOpen}
          onClose={() => setIsChecklist3DOpen(false)}
          checkedItems={checkedItems}
          onToggleCheck={handleToggleChecklistItem}
          onOpenApplyModal={() => handleOpenApplyModal(null)}
          onScrollToProcess={handleScrollToProcess}
        />

        <AnimalDetailModal
          animal={selectedAnimal}
          onClose={() => setSelectedAnimal(null)}
          onApplyForAnimal={(animal) => {
            setSelectedAnimal(null);
            handleOpenApplyModal(animal);
          }}
          isFavorite={selectedAnimal ? favorites.includes(selectedAnimal.id) : false}
          onToggleFavorite={handleToggleFavorite}
          onShare={handleShare}
        />

        <AdoptionFormModal
          isOpen={isApplyModalOpen}
          onClose={handleCloseApplyModal}
          targetAnimal={applyTargetAnimal}
          allAnimals={animals}
          onSubmitSuccess={handleSubmitSuccess}
        />

        {/* Toast Feedback Notification */}
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
