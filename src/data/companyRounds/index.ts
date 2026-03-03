import { Question } from '@/types/topic';
import { zohoQuestions } from './zoho';
import { tcsQuestions } from './tcs';

export interface CompanyRoundData {
  companyId: string;
  questions: Question[];
  timeLimit: number; // total time in seconds
  passingScore: number; // percentage
  description: string;
}

export const companyRounds: Record<string, CompanyRoundData> = {
  zoho: {
    companyId: 'zoho',
    questions: zohoQuestions,
    timeLimit: 1500, // 25 minutes
    passingScore: 70,
    description: 'Logic-heavy pattern with focus on puzzles, coding-decoding, and number logic'
  },
  tcs: {
    companyId: 'tcs',
    questions: tcsQuestions,
    timeLimit: 1200, // 20 minutes
    passingScore: 65,
    description: 'NQT pattern focusing on percentages, time & work, ratio, and data interpretation'
  },
  // Add remaining 18 companies with similar structure
  infosys: {
    companyId: 'infosys',
    questions: [], // TODO: Create infosys questions
    timeLimit: 1200,
    passingScore: 70,
    description: 'Mathematical operations and logical reasoning focus'
  },
  wipro: {
    companyId: 'wipro',
    questions: [], // TODO: Create wipro questions
    timeLimit: 1200,
    passingScore: 65,
    description: 'Easy to medium aptitude with balanced topics'
  },
  accenture: {
    companyId: 'accenture',
    questions: [], // TODO: Create accenture questions
    timeLimit: 1200,
    passingScore: 60,
    description: 'Logical reasoning with verbal style logic'
  },
  cognizant: {
    companyId: 'cognizant',
    questions: [], // TODO: Create cognizant questions
    timeLimit: 1200,
    passingScore: 70,
    description: 'Balanced quantitative and logical reasoning'
  },
  capgemini: {
    companyId: 'capgemini',
    questions: [], // TODO: Create capgemini questions
    timeLimit: 1200,
    passingScore: 70,
    description: 'Logical puzzles and data interpretation'
  },
  hcl: {
    companyId: 'hcl',
    questions: [], // TODO: Create hcl questions
    timeLimit: 1200,
    passingScore: 60,
    description: 'Basic aptitude with easy to medium difficulty'
  },
  ibm: {
    companyId: 'ibm',
    questions: [], // TODO: Create ibm questions
    timeLimit: 1500,
    passingScore: 75,
    description: 'Analytical reasoning with advanced logic'
  },
  deloitte: {
    companyId: 'deloitte',
    questions: [], // TODO: Create deloitte questions
    timeLimit: 1500,
    passingScore: 75,
    description: 'Data interpretation and business reasoning'
  },
  amazon: {
    companyId: 'amazon',
    questions: [], // TODO: Create amazon questions
    timeLimit: 1500,
    passingScore: 80,
    description: 'Logical puzzles and problem-solving focus'
  },
  microsoft: {
    companyId: 'microsoft',
    questions: [], // TODO: Create microsoft questions
    timeLimit: 1500,
    passingScore: 80,
    description: 'Advanced logical reasoning and analytical thinking'
  },
  google: {
    companyId: 'google',
    questions: [], // TODO: Create google questions
    timeLimit: 1800,
    passingScore: 85,
    description: 'Pattern recognition and advanced logic'
  },
  flipkart: {
    companyId: 'flipkart',
    questions: [], // TODO: Create flipkart questions
    timeLimit: 1200,
    passingScore: 70,
    description: 'Data interpretation and logical puzzles'
  },
  oracle: {
    companyId: 'oracle',
    questions: [], // TODO: Create oracle questions
    timeLimit: 1500,
    passingScore: 75,
    description: 'Quantitative reasoning focus'
  },
  freshworks: {
    companyId: 'freshworks',
    questions: [], // TODO: Create freshworks questions
    timeLimit: 1200,
    passingScore: 70,
    description: 'Startup-style logic problems'
  },
  'tech-mahindra': {
    companyId: 'tech-mahindra',
    questions: [], // TODO: Create tech-mahindra questions
    timeLimit: 1200,
    passingScore: 65,
    description: 'Basic aptitude and reasoning'
  },
  mindtree: {
    companyId: 'mindtree',
    questions: [], // TODO: Create mindtree questions
    timeLimit: 1200,
    passingScore: 70,
    description: 'Mixed logical reasoning'
  },
  lt: {
    companyId: 'lt',
    questions: [], // TODO: Create lt questions
    timeLimit: 1200,
    passingScore: 70,
    description: 'Engineering aptitude with mensuration and algebra'
  },
  paypal: {
    companyId: 'paypal',
    questions: [], // TODO: Create paypal questions
    timeLimit: 1500,
    passingScore: 75,
    description: 'Analytical and logical puzzles'
  }
};

export const getCompanyRound = (companyId: string): CompanyRoundData | undefined => {
  return companyRounds[companyId];
};

export const getAvailableCompanyRounds = (): CompanyRoundData[] => {
  return Object.values(companyRounds).filter(round => round.questions.length > 0);
};
