import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { IntakeData, AboutYou, BusinessIdea, Experience, Questions } from '../types/intake';

type IntakeContextType = {
  intakeData: IntakeData | null;
  updateAboutYou: (data: AboutYou) => void;
  updateBusinessIdea: (data: BusinessIdea) => void;
  updateExperience: (data: Experience) => void;
  updateQuestions: (data: Questions) => void;
  resetIntake: () => void;
};

const IntakeContext = createContext<IntakeContextType | undefined>(undefined);

const defaultIntakeData: IntakeData = {
  aboutYou: {
    inFinland: false,
    inEspoo: 'no',
    immigrantBackground: 'prefer-not-to-say',
    preferredLanguage: 'English',
    previousExperience: 'first-time',
    residencePermitQuestion: false,
  },
  businessIdea: {
    description: '',
    businessType: 'solo-entrepreneur',
    legalForm: 'not-sure',
    stage: 'idea-only',
  },
  experience: {
    knowledgeLevel: 'nothing',
    selectedTopics: [],
    businessPlanStatus: 'no',
  },
  questions: {
    topQuestions: ['', '', ''],
    concerns: '',
    timeline: '3-12-months',
  },
};

export function IntakeProvider({ children }: { children: ReactNode }) {
  const [intakeData, setIntakeData] = useState<IntakeData | null>(null);

  const updateAboutYou = (data: AboutYou) => {
    setIntakeData((prev) => ({
      ...(prev || defaultIntakeData),
      aboutYou: data,
    }));
  };

  const updateBusinessIdea = (data: BusinessIdea) => {
    setIntakeData((prev) => ({
      ...(prev || defaultIntakeData),
      businessIdea: data,
    }));
  };

  const updateExperience = (data: Experience) => {
    setIntakeData((prev) => ({
      ...(prev || defaultIntakeData),
      experience: data,
    }));
  };

  const updateQuestions = (data: Questions) => {
    setIntakeData((prev) => ({
      ...(prev || defaultIntakeData),
      questions: data,
    }));
  };

  const resetIntake = () => {
    setIntakeData(null);
  };

  return (
    <IntakeContext.Provider
      value={{
        intakeData,
        updateAboutYou,
        updateBusinessIdea,
        updateExperience,
        updateQuestions,
        resetIntake,
      }}
    >
      {children}
    </IntakeContext.Provider>
  );
}

export type { IntakeContextType };

export function useIntake() {
  const context = useContext(IntakeContext);
  if (context === undefined) {
    throw new Error('useIntake must be used within an IntakeProvider');
  }
  return context;
}

