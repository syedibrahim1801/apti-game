// Progress Tracking System - Types and Utilities

export interface PuzzleAttempt {
    puzzleId: string;
    puzzleType: 'direction' | 'coding' | 'logic' | 'deduction' | 'seating' | 'relations';
    difficulty: 'easy' | 'medium' | 'hard';
    score: number;
    timeSpent: number; // in seconds
    completed: boolean;
    hintsUsed: number;
    timestamp: number;
}

export interface DailyStreak {
    currentStreak: number;
    longestStreak: number;
    lastPlayedDate: string; // YYYY-MM-DD format
}

export interface SkillProgress {
    spatialReasoning: number;      // Direction Sense
    patternRecognition: number;    // Coding & Decoding
    logicalDeduction: number;      // Deduction Puzzles
    decisionSpeed: number;         // Based on time performance
    attentionToDetail: number;     // Based on hints usage
}

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt?: number;
    progress?: number;
    target?: number;
}

export interface UserProgress {
    totalPuzzlesSolved: number;
    totalTimeSpent: number; // in seconds
    totalScore: number;
    attempts: PuzzleAttempt[];
    streak: DailyStreak;
    skills: SkillProgress;
    achievements: Achievement[];
    puzzlesBestScores: Record<string, number>; // puzzleId -> best score
    lastUpdated: number;
}

// Default achievements
export const defaultAchievements: Achievement[] = [
    { id: 'first_puzzle', name: 'First Steps', description: 'Complete your first puzzle', icon: '🎯', target: 1 },
    { id: 'puzzle_10', name: 'Getting Started', description: 'Complete 10 puzzles', icon: '⭐', target: 10 },
    { id: 'puzzle_25', name: 'Puzzle Enthusiast', description: 'Complete 25 puzzles', icon: '🌟', target: 25 },
    { id: 'puzzle_50', name: 'Logic Master', description: 'Complete 50 puzzles', icon: '🏆', target: 50 },
    { id: 'perfect_score', name: 'Perfectionist', description: 'Get a perfect score on any puzzle', icon: '💯', target: 1 },
    { id: 'streak_3', name: 'Consistent', description: 'Maintain a 3-day streak', icon: '🔥', target: 3 },
    { id: 'streak_7', name: 'Dedicated', description: 'Maintain a 7-day streak', icon: '💪', target: 7 },
    { id: 'streak_30', name: 'Unstoppable', description: 'Maintain a 30-day streak', icon: '👑', target: 30 },
    { id: 'speed_demon', name: 'Speed Demon', description: 'Complete 5 puzzles in under 1 minute each', icon: '⚡', target: 5 },
    { id: 'no_hints', name: 'Independent', description: 'Complete 10 puzzles without hints', icon: '🧠', target: 10 },
    { id: 'all_easy', name: 'Easy Peasy', description: 'Complete all Easy difficulty puzzles', icon: '🟢', target: 1 },
    { id: 'all_medium', name: 'Rising Star', description: 'Complete all Medium difficulty puzzles', icon: '🟡', target: 1 },
    { id: 'all_hard', name: 'Elite Solver', description: 'Complete all Hard difficulty puzzles', icon: '🔴', target: 1 },
    { id: 'direction_master', name: 'Navigator', description: 'Complete all Direction Sense puzzles', icon: '🧭', target: 1 },
    { id: 'coding_master', name: 'Codebreaker', description: 'Complete all Coding puzzles', icon: '🔐', target: 1 },
    { id: 'logic_master', name: 'Flowchart Pro', description: 'Complete all Logic Flow puzzles', icon: '📊', target: 1 },
    { id: 'deduction_master', name: 'Detective', description: 'Complete all Deduction puzzles', icon: '🔍', target: 1 },
];

// Default progress
export const defaultProgress: UserProgress = {
    totalPuzzlesSolved: 0,
    totalTimeSpent: 0,
    totalScore: 0,
    attempts: [],
    streak: {
        currentStreak: 0,
        longestStreak: 0,
        lastPlayedDate: '',
    },
    skills: {
        spatialReasoning: 0,
        patternRecognition: 0,
        logicalDeduction: 0,
        decisionSpeed: 0,
        attentionToDetail: 0,
    },
    achievements: defaultAchievements.map(a => ({ ...a, progress: 0 })),
    puzzlesBestScores: {},
    lastUpdated: Date.now(),
};

