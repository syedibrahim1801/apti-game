import { Question } from '@/types/topic';

// TCS (NQT Pattern)
// Focus: Percentages, Time & Work, Ratio, DI

export const tcsQuestions: Question[] = [
  // Basic Questions (8)
  {
    id: 'tcs-1',
    question: '20% of 500 = ?',
    options: ['50', '75', '100', '125'],
    correctAnswer: 2,
    explanation: '20% of 500 = (20/100) × 500 = 100',
    difficulty: 'basic',
    timeLimit: 45
  },
  {
    id: 'tcs-2',
    question: 'A can do work in 10 days, B in 20 days. Together they can complete in?',
    options: ['5 days', '6.67 days', '7.5 days', '15 days'],
    correctAnswer: 1,
    explanation: 'Combined rate = 1/10 + 1/20 = 3/20. Time = 20/3 = 6.67 days',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'tcs-3',
    question: 'Average of 10, 20, 30, 40, 50 is?',
    options: ['25', '30', '35', '40'],
    correctAnswer: 1,
    explanation: 'Sum = 150, Count = 5. Average = 150/5 = 30',
    difficulty: 'basic',
    timeLimit: 45
  },
  {
    id: 'tcs-4',
    question: 'Cost price 200, Selling price 250. Profit percentage?',
    options: ['20%', '25%', '30%', '35%'],
    correctAnswer: 1,
    explanation: 'Profit = 50. Profit% = (50/200)×100 = 25%',
    difficulty: 'basic',
    timeLimit: 50
  },
  {
    id: 'tcs-5',
    question: 'A train travels 60 km in 1 hour. What is its speed?',
    options: ['50 km/h', '55 km/h', '60 km/h', '65 km/h'],
    correctAnswer: 2,
    explanation: 'Speed = Distance/Time = 60/1 = 60 km/h',
    difficulty: 'basic',
    timeLimit: 40
  },
  {
    id: 'tcs-6',
    question: 'What is the angle between hour and minute hands at 3:00?',
    options: ['60°', '75°', '90°', '120°'],
    correctAnswer: 2,
    explanation: 'At 3:00, hour hand at 90° and minute hand at 0°. Angle = 90°',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'tcs-7',
    question: 'If today is Monday, what day will it be after 10 days?',
    options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    correctAnswer: 3,
    explanation: '10 days = 1 week + 3 days. Monday + 3 = Thursday',
    difficulty: 'basic',
    timeLimit: 50
  },
  {
    id: 'tcs-8',
    question: 'In coding, if BOOK = CPPL, then DOOR = ?',
    options: ['EPPS', 'EPPQ', 'DQQS', 'CPPR'],
    correctAnswer: 0,
    explanation: 'Each letter shifted by +1. D→E, O→P, O→P, R→S',
    difficulty: 'basic',
    timeLimit: 60
  },

  // Intermediate Questions (7)
  {
    id: 'tcs-9',
    question: 'A is the brother of B. C is the father of A. D is the sister of B. How is D related to C?',
    options: ['Daughter', 'Sister', 'Mother', 'Aunt'],
    correctAnswer: 0,
    explanation: 'C is father of A and B. D is sister of B, so D is daughter of C.',
    difficulty: 'intermediate',
    timeLimit: 70
  },
  {
    id: 'tcs-10',
    question: 'A man walks 4 km north, then 3 km east. What is the shortest distance from start?',
    options: ['5 km', '6 km', '7 km', '8 km'],
    correctAnswer: 0,
    explanation: 'Pythagoras: √(4² + 3²) = √(16 + 9) = √25 = 5 km',
    difficulty: 'intermediate',
    timeLimit: 75
  },
  {
    id: 'tcs-11',
    question: 'Simplify: 48 ÷ 4 + 6 × 2 - 3',
    options: ['18', '21', '24', '27'],
    correctAnswer: 1,
    explanation: 'BODMAS: 12 + 12 - 3 = 21',
    difficulty: 'intermediate',
    timeLimit: 60
  },
  {
    id: 'tcs-12',
    question: 'In a mixture of 60 liters, milk and water ratio is 2:1. How much milk?',
    options: ['20 L', '30 L', '40 L', '45 L'],
    correctAnswer: 2,
    explanation: 'Ratio 2:1 means 2 parts milk, 1 part water. Milk = (2/3)×60 = 40 L',
    difficulty: 'intermediate',
    timeLimit: 70
  },
  {
    id: 'tcs-13',
    question: 'Solve: 3x + 5 = 20',
    options: ['3', '4', '5', '6'],
    correctAnswer: 2,
    explanation: '3x = 15, x = 5',
    difficulty: 'intermediate',
    timeLimit: 50
  },
  {
    id: 'tcs-14',
    question: 'HCF of 24 and 36 is?',
    options: ['6', '8', '12', '18'],
    correctAnswer: 2,
    explanation: 'Factors of 24: 1,2,3,4,6,8,12,24. Factors of 36: 1,2,3,4,6,9,12,18,36. HCF = 12',
    difficulty: 'intermediate',
    timeLimit: 70
  },
  {
    id: 'tcs-15',
    question: '4 people sit in a row. A is not at either end. B is to the right of A. C is at the left end. Who is at the right end?',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 3,
    explanation: 'Order: C-A-B-D. D is at the right end.',
    difficulty: 'intermediate',
    timeLimit: 80
  },

  // Advanced Questions (5)
  {
    id: 'tcs-16',
    question: 'A pie chart shows: Education 30%, Food 25%, Rent 20%, Others 25%. If total expense is 10,000, how much on Food?',
    options: ['2000', '2500', '3000', '3500'],
    correctAnswer: 1,
    explanation: 'Food = 25% of 10,000 = 2,500',
    difficulty: 'advanced',
    timeLimit: 75
  },
  {
    id: 'tcs-17',
    question: 'All roses are flowers. Some flowers are red. Conclusion: Some roses are red.',
    options: ['Definitely true', 'Definitely false', 'Possibly true', 'Cannot determine'],
    correctAnswer: 2,
    explanation: 'Possibly true. Some roses could be red, but not necessarily all.',
    difficulty: 'advanced',
    timeLimit: 80
  },
  {
    id: 'tcs-18',
    question: 'Analogy: Book:Author :: Painting:?',
    options: ['Canvas', 'Artist', 'Museum', 'Color'],
    correctAnswer: 1,
    explanation: 'Book is created by Author, Painting is created by Artist.',
    difficulty: 'advanced',
    timeLimit: 60
  },
  {
    id: 'tcs-19',
    question: 'In a Venn diagram with sets A, B, C: A∩B = 10, B∩C = 8, A∩C = 6, A∩B∩C = 3. Find elements only in A∩B.',
    options: ['3', '5', '7', '10'],
    correctAnswer: 2,
    explanation: 'Only in A∩B = (A∩B) - (A∩B∩C) = 10 - 3 = 7',
    difficulty: 'advanced',
    timeLimit: 90
  },
  {
    id: 'tcs-20',
    question: 'In a sequence, 5 people are ranked. A is not first or last. B is ranked higher than C. D is between A and E. If E is last, what is A\'s possible rank?',
    options: ['2nd or 3rd', '3rd or 4th', '2nd only', '3rd only'],
    correctAnswer: 1,
    explanation: 'E is 5th. D is between A and E. A cannot be 1st or 5th. A can be 3rd or 4th.',
    difficulty: 'advanced',
    timeLimit: 100
  }
];
