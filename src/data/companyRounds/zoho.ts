import { Question } from '@/types/topic';

// ZOHO - Logic Heavy Pattern
// Focus: Puzzles, Coding-Decoding, Number Logic, Data Interpretation

export const zohoQuestions: Question[] = [
  // Basic Questions (8)
  {
    id: 'zoho-1',
    question: 'If CAT = 3120, then DOG = ?',
    options: ['4157', '4158', '4167', '4257'],
    correctAnswer: 0,
    explanation: 'C=3, A=1, T=20 (position in alphabet). D=4, O=15, G=7 → 4157',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'zoho-2',
    question: 'Find the missing number: 2, 6, 12, 20, ?',
    options: ['28', '30', '32', '36'],
    correctAnswer: 1,
    explanation: 'Pattern: n(n+1). 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'zoho-3',
    question: 'If ratio 3:5 becomes 9:15, is this statement true or false?',
    options: ['True', 'False', 'Cannot be determined', 'Partially true'],
    correctAnswer: 0,
    explanation: '3:5 = 9:15 (multiply both by 3). The ratios are equivalent.',
    difficulty: 'basic',
    timeLimit: 45
  },
  {
    id: 'zoho-4',
    question: 'In a coding pattern, if SWAP means TXBQ, what does HELP mean?',
    options: ['IFMQ', 'GDKO', 'JFMQ', 'HEMQ'],
    correctAnswer: 0,
    explanation: 'Each letter is shifted by +1. H→I, E→F, L→M, P→Q',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'zoho-5',
    question: 'A is the father of B. C is the son of B. What is A to C?',
    options: ['Father', 'Grandfather', 'Uncle', 'Brother'],
    correctAnswer: 1,
    explanation: 'A is father of B, and C is son of B. Therefore, A is grandfather of C.',
    difficulty: 'basic',
    timeLimit: 50
  },
  {
    id: 'zoho-6',
    question: 'Find the odd one out: 3, 5, 7, 9, 12',
    options: ['3', '5', '9', '12'],
    correctAnswer: 3,
    explanation: '12 is the only even number. All others (3, 5, 7, 9) are odd.',
    difficulty: 'basic',
    timeLimit: 45
  },
  {
    id: 'zoho-7',
    question: 'Cost price = 500, Selling price = 600. What is the profit percentage?',
    options: ['10%', '15%', '20%', '25%'],
    correctAnswer: 2,
    explanation: 'Profit = 600-500 = 100. Profit% = (100/500)×100 = 20%',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'zoho-8',
    question: 'A can complete work in 10 days, B in 15 days. Together in how many days?',
    options: ['5 days', '6 days', '7 days', '8 days'],
    correctAnswer: 1,
    explanation: 'A\'s rate = 1/10, B\'s rate = 1/15. Together = 1/10 + 1/15 = 5/30 = 1/6. So 6 days.',
    difficulty: 'basic',
    timeLimit: 75
  },

  // Intermediate Questions (7)
  {
    id: 'zoho-9',
    question: '5 people A, B, C, D, E sit in a circle. A is between B and C. D is opposite to A. E is to the immediate right of B. Who is to the left of D?',
    options: ['B', 'C', 'E', 'A'],
    correctAnswer: 1,
    explanation: 'Arrangement: B-A-C with E right of B and D opposite A. Left of D is C.',
    difficulty: 'intermediate',
    timeLimit: 90
  },
  {
    id: 'zoho-10',
    question: 'Number analogy: 4:16 :: 6:?',
    options: ['24', '30', '36', '42'],
    correctAnswer: 2,
    explanation: '4² = 16, so 6² = 36. Pattern is n:n²',
    difficulty: 'intermediate',
    timeLimit: 60
  },
  {
    id: 'zoho-11',
    question: 'A man walks 5km north, then 3km east, then 5km south. How far is he from starting point?',
    options: ['0 km', '3 km', '5 km', '8 km'],
    correctAnswer: 1,
    explanation: 'North and south cancel out (5-5=0). Only 3km east displacement remains.',
    difficulty: 'intermediate',
    timeLimit: 75
  },
  {
    id: 'zoho-12',
    question: 'Simplify: (25 × 4) + (30 ÷ 5) - 10',
    options: ['86', '96', '100', '106'],
    correctAnswer: 1,
    explanation: 'BODMAS: (100) + (6) - 10 = 96',
    difficulty: 'intermediate',
    timeLimit: 60
  },
  {
    id: 'zoho-13',
    question: 'Average of 12, 18, 24, 30, 36 is?',
    options: ['20', '22', '24', '26'],
    correctAnswer: 2,
    explanation: 'Sum = 120, Count = 5. Average = 120/5 = 24',
    difficulty: 'intermediate',
    timeLimit: 60
  },
  {
    id: 'zoho-14',
    question: 'A bar chart shows sales: Jan(100), Feb(150), Mar(120), Apr(180). What is the percentage increase from Jan to Apr?',
    options: ['60%', '70%', '80%', '90%'],
    correctAnswer: 2,
    explanation: 'Increase = 180-100 = 80. Percentage = (80/100)×100 = 80%',
    difficulty: 'intermediate',
    timeLimit: 75
  },
  {
    id: 'zoho-15',
    question: 'Statement: All cats are animals. Some animals are dogs. Conclusion: Some cats are dogs.',
    options: ['True', 'False', 'Partially true', 'Cannot say'],
    correctAnswer: 1,
    explanation: 'False. Cats and dogs are different species. The conclusion doesn\'t follow.',
    difficulty: 'intermediate',
    timeLimit: 70
  },

  // Advanced Questions (5)
  {
    id: 'zoho-16',
    question: 'In a complex seating arrangement, 8 people sit in two rows of 4 each, facing each other. A sits opposite to B. C is second to the right of A. D is at the corner of row 2. E sits between A and C. Who sits opposite to E?',
    options: ['Person between B and D', 'D', 'B', 'Cannot be determined'],
    correctAnswer: 0,
    explanation: 'E is between A and C in row 1. The person opposite E is between B and D in row 2.',
    difficulty: 'advanced',
    timeLimit: 120
  },
  {
    id: 'zoho-17',
    question: 'Data Sufficiency: What is X? (1) X + Y = 10 (2) X - Y = 2',
    options: ['Statement 1 alone sufficient', 'Statement 2 alone sufficient', 'Both needed', 'Neither sufficient'],
    correctAnswer: 2,
    explanation: 'Both statements needed. Solving: X+Y=10, X-Y=2 → 2X=12 → X=6',
    difficulty: 'advanced',
    timeLimit: 90
  },
  {
    id: 'zoho-18',
    question: 'What day of the week was January 1, 2000?',
    options: ['Saturday', 'Sunday', 'Monday', 'Tuesday'],
    correctAnswer: 0,
    explanation: 'January 1, 2000 was a Saturday. (Use calendar calculation or odd days method)',
    difficulty: 'advanced',
    timeLimit: 90
  },
  {
    id: 'zoho-19',
    question: 'In a Venn diagram, Set A has 50 elements, Set B has 40 elements, and 15 are common. How many total unique elements?',
    options: ['65', '75', '85', '90'],
    correctAnswer: 1,
    explanation: 'Total = A + B - Common = 50 + 40 - 15 = 75',
    difficulty: 'advanced',
    timeLimit: 75
  },
  {
    id: 'zoho-20',
    question: 'At a Chennai college fest, a stall strings seven flags in a row: three indigo and four gold. No two indigo flags may touch, and the two end flags must be different colours. How many colour patterns are possible if left-to-right order matters?',
    options: ['3', '5', '6', '10'],
    correctAnswer: 2,
    explanation: 'If the first flag is indigo and the last gold, positions 2 and 7 are gold. The other two indigo flags must occupy non-neighbouring positions from 3 to 6: (3,5), (3,6) or (4,6). Reversing each pattern gives the three with a gold first flag. Total: 6. Original practice puzzle by ModuMath.',
    difficulty: 'advanced',
    timeLimit: 100
  }
];