const STORAGE_KEY = 'logic_lab_progress';

// Load progress from localStorage
export const loadProgress = (): UserProgress => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            // Merge with defaults to handle new achievements
            return {
                ...defaultProgress,
                ...parsed,
                achievements: defaultAchievements.map(defaultAch => {
                    const existing = parsed.achievements?.find((a: Achievement) => a.id === defaultAch.id);
                    return existing ? { ...defaultAch, ...existing } : { ...defaultAch, progress: 0 };
                }),
            };
        }
    } catch (error) {
        console.error('Failed to load progress:', error);
    }
    return { ...defaultProgress };
};

// Save progress to localStorage
export const saveProgress = (progress: UserProgress): void => {
    try {
        progress.lastUpdated = Date.now();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.error('Failed to save progress:', error);
    }
};

// Get today's date in YYYY-MM-DD format
const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
};

// Calculate if dates are consecutive
const areDatesConsecutive = (date1: string, date2: string): boolean => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1;
};

// Update streak
const updateStreak = (progress: UserProgress): void => {
    const today = getTodayDate();
    const lastPlayed = progress.streak.lastPlayedDate;

    if (!lastPlayed) {
        // First time playing
        progress.streak.currentStreak = 1;
    } else if (lastPlayed === today) {
        // Already played today, streak unchanged
        return;
    } else if (areDatesConsecutive(lastPlayed, today)) {
        // Consecutive day
        progress.streak.currentStreak += 1;
    } else {
        // Streak broken
        progress.streak.currentStreak = 1;
    }

    progress.streak.lastPlayedDate = today;
    progress.streak.longestStreak = Math.max(
        progress.streak.longestStreak,
        progress.streak.currentStreak
    );
};

// Calculate skill levels based on attempts
const updateSkills = (progress: UserProgress): void => {
    const attempts = progress.attempts;
    if (attempts.length === 0) return;

    // Spatial Reasoning - based on direction puzzles
    const directionAttempts = attempts.filter(a => a.puzzleType === 'direction' && a.completed);
    if (directionAttempts.length > 0) {
        const avgScore = directionAttempts.reduce((sum, a) => sum + a.score, 0) / directionAttempts.length;
        progress.skills.spatialReasoning = Math.min(100, Math.round(avgScore / 3 + directionAttempts.length * 2));
    }

    // Pattern Recognition - based on coding puzzles
    const codingAttempts = attempts.filter(a => a.puzzleType === 'coding' && a.completed);
    if (codingAttempts.length > 0) {
        const avgScore = codingAttempts.reduce((sum, a) => sum + a.score, 0) / codingAttempts.length;
        progress.skills.patternRecognition = Math.min(100, Math.round(avgScore / 3 + codingAttempts.length * 2));
    }

    // Logical Deduction - based on deduction and logic flow puzzles
    const logicAttempts = attempts.filter(
        a => (a.puzzleType === 'deduction' || a.puzzleType === 'logic') && a.completed
    );
    if (logicAttempts.length > 0) {
        const avgScore = logicAttempts.reduce((sum, a) => sum + a.score, 0) / logicAttempts.length;
        progress.skills.logicalDeduction = Math.min(100, Math.round(avgScore / 3 + logicAttempts.length * 2));
    }

    // Decision Speed - based on time performance
    const completedAttempts = attempts.filter(a => a.completed);
    if (completedAttempts.length > 0) {
        const avgTime = completedAttempts.reduce((sum, a) => sum + a.timeSpent, 0) / completedAttempts.length;
        // Faster = better. 60s = 100%, 180s = 50%, 300s+ = 20%
        const speedScore = Math.max(20, Math.min(100, 150 - (avgTime / 2)));
        progress.skills.decisionSpeed = Math.min(100, Math.round(speedScore + completedAttempts.length));
    }

    // Attention to Detail - based on hints usage
    if (completedAttempts.length > 0) {
        const noHintAttempts = completedAttempts.filter(a => a.hintsUsed === 0).length;
        const hintRatio = noHintAttempts / completedAttempts.length;
        progress.skills.attentionToDetail = Math.min(100, Math.round(hintRatio * 80 + completedAttempts.length));
    }
};

