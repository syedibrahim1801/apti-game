// Core types for the aptitude platform

export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';
export type TopicCategory = 'quantitative' | 'logical';

export interface Formula {
  name: string;
  formula: string;
  example?: string;
}

export interface ShortcutMethod {
  title: string;
  description: string;
  example?: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option
  explanation: string;
  difficulty: DifficultyLevel;
  timeLimit: number; // seconds
}

export interface Stage {
  level: DifficultyLevel;
  questions: Question[];
  requiredScore: number; // percentage to unlock next stage
}

export interface TopicContent {
  id: string;
  title: string;
  category: TopicCategory;
  icon: string;
  gameTheme: string;
  
  // Learning content
  concept: string;
  rules: string[];
  formulas: Formula[];
  methods: ShortcutMethod[];
  
  // Game content
  stages: {
    basic: Stage;
    intermediate: Stage;
    advanced: Stage;
  };
  
  // Metadata
  totalQuestions: number;
  estimatedTime: number; // minutes
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface CompanyRound {
  companyId: string;
  questions: Question[]; // 20 questions: 8 basic, 7 intermediate, 5 advanced
  timeLimit: number; // total time in seconds
  passingScore: number; // percentage
}

export interface PowerUp {
  id: string;
  name: string;
  icon: string;
  description: string;
  cost: number; // points needed
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  requirement: string;
}

export interface GameProgress {
  topicId: string;
  stagesCompleted: {
    basic: boolean;
    intermediate: boolean;
    advanced: boolean;
  };
  scores: {
    basic: number;
    intermediate: number;
    advanced: number;
  };
  totalPoints: number;
  streak: number;
  badges: string[];
  companiesCleared: string[];
}
