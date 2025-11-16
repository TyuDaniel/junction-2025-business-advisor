export type LocationStatus = 'yes' | 'no' | 'planning';

export type ImmigrantBackground = 'yes' | 'no' | 'prefer-not-to-say';

export type PreviousExperience = 'first-time' | 'once' | 'multiple';

export type BusinessType = 
  | 'solo-entrepreneur'
  | 'technology-startup'
  | 'local-service'
  | 'online-shop'
  | 'consulting'
  | 'other';

export type LegalForm = 
  | 'not-sure'
  | 'toiminimi'
  | 'osakeyhtio'
  | 'other-complex';

export type BusinessStage = 
  | 'idea-only'
  | 'planning'
  | 'almost-ready'
  | 'already-registered';

export type KnowledgeLevel = 
  | 'nothing'
  | 'basic'
  | 'comfortable'
  | 'experienced';

export type Topic = 
  | 'business-registration'
  | 'taxation'
  | 'funding'
  | 'banking'
  | 'residence-permits'
  | 'hiring'
  | 'business-culture'
  | 'something-else';

export type BusinessPlanStatus = 'no' | 'started' | 'ready';

export type Timeline = 'within-3-months' | '3-12-months' | 'more-than-year';

export type AboutYou = {
  inFinland: boolean;
  inEspoo: LocationStatus;
  immigrantBackground: ImmigrantBackground;
  countryOfOrigin?: string;
  preferredLanguage: string;
  previousExperience: PreviousExperience;
  residencePermitQuestion: boolean;
};

export type BusinessIdea = {
  name?: string;
  description: string;
  businessType: BusinessType;
  legalForm: LegalForm;
  stage: BusinessStage;
};

export type Experience = {
  knowledgeLevel: KnowledgeLevel;
  selectedTopics: Topic[];
  otherTopic?: string;
  businessPlanStatus: BusinessPlanStatus;
};

export type Questions = {
  topQuestions: string[];
  concerns: string;
  timeline: Timeline;
};

export type IntakeData = {
  aboutYou: AboutYou;
  businessIdea: BusinessIdea;
  experience: Experience;
  questions: Questions;
};

export type RoadmapStep = {
  id: number;
  title: string;
  description: string;
  preparationItems: string[];
  relatedConcerns?: string;
};

export type ChecklistItem = {
  id: string;
  text: string;
  checked: boolean;
};

export type AdvisorBrief = {
  clientType: string;
  background: string;
  stage: string;
  businessIdea: {
    name?: string;
    description: string;
    type: string;
  };
  needs: string[];
  keyQuestions: string[];
  preparationStatus: {
    businessPlan: string;
    documentsPrepared: string;
  };
  recommendedFocus: string[];
};


