import { TopicContent, Question } from '@/types/topic';

const basicQuestions: Question[] = [
  {
    id: 'seat-b-1',
    question: 'Five people A, B, C, D, and E are sitting in a row. A is to the left of B. C is to the right of B. D is between A and B. Who is sitting in the middle?',
    options: ['A', 'B', 'D', 'C'],
    correctAnswer: 2,
    explanation: 'Order: A-D-B-C-E or similar. D is between A and B, so D is in the middle position.',
    difficulty: 'basic',
    timeLimit: 60
  },
  {
    id: 'seat-b-2',
    question: 'Six friends are sitting in a circle facing the center. A is to the immediate left of B. C is opposite to A. How many people are between A and C when counted clockwise?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation: 'In a circle of 6, opposite means 3 positions away. Clockwise from A to C: 2 people in between.',
    difficulty: 'basic',
    timeLimit: 60
  },
  // Add 18 more basic questions...
  {
    id: 'seat-b-3',
    question: 'Four people P, Q, R, S are sitting in a line. P is not at either end. Q is to the right of P. Who could be at the left end?',
    options: ['P', 'Q', 'R or S', 'Cannot be determined'],
    correctAnswer: 2,
    explanation: 'Since P is not at either end and Q is to the right of P, either R or S must be at the left end.',
    difficulty: 'basic',
    timeLimit: 50
  }
];

const intermediateQuestions: Question[] = [
  {
    id: 'seat-i-1',
    question: 'Eight people are sitting around a circular table. A is sitting opposite to B. C is sitting second to the right of A. D is sitting third to the left of B. How many people are sitting between C and D when counted clockwise from C?',
    options: ['2', '3', '4', '5'],
    correctAnswer: 1,
    explanation: 'Map the positions: A opposite B (4 seats apart). C is 2 right of A. D is 3 left of B. Count clockwise from C to D.',
    difficulty: 'intermediate',
    timeLimit: 90
  },
  // Add 19 more intermediate questions...
];

const advancedQuestions: Question[] = [
  {
    id: 'seat-a-1',
    question: 'Twelve people are sitting in two parallel rows with 6 people in each row. Row 1 faces south and Row 2 faces north. A from Row 1 is sitting third from the left end. B from Row 2 is sitting opposite to A. C from Row 1 is sitting second to the right of A. D from Row 2 is sitting immediate left of B. Who is sitting opposite to C?',
    options: ['B', 'D', 'Person to the right of D', 'Person to the left of B'],
    correctAnswer: 2,
    explanation: 'A is 3rd from left in Row 1. B is opposite A in Row 2. C is 2 right of A (5th position). D is immediate left of B. Person opposite C is to the right of D.',
    difficulty: 'advanced',
    timeLimit: 120
  },
  // Add 19 more advanced questions...
];

export const seatingArrangementTopic: TopicContent = {
  id: 'seating-arrangement',
  title: 'Seating Arrangement',
  category: 'logical',
  icon: '🪑',
  gameTheme: 'Arrange Characters Challenge',
  
  concept: 'Seating Arrangement problems test your ability to visualize spatial relationships and logical positioning. Master linear, circular, and parallel row arrangements to solve complex placement puzzles.',
  
  rules: [
    '⏱️ Timer enabled for each question',
    '⭐ +10 points per correct answer',
    '❌ Wrong answer = no points',
    '🔥 Streak bonus: 3 correct in a row = +5 bonus points',
    '🧠 Unlock next stage after 70% score'
  ],
  
  formulas: [
    {
      name: 'Circular Arrangement',
      formula: 'Opposite position = (Current position + n/2) mod n',
      example: 'In 8 seats, opposite of position 2 is (2+4) mod 8 = position 6'
    },
    {
      name: 'Linear Distance',
      formula: 'Distance = |Position A - Position B| - 1',
      example: 'Between position 2 and 5: |2-5| - 1 = 2 people in between'
    },
    {
      name: 'Clockwise Count',
      formula: 'Count = (End position - Start position + n) mod n',
      example: 'From position 7 to 2 in 8 seats clockwise: (2-7+8) mod 8 = 3'
    }
  ],
  
  methods: [
    {
      title: 'Draw the Diagram',
      description: 'Always sketch the arrangement. Use circles for circular, lines for linear, and parallel lines for row arrangements. Mark positions as you read clues.',
      example: 'For 6 people in circle: Draw 6 dots in circle, number them 1-6, mark names as given.'
    },
    {
      title: 'Start with Fixed Positions',
      description: 'Begin with absolute positions (e.g., "A is third from left") before relative positions (e.g., "B is to the right of A").',
      example: 'If "A is at position 3" and "B is right of A", place A first, then B at position 4.'
    },
    {
      title: 'Use Elimination',
      description: 'Cross out impossible positions as you place each person. This narrows down options quickly.',
      example: 'If A, B, C are placed, only 3 positions remain for D, E, F.'
    },
    {
      title: 'Facing Direction Matters',
      description: 'In parallel rows, "left" and "right" depend on facing direction. Always note which way each row faces.',
      example: 'Row 1 faces south: left means west. Row 2 faces north: left means east.'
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
  estimatedTime: 85
};