// Check and unlock achievements
const checkAchievements = (progress: UserProgress): string[] => {
    const newlyUnlocked: string[] = [];
    const now = Date.now();
    const completedAttempts = progress.attempts.filter(a => a.completed);
    const uniquePuzzlesSolved = new Set(completedAttempts.map(a => a.puzzleId)).size;

    for (const achievement of progress.achievements) {
        if (achievement.unlockedAt) continue; // Already unlocked

        let unlocked = false;
        let currentProgress = 0;

        switch (achievement.id) {
            case 'first_puzzle':
                currentProgress = Math.min(1, uniquePuzzlesSolved);
                unlocked = uniquePuzzlesSolved >= 1;
                break;

            case 'puzzle_10':
                currentProgress = Math.min(10, uniquePuzzlesSolved);
                unlocked = uniquePuzzlesSolved >= 10;
                break;

            case 'puzzle_25':
                currentProgress = Math.min(25, uniquePuzzlesSolved);
                unlocked = uniquePuzzlesSolved >= 25;
                break;

            case 'puzzle_50':
                currentProgress = Math.min(50, uniquePuzzlesSolved);
                unlocked = uniquePuzzlesSolved >= 50;
                break;

            case 'perfect_score':
                const hasPerfect = completedAttempts.some(a => a.score >= 300);
                currentProgress = hasPerfect ? 1 : 0;
                unlocked = hasPerfect;
                break;

            case 'streak_3':
                currentProgress = Math.min(3, progress.streak.longestStreak);
                unlocked = progress.streak.longestStreak >= 3;
                break;

            case 'streak_7':
                currentProgress = Math.min(7, progress.streak.longestStreak);
                unlocked = progress.streak.longestStreak >= 7;
                break;

            case 'streak_30':
                currentProgress = Math.min(30, progress.streak.longestStreak);
                unlocked = progress.streak.longestStreak >= 30;
                break;

            case 'speed_demon':
                const fastPuzzles = completedAttempts.filter(a => a.timeSpent < 60).length;
                currentProgress = Math.min(5, fastPuzzles);
                unlocked = fastPuzzles >= 5;
                break;

            case 'no_hints':
                const noHints = completedAttempts.filter(a => a.hintsUsed === 0).length;
                currentProgress = Math.min(10, noHints);
                unlocked = noHints >= 10;
                break;

            case 'direction_master':
                const directionPuzzles = new Set(
                    completedAttempts.filter(a => a.puzzleType === 'direction').map(a => a.puzzleId)
                ).size;
                currentProgress = directionPuzzles >= 13 ? 1 : 0;
                unlocked = directionPuzzles >= 13;
                break;

            case 'coding_master':
                const codingPuzzles = new Set(
                    completedAttempts.filter(a => a.puzzleType === 'coding').map(a => a.puzzleId)
                ).size;
                currentProgress = codingPuzzles >= 15 ? 1 : 0;
                unlocked = codingPuzzles >= 15;
                break;

            case 'logic_master':
                const logicPuzzles = new Set(
                    completedAttempts.filter(a => a.puzzleType === 'logic').map(a => a.puzzleId)
                ).size;
                currentProgress = logicPuzzles >= 15 ? 1 : 0;
                unlocked = logicPuzzles >= 15;
                break;

            case 'deduction_master':
                const deductionPuzzles = new Set(
                    completedAttempts.filter(a => a.puzzleType === 'deduction').map(a => a.puzzleId)
                ).size;
                currentProgress = deductionPuzzles >= 12 ? 1 : 0;
                unlocked = deductionPuzzles >= 12;
                break;

            case 'all_easy':
                const easyPuzzles = new Set(
                    completedAttempts.filter(a => a.difficulty === 'easy').map(a => a.puzzleId)
                ).size;
                // Assume ~15 easy puzzles total
                currentProgress = easyPuzzles >= 15 ? 1 : 0;
                unlocked = easyPuzzles >= 15;
                break;

            case 'all_medium':
                const mediumPuzzles = new Set(
                    completedAttempts.filter(a => a.difficulty === 'medium').map(a => a.puzzleId)
                ).size;
                currentProgress = mediumPuzzles >= 20 ? 1 : 0;
                unlocked = mediumPuzzles >= 20;
                break;

            case 'all_hard':
                const hardPuzzles = new Set(
                    completedAttempts.filter(a => a.difficulty === 'hard').map(a => a.puzzleId)
                ).size;
                currentProgress = hardPuzzles >= 15 ? 1 : 0;
                unlocked = hardPuzzles >= 15;
                break;
        }

        achievement.progress = currentProgress;

        if (unlocked) {
            achievement.unlockedAt = now;
            newlyUnlocked.push(achievement.id);
        }
    }

    return newlyUnlocked;
};

