export type AnimalType = 'dog' | 'cat';

export type AgeGroup = 'puppy_kitten' | 'adult' | 'senior';

export type AnimalSize = 'small' | 'medium' | 'large';

export interface Animal {
  id: string;
  name: string;
  type: AnimalType;
  breed: string;
  age: string;
  ageGroup: AgeGroup;
  gender: string;
  size: AnimalSize;
  sizeLabel: string;
  weight: string;
  health: string;
  vaccinated: boolean;
  neutered: boolean;
  heartwormNegative: boolean;
  personality: string;
  personalityTags: string[];
  imageUrl: string;
  rescueStory: string;
  shelterName: string;
  shelterLocation: string;
  intakeDate: string;
  noticeDeadlineDays?: number; // Days remaining in public notice
  urgentNotice: boolean;
  dailyNotes: string;
  fosterNotes: string;
  likesCount: number;
}

export interface AdoptionApplication {
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
  housingType: string;
  familyAgreement: boolean;
  familyMembersCount: string;
  allergyCheck: boolean;
  petExperience: 'yes' | 'no';
  experienceDetail: string;
  hoursAlone: string;
  targetAnimalId: string;
  targetAnimalName: string;
  reasonForAdoption: string;
  agreementPledge: boolean;
  agreementPrivacy: boolean;
}

export interface AdoptionStory {
  id: string;
  animalName: string;
  breed: string;
  adopterName: string;
  adoptionDate: string;
  quote: string;
  story: string;
  beforeStatus: string;
  afterStatus: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'procedure' | 'cost' | 'eligibility' | 'care';
}
