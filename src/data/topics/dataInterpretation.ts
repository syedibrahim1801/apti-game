import { TopicContent, Question } from '@/types/topic';

const basicQuestions: Question[] = [
  {
    id: 'di-b-1',
    question: 'A bar chart shows sales for 5 months: Jan(100), Feb(150), Mar(120), Apr(180), May(200). What is the average monthly sales?',
    options: ['140', '150', '160', '170'],
    correctAnswer: 1,
    explanation: 'Average = (100+150+120+180+200)/5 = 750/5 = 150',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'di-b-2',
    question: 'In a pie chart, if Education takes 25% and Food takes 30%, what percentage is left for other expenses?',
    options: ['35%', '40%', '45%', '50%'],
    correctAnswer: 2,
    explanation: 'Remaining = 100% - 25% - 30% = 45%',
    difficulty: 'basic',
    timeLimit: 45
  },
  // Add 18 more basic questions...
];

const intermediateQuestions: Question[] = [
  {
    id: 'di-i-1',
    question: 'A company\'s profit increased from 50L to 75L. What is the percentage increase?',
    options: ['40%', '45%', '50%', '55%'],
    correctAnswer: 2,
    explanation: 'Percentage Change = ((75-50)/50) × 100 = 50%',
    difficulty: 'intermediate',
    timeLimit: 90
  },
  // Add 19 more intermediate questions...
];

const advancedQuestions: Question[] = [
  {
    id: 'di-a-1',
    question: 'A mixed DI set shows production data across 3 factories over 4 quarters. Factory A produced 20% more than Factory B in Q1. If Factory B produced 500 units, what was the total production of both factories in Q1?',
    options: ['1100', '1200', '1300', '1400'],
    correctAnswer: 1,
    explanation: 'Factory A = 500 × 1.20 = 600. Total = 500 + 600 = 1100',
    difficulty: 'advanced',
    timeLimit: 120
  },
  // Add 19 more advanced questions...
];

export const dataInterpretationTopic: TopicContent = {
  id: 'data-interpretation',
  title: 'Data Interpretation',
  category: 'quantitative',
  icon: '📊',
  gameTheme: 'Analytics Challenge',
  
  concept: 'Data Interpretation involves analyzing and extracting meaningful insights from charts, graphs, and tables. Master the art of quick data reading and calculation.',
  
  rules: [
    '⏱️ Timer enabled for each question',
    '⭐ +10 points per correct answer',
    '❌ Wrong answer = no points',
    '🔥 Streak bonus: 3 correct in a row = +5 bonus points',
    '🧠 Unlock next stage after 70% score'
  ],
  
  formulas: [
    {
      name: 'Percentage Change',
      formula: '((New Value - Old Value) / Old Value) × 100',
      example: 'If sales increased from 100 to 150: ((150-100)/100)×100 = 50%'
    },
    {
      name: 'Average',
      formula: 'Sum of all values / Number of values',
      example: 'Average of 10, 20, 30 = (10+20+30)/3 = 20'
    },
    {
      name: 'Ratio',
      formula: 'Value A : Value B',
      example: 'If A=100 and B=50, ratio = 100:50 = 2:1'
    }
  ],
  
  methods: [
    {
      title: 'Observe Highest/Lowest First',
      description: 'Always identify the maximum and minimum values first. This helps in quick comparison and eliminates wrong options.',
      example: 'In a bar chart, spot the tallest and shortest bars immediately.'
    },
    {
      title: 'Compare Values Quickly',
      description: 'Use approximation for faster calculations. Round off numbers to nearest 10 or 100.',
      example: '47.8% ≈ 50%, 123 ≈ 120'
    },
    {
      title: 'Elimination Method',
      description: 'Rule out obviously wrong answers first. This increases your chances even if you guess.',
      example: 'If asking for percentage increase and one option is negative, eliminate it.'
    }
  ],
  
  stages: {
    basic: {
      level: 'basic',
      questions: basicQuestions,
      requiredScore: 70
    },
    intermediate: {
      level: 'intermediate',
      questions: intermediateQuestions,
      requiredScore: 70
    },
    advanced: {
      level: 'advanced',
      questions: advancedQuestions,
      requiredScore: 70
    }
  },
  
  totalQuestions: 60,
  estimatedTime: 90
};
