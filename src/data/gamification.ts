import { PowerUp, Badge } from '@/types/topic';

export const powerUps: PowerUp[] = [
  {
    id: 'hint',
    name: 'Hint',
    icon: '💡',
    description: 'Eliminate 2 wrong options',
    cost: 50
  },
  {
    id: 'skip',
    name: 'Skip',
    icon: '⏭️',
    description: 'Skip question without penalty',
    cost: 30
  },
  {
    id: 'double-score',
    name: 'Double Score',
    icon: '⚡',
    description: 'Get 2x points for next correct answer',
    cost: 100
  },
  {
    id: 'extra-time',
    name: 'Extra Time',
    icon: '⏰',
    description: 'Add 30 seconds to current question',
    cost: 40
  }
];

export const badges: Badge[] = [
  {
    id: 'aptitude-beginner',
    name: 'Aptitude Beginner',
    icon: '🌟',
    description: 'Complete your first topic',
    requirement: 'Complete any 1 topic (all 3 stages)'
  },
  {
    id: 'logic-explorer',
    name: 'Logic Explorer',
    icon: '🧭',
    description: 'Master 5 logical reasoning topics',
    requirement: 'Complete 5 logical reasoning topics'
  },
  {
    id: 'placement-warrior',
    name: 'Placement Warrior',
    icon: '⚔️',
    description: 'Clear 10 company rounds',
    requirement: 'Successfully clear 10 company rounds'
  },
  {
    id: 'company-crusher',
    name: 'Company Crusher',
    icon: '🏆',
    description: 'Clear all 20 company rounds',
    requirement: 'Clear all company rounds with 70%+ score'
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    icon: '⚡',
    description: 'Complete a stage in under 10 minutes',
    requirement: 'Finish any stage with 70%+ in under 10 minutes'
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    icon: '💯',
    description: 'Score 100% in any stage',
    requirement: 'Get all 20 questions correct in a stage'
  },
  {
    id: 'streak-master',
    name: 'Streak Master',
    icon: '🔥',
    description: 'Achieve 10 correct answers in a row',
    requirement: 'Get 10 consecutive correct answers'
  },
  {
    id: 'topic-champion',
    name: 'Topic Champion',
    icon: '👑',
    description: 'Complete all 33 topics',
    requirement: 'Master all quantitative and logical topics'
  }
];

export const streakBonuses = {
  3: 5,   // 3 in a row = +5 points
  5: 15,  // 5 in a row = +15 points
  10: 50  // 10 in a row = +50 points
};
