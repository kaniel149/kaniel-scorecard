export type Lang = 'he' | 'en' | 'es';

export interface QuestionOption {
  text: string;
  points: number;
}

export interface Question {
  id: number;
  category: string;
  categoryIcon: string;
  question: string;
  options: QuestionOption[];
}

export interface ScoreRange {
  min: number;
  max: number;
  label: string;
  emoji: string;
  color: string;
  description: string;
  cta: string;
}

export interface CategoryResult {
  name: string;
  icon: string;
  description: string;
  recommendation: string;
}

export interface Translations {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  meta: {
    title: string;
    description: string;
  };
  intro: {
    title: string;
    subtitle: string;
    benefits: string[];
    cta: string;
    socialProof: string;
    createdBy: string;
  };
  quiz: {
    questionOf: string;
    category: string;
    back: string;
    next: string;
  };
  gate: {
    title: string;
    subtitle: string;
    formName: string;
    formEmail: string;
    formPhone: string;
    formPhoneOptional: string;
    cta: string;
    bonus: string;
    privacy: string;
  };
  results: {
    title: string;
    overallScore: string;
    outOf: string;
    categoryBreakdown: string;
    biggestOpportunity: string;
    opportunityText: string;
    recommendations: string;
    startCourse: string;
    downloadReport: string;
    shareScore: string;
    shareText: string;
    comparison: string;
    retake: string;
  };
  categories: CategoryResult[];
  questions: Question[];
  scoreRanges: ScoreRange[];
}
