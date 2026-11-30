import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Animal, AdoptionApplication } from '../types/animal';
import { X, CheckCircle2, Heart, Shield, ArrowRight, ArrowLeft } from 'lucide-react';

interface AdoptionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetAnimal: Animal | null;
  allAnimals: Animal[];
  onSubmitSuccess: (application: AdoptionApplication) => void;
}

export const AdoptionFormModal: React.FC<AdoptionFormModalProps> = ({
  isOpen,
  onClose,
  targetAnimal,
  allAnimals,
  onSubmitSuccess,
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<AdoptionApplication | null>(null);

  // Form State
  const [formData, setFormData] = useState<AdoptionApplication>({
    applicantName: '',
    applicantPhone: '',
    applicantEmail: '',
    housingType: '아파트',
    familyAgreement: true,
    familyMembersCount: '2인 가구',
    allergyCheck: false,
    petExperience: 'yes',
    experienceDetail: '',
    hoursAlone: '4~6시간',
    targetAnimalId: targetAnimal ? targetAnimal.id : (allAnimals[0]?.id || ''),
    targetAnimalName: targetAnimal ? targetAnimal.name : (allAnimals[0]?.name || '상담 후 매칭'),
    reasonForAdoption: '',
    agreementPledge: false,
    agreementPrivacy: false,
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (targetAnimal) {
      setFormData((prev) => ({
        ...prev,
        targetAnimalId: targetAnimal.id,
        targetAnimalName: targetAnimal.name,
      }));
    }
  }, [targetAnimal]);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setIsSubmitted(false);
      setFormErrors({});
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const validateStep1 = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.applicantName.trim()) {
      errors.applicantName = '이름을 입력해 주세요.';
    }
    if (!formData.applicantPhone.trim()) {
      errors.applicantPhone = '연락처를 입력해 주세요.';
    } else if (!/^[0-9-]{10,14}$/.test(formData.applicantPhone.replace(/\s+/g, ''))) {
      errors.applicantPhone = '올바른 전화번호 형식(예: 010-1234-5678)을 입력해 주세요.';
    }
    if (!formData.applicantEmail.trim()) {
      errors.applicantEmail = '이메일을 입력해 주세요.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.applicantEmail)) {
      errors.applicantEmail = '유효한 이메일 주소를 입력해 주세요.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.reasonForAdoption.trim() || formData.reasonForAdoption.trim().length < 10) {
      errors.reasonForAdoption = '입양을 결심하신 이유를 최소 10자 이상 작성해 주세요.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep3 = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.agreementPledge) {
      errors.agreementPledge = '평생 책임 서약에 동의해 주셔야 합니다.';
    }
    if (!formData.agreementPrivacy) {
      errors.agreementPrivacy = '개인정보 수집 및 이용에 동의해 주셔야 합니다.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setSubmittedData(formData);
    setIsSubmitted(true);
    onSubmitSuccess(formData);
  };

  const selectedAnimalObj = allAnimals.find((a) => a.id === formData.targetAnimalId) || targetAnimal;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="adoption-form-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-neutral-950/70 backdrop-blur-md"
        >
          <motion.div
            key="adoption-form-3d-card"
            initial={{ opacity: 0, scale: 0.86, rotateX: 18, y: 40 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateX: -12, y: 24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 23 }}
            style={{ transformPerspective: 1300, transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-[0_35px_80px_-15px_rgba(0,0,0,0.5)] border border-orange-200/70 overflow-hidden my-8 max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Header Bar */}
        <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/70">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black text-sm">
              ♥
            </span>
            <div>
              <h3 className="font-extrabold text-neutral-900 text-base">
                PawForward 입양 신청서
              </h3>
              <p className="text-[11px] text-neutral-500">
                사지 않고 입양하여 소중한 생명을 지키는 첫 걸음
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-200/60 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body or Success Screen */}
        {isSubmitted && submittedData ? (
          <motion.div
            key="submitted-success-3d"
            initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
            style={{ transformPerspective: 1000 }}
            className="p-8 sm:p-10 text-center space-y-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.1 }}
              className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner"
            >
              <CheckCircle2 className="w-10 h-10" />
            </motion.div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                신청 완료 안내
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-neutral-900">
                입양 신청이 성공적으로 접수되었습니다!
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                <strong className="text-neutral-900">{submittedData.applicantName}</strong> 님, 생명을 살리는 따뜻한 용기를 내어주셔서 진심으로 감사드립니다.
              </p>
            </div>

            {/* Application Summary Box */}
            <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-200 text-left text-xs space-y-3 max-w-md mx-auto">
              <div className="flex justify-between border-b border-neutral-200/60 pb-2">
                <span className="text-neutral-500">신청 대상 동물:</span>
                <span className="font-bold text-orange-600">{submittedData.targetAnimalName}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200/60 pb-2">
                <span className="text-neutral-500">신청자 연락처:</span>
                <span className="font-semibold text-neutral-800">{submittedData.applicantPhone}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-200/60 pb-2">
                <span className="text-neutral-500">주거 형태:</span>
                <span className="font-semibold text-neutral-800">{submittedData.housingType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">향후 일정:</span>
                <span className="font-semibold text-emerald-700">24~48시간 이내 1차 전화 상담</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-8 py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-sm rounded-xl shadow-[0_3px_0_0_#000] active:translate-y-0.5 active:shadow-none transition-all"
              >
                확인 및 닫기
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
            
            {/* Step Progress Bar */}
            <div className="px-6 pt-4 pb-2 border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center gap-1.5">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step === s
                          ? 'bg-orange-500 text-white'
                          : step > s
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-100 text-neutral-400'
                      }`}
                    >
                      {step > s ? '✓' : s}
                    </span>
                    <span className="text-xs font-semibold text-neutral-700 hidden sm:inline">
                      {s === 1 ? '기본 정보' : s === 2 ? '환경 및 경험' : '책임 서약'}
                    </span>
                    {s < 3 && <span className="text-neutral-300 mx-1">·</span>}
                  </div>
                ))}
              </div>
              <span className="text-xs font-mono text-neutral-400">{step} / 3 단계</span>
            </div>

            {/* Scrollable Step Fields */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              <AnimatePresence mode="wait">
              {/* STEP 1: Applicant & Animal Selection */}
              {step === 1 && (
                <motion.div
                  key="form-step-1"
                  initial={{ opacity: 0, x: 24, rotateY: 6 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -24, rotateY: -6 }}
                  transition={{ duration: 0.22 }}
                  style={{ transformPerspective: 1000 }}
                  className="space-y-5"
                >
                  
                  {/* Target Animal Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      입양 희망 동물 선택 <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.targetAnimalId}
                      onChange={(e) => {
                        const sel = allAnimals.find((a) => a.id === e.target.value);
                        setFormData({
                          ...formData,
                          targetAnimalId: e.target.value,
                          targetAnimalName: sel ? sel.name : '상담 후 매칭',
                        });
                      }}
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                    >
                      {allAnimals.map((a) => (
                        <option key={a.id} value={a.id}>
                          [{a.type === 'dog' ? '강아지' : '고양이'}] {a.name} ({a.breed}, {a.age})
                        </option>
                      ))}
                      <option value="any">상담 후 우리 가족에게 맞는 아이 추천받기</option>
                    </select>
                  </div>

                  {/* Selected Animal Preview Mini Card */}
                  {selectedAnimalObj && (
                    <div className="p-3 bg-orange-50/60 border border-orange-200 rounded-2xl flex items-center gap-3">
                      <img
                        src={selectedAnimalObj.imageUrl}
                        alt={selectedAnimalObj.name}
                        className="w-12 h-12 rounded-xl object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-xs">
                        <strong className="text-neutral-900 font-bold block">{selectedAnimalObj.name}</strong>
                        <span className="text-neutral-500">{selectedAnimalObj.breed} · {selectedAnimalObj.age} · {selectedAnimalObj.shelterLocation}</span>
                      </div>
                    </div>
                  )}

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      신청자 성함 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.applicantName}
                      onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                      placeholder="홍길동"
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-orange-500"
                    />
                    {formErrors.applicantName && (
                      <p className="text-[11px] text-rose-500 font-medium">{formErrors.applicantName}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      연락처 (휴대폰 번호) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.applicantPhone}
                      onChange={(e) => setFormData({ ...formData, applicantPhone: e.target.value })}
                      placeholder="010-1234-5678"
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-orange-500"
                    />
                    {formErrors.applicantPhone && (
                      <p className="text-[11px] text-rose-500 font-medium">{formErrors.applicantPhone}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      이메일 주소 <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.applicantEmail}
                      onChange={(e) => setFormData({ ...formData, applicantEmail: e.target.value })}
                      placeholder="example@pawforward.kr"
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-orange-500"
                    />
                    {formErrors.applicantEmail && (
                      <p className="text-[11px] text-rose-500 font-medium">{formErrors.applicantEmail}</p>
                    )}
                  </div>

                </motion.div>
              )}

              {/* STEP 2: Environment & Pet Experience */}
              {step === 2 && (
                <motion.div
                  key="form-step-2"
                  initial={{ opacity: 0, x: 24, rotateY: 6 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -24, rotateY: -6 }}
                  transition={{ duration: 0.22 }}
                  style={{ transformPerspective: 1000 }}
                  className="space-y-5"
                >
                  
                  {/* Housing Type */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      거주지 주거 형태 <span className="text-rose-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['아파트', '단독주택', '빌라/다세대', '오피스텔'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, housingType: type })}
                          className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all ${
                            formData.housingType === type
                              ? 'bg-orange-500 border-orange-500 text-white shadow-xs'
                              : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Family agreement & allergy */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                      <label className="text-xs font-bold text-neutral-800 block">
                        가족/동거인 전원 찬성 여부
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-xs text-neutral-700">
                        <input
                          type="checkbox"
                          checked={formData.familyAgreement}
                          onChange={(e) => setFormData({ ...formData, familyAgreement: e.target.checked })}
                          className="rounded text-orange-500 focus:ring-orange-500"
                        />
                        <span>가족 전원이 입양에 찬성합니다.</span>
                      </label>
                    </div>

                    <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                      <label className="text-xs font-bold text-neutral-800 block">
                        털 알레르기 사전 검사 여부
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-xs text-neutral-700">
                        <input
                          type="checkbox"
                          checked={formData.allergyCheck}
                          onChange={(e) => setFormData({ ...formData, allergyCheck: e.target.checked })}
                          className="rounded text-orange-500 focus:ring-orange-500"
                        />
                        <span>알레르기 반응이 없음을 확인했습니다.</span>
                      </label>
                    </div>
                  </div>

                  {/* Previous Experience */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      반려동물 양육 경험 여부
                    </label>
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="petExperience"
                          checked={formData.petExperience === 'yes'}
                          onChange={() => setFormData({ ...formData, petExperience: 'yes' })}
                          className="text-orange-500 focus:ring-orange-500"
                        />
                        <span>반려 경험 있음 (유)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="petExperience"
                          checked={formData.petExperience === 'no'}
                          onChange={() => setFormData({ ...formData, petExperience: 'no' })}
                          className="text-orange-500 focus:ring-orange-500"
                        />
                        <span>처음 반려함 (무)</span>
                      </label>
                    </div>
                  </div>

                  {/* Hours Alone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      아이가 하루 중 홀로 집에 있는 예상 시간
                    </label>
                    <select
                      value={formData.hoursAlone}
                      onChange={(e) => setFormData({ ...formData, hoursAlone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-orange-500"
                    >
                      <option value="2시간 미만 (재택 근무 등)">2시간 미만 (항상 가족 상주)</option>
                      <option value="2~4시간">2~4시간</option>
                      <option value="4~6시간">4~6시간 (적정)</option>
                      <option value="6~8시간">6~8시간 (일반 직장인)</option>
                      <option value="8시간 이상">8시간 이상 (펫시터/돌봄 지원 계획 필수)</option>
                    </select>
                  </div>

                  {/* Reason for Adoption */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800">
                      입양 결심 계기 및 각오 <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      value={formData.reasonForAdoption}
                      onChange={(e) => setFormData({ ...formData, reasonForAdoption: e.target.value })}
                      placeholder="사지 않고 입양을 결심하신 이유와, 아이에게 어떤 가족이 되어주고 싶으신지 적어주세요. (최소 10자 이상)"
                      className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-orange-500"
                    />
                    {formErrors.reasonForAdoption && (
                      <p className="text-[11px] text-rose-500 font-medium">{formErrors.reasonForAdoption}</p>
                    )}
                  </div>

                </motion.div>
              )}

              {/* STEP 3: Lifetime Commitment Pledge */}
              {step === 3 && (
                <motion.div
                  key="form-step-3"
                  initial={{ opacity: 0, x: 24, rotateY: 6 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  exit={{ opacity: 0, x: -24, rotateY: -6 }}
                  transition={{ duration: 0.22 }}
                  style={{ transformPerspective: 1000 }}
                  className="space-y-5"
                >
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                      <Shield className="w-4 h-4 text-amber-600" />
                      <span>PawForward 평생 책임 약속</span>
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      구조된 유기동물은 한 번의 깊은 상처를 경험한 생명입니다. 어떤 역경이 있어도 끝까지 지켜주겠다는 여러분의 진심 어린 약속이 필요합니다.
                    </p>
                  </div>

                  {/* Pledge Agreement Checkbox */}
                  <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.agreementPledge}
                        onChange={(e) => setFormData({ ...formData, agreementPledge: e.target.checked })}
                        className="mt-0.5 rounded text-orange-500 focus:ring-orange-500"
                      />
                      <div className="space-y-1">
                        <strong className="text-xs sm:text-sm font-bold text-neutral-900 block">
                          [필수] 평생 반려 및 유기/재양도 절대 금지 서약
                        </strong>
                        <p className="text-[11px] text-neutral-500 leading-relaxed">
                          입양 후 어떠한 이유로도 유기하거나 제3자에게 임의 양도하지 않으며, 15년 이상 생의 마지막 순간까지 책임지고 보살필 것을 약속합니다.
                        </p>
                      </div>
                    </label>
                    {formErrors.agreementPledge && (
                      <p className="text-[11px] text-rose-500 font-medium pl-6">{formErrors.agreementPledge}</p>
                    )}
                  </div>

                  {/* Privacy Agreement Checkbox */}
                  <div className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.agreementPrivacy}
                        onChange={(e) => setFormData({ ...formData, agreementPrivacy: e.target.checked })}
                        className="mt-0.5 rounded text-orange-500 focus:ring-orange-500"
                      />
                      <div className="space-y-1">
                        <strong className="text-xs sm:text-sm font-bold text-neutral-900 block">
                          [필수] 개인정보 수집 및 상담 연락 동의
                        </strong>
                        <p className="text-[11px] text-neutral-500 leading-relaxed">
                          입양 매칭 및 보호소 사전 상담을 위해 성함, 연락처, 거주 형태 등 기재하신 정보를 수집·이용하는 것에 동의합니다.
                        </p>
                      </div>
                    </label>
                    {formErrors.agreementPrivacy && (
                      <p className="text-[11px] text-rose-500 font-medium pl-6">{formErrors.agreementPrivacy}</p>
                    )}
                  </div>

                </motion.div>
              )}
              </AnimatePresence>
            </div>

            {/* Form Footer Action Controls */}
            <div className="px-6 py-4 bg-white border-t border-neutral-200 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2.5 rounded-xl border border-neutral-300 text-neutral-700 text-xs sm:text-sm font-semibold hover:bg-neutral-50 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>이전 단계</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-neutral-300 text-neutral-700 text-xs sm:text-sm font-semibold hover:bg-neutral-50"
                >
                  취소
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold shadow-[0_3px_0_0_#C2410C] active:translate-y-0.5 active:shadow-none transition-all flex items-center gap-2"
                >
                  <span>다음 단계</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-[0_3px_0_0_#065F46] active:translate-y-0.5 active:shadow-none transition-all flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>입양 신청서 최종 제출하기</span>
                </button>
              )}
            </div>

          </form>
        )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