// Record a puzzle attempt
export const recordPuzzleAttempt = (attempt: Omit<PuzzleAttempt, 'timestamp'>): string[] => {
    const progress = loadProgress();

    const fullAttempt: PuzzleAttempt = {
        ...attempt,
        timestamp: Date.now(),
    };

    progress.attempts.push(fullAttempt);

    if (attempt.completed) {
        progress.totalPuzzlesSolved += 1;
        progress.totalScore += attempt.score;

        // Update best score
        const currentBest = progress.puzzlesBestScores[attempt.puzzleId] || 0;
        if (attempt.score > currentBest) {
            progress.puzzlesBestScores[attempt.puzzleId] = attempt.score;
        }
    }

    progress.totalTimeSpent += attempt.timeSpent;

    // Update streak
    updateStreak(progress);

    // Update skills
    updateSkills(progress);

    // Check achievements
    const newAchievements = checkAchievements(progress);

    // Save progress
    saveProgress(progress);

    return newAchievements;
};

// Get statistics
export interface ProgressStats {
    totalPuzzlesSolved: number;
    uniquePuzzlesSolved: number;
    totalTimeSpent: number;
    averageScore: number;
    currentStreak: number;
    longestStreak: number;
    puzzlesByType: Record<string, number>;
    puzzlesByDifficulty: Record<string, number>;
    recentAttempts: PuzzleAttempt[];
    skills: SkillProgress;
    achievements: Achievement[];
    unlockedAchievements: number;
    completionRate: number;
}

export const getProgressStats = (): ProgressStats => {
    const progress = loadProgress();
    const completedAttempts = progress.attempts.filter(a => a.completed);
    const uniquePuzzles = new Set(completedAttempts.map(a => a.puzzleId));

    // Count by type
    const puzzlesByType: Record<string, number> = {};
    const puzzlesByDifficulty: Record<string, number> = {};

    completedAttempts.forEach(a => {
        puzzlesByType[a.puzzleType] = (puzzlesByType[a.puzzleType] || 0) + 1;
        puzzlesByDifficulty[a.difficulty] = (puzzlesByDifficulty[a.difficulty] || 0) + 1;
    });

    const unlockedAchievements = progress.achievements.filter(a => a.unlockedAt).length;

    return {
        totalPuzzlesSolved: progress.totalPuzzlesSolved,
        uniquePuzzlesSolved: uniquePuzzles.size,
        totalTimeSpent: progress.totalTimeSpent,
        averageScore: completedAttempts.length > 0
            ? Math.round(progress.totalScore / completedAttempts.length)
            : 0,
        currentStreak: progress.streak.currentStreak,
        longestStreak: progress.streak.longestStreak,
        puzzlesByType,
        puzzlesByDifficulty,
        recentAttempts: progress.attempts.slice(-10).reverse(),
        skills: progress.skills,
        achievements: progress.achievements,
        unlockedAchievements,
        completionRate: Math.round((uniquePuzzles.size / 55) * 100), // 55 total puzzles
    };
};

// Reset progress
export const resetProgress = (): void => {
    saveProgress({ ...defaultProgress });
};

// Format time helper
export const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
};

// Format date helper
export const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};
