// Direction Sense Puzzle Data Types and Puzzles

export type Direction = 'N' | 'E' | 'S' | 'W';
export type MoveType = 'forward' | 'backward' | 'turn-left' | 'turn-right' | 'move-left' | 'move-right';

export interface MoveInstruction {
    id: string;
    type: MoveType;
    steps?: number; // For forward/backward moves
    label: string;
    icon: string;
}

export interface DirectionPuzzle {
    id: string;
    title: string;
    description: string;
    difficulty: 'easy' | 'medium' | 'hard';
    gridSize: number;
    startPosition: { x: number; y: number };
    startDirection: Direction;
    moves: MoveInstruction[];
    questionType: 'final-position' | 'final-direction' | 'both';
    hints?: string[];
    timeLimit?: number; // in seconds
}

export const directionPuzzles: DirectionPuzzle[] = [
    {
        id: 'dp-001',
        title: 'Morning Walk',
        description: 'Alex starts walking from their home. Help trace their path and find where they end up.',
        difficulty: 'easy',
        gridSize: 7,
        startPosition: { x: 3, y: 3 },
        startDirection: 'N',
        moves: [
            { id: 'm1', type: 'forward', steps: 2, label: 'Walk 2 steps forward', icon: '⬆️' },
            { id: 'm2', type: 'turn-right', label: 'Turn right', icon: '↪️' },
            { id: 'm3', type: 'forward', steps: 1, label: 'Walk 1 step forward', icon: '⬆️' },
        ],
        questionType: 'final-position',
        hints: ['The character starts facing North', 'After turning right from North, you face East'],
        timeLimit: 60,
    },
    {
        id: 'dp-002',
        title: 'The Delivery Route',
        description: 'A delivery person follows these directions. Where do they end up facing?',
        difficulty: 'easy',
        gridSize: 7,
        startPosition: { x: 1, y: 5 },
        startDirection: 'E',
        moves: [
            { id: 'm1', type: 'forward', steps: 3, label: 'Move 3 steps forward', icon: '⬆️' },
            { id: 'm2', type: 'turn-left', label: 'Turn left', icon: '↩️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'Move 2 steps forward', icon: '⬆️' },
            { id: 'm4', type: 'turn-right', label: 'Turn right', icon: '↪️' },
        ],
        questionType: 'final-direction',
        hints: ['Track each turn carefully', 'Left from North is West, Right from North is East'],
        timeLimit: 90,
    },
    {
        id: 'dp-003',
        title: 'Lost in the City',
        description: 'A tourist follows a guide. Find their final position and direction.',
        difficulty: 'medium',
        gridSize: 9,
        startPosition: { x: 4, y: 4 },
        startDirection: 'S',
        moves: [
            { id: 'm1', type: 'forward', steps: 2, label: 'Walk 2 steps forward', icon: '⬆️' },
            { id: 'm2', type: 'turn-left', label: 'Turn left', icon: '↩️' },
            { id: 'm3', type: 'forward', steps: 3, label: 'Walk 3 steps forward', icon: '⬆️' },
            { id: 'm4', type: 'turn-right', label: 'Turn right', icon: '↪️' },
            { id: 'm5', type: 'backward', steps: 1, label: 'Step 1 backward', icon: '⬇️' },
        ],
        questionType: 'both',
        hints: ['Backward means moving in the opposite direction without turning', 'South is down on the map'],
        timeLimit: 120,
    },
    {
        id: 'dp-004',
        title: 'The Maze Runner',
        description: 'Navigate through a series of complex turns.',
        difficulty: 'medium',
        gridSize: 9,
        startPosition: { x: 2, y: 2 },
        startDirection: 'N',
        moves: [
            { id: 'm1', type: 'forward', steps: 3, label: 'Sprint 3 steps forward', icon: '⬆️' },
            { id: 'm2', type: 'turn-right', label: 'Turn right', icon: '↪️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'Walk 2 steps forward', icon: '⬆️' },
            { id: 'm4', type: 'turn-left', label: 'Turn left', icon: '↩️' },
            { id: 'm5', type: 'turn-left', label: 'Turn left again', icon: '↩️' },
            { id: 'm6', type: 'forward', steps: 1, label: 'Walk 1 step forward', icon: '⬆️' },
        ],
        questionType: 'final-position',
        hints: ['Two left turns from North will face you South', 'Pay attention to consecutive turns'],
        timeLimit: 120,
    },
    {
        id: 'dp-005',
        title: 'Secret Agent',
        description: 'Follow the coded instructions to find the drop location.',
        difficulty: 'hard',
        gridSize: 11,
        startPosition: { x: 5, y: 5 },
        startDirection: 'W',
        moves: [
            { id: 'm1', type: 'forward', steps: 2, label: 'Advance 2 blocks', icon: '⬆️' },
            { id: 'm2', type: 'turn-right', label: 'Turn right', icon: '↪️' },
            { id: 'm3', type: 'forward', steps: 4, label: 'Proceed 4 blocks', icon: '⬆️' },
            { id: 'm4', type: 'turn-left', label: 'Turn left', icon: '↩️' },
            { id: 'm5', type: 'backward', steps: 2, label: 'Retreat 2 blocks', icon: '⬇️' },
            { id: 'm6', type: 'turn-right', label: 'Turn right', icon: '↪️' },
            { id: 'm7', type: 'turn-right', label: 'Turn right', icon: '↪️' },
            { id: 'm8', type: 'forward', steps: 1, label: 'Advance 1 block', icon: '⬆️' },
        ],
        questionType: 'both',
        hints: ['West is left on the map', 'Four right turns bring you back to the original direction'],
        timeLimit: 180,
    },
    {
        id: 'dp-006',
        title: 'Patrol Route',
        description: 'A security guard follows their nightly patrol route.',
        difficulty: 'easy',
        gridSize: 7,
        startPosition: { x: 0, y: 3 },
        startDirection: 'E',
        moves: [
            { id: 'm1', type: 'forward', steps: 2, label: 'Walk 2 steps', icon: '⬆️' },
            { id: 'm2', type: 'turn-left', label: 'Turn left', icon: '↩️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'Walk 2 steps', icon: '⬆️' },
        ],
        questionType: 'final-position',
        hints: ['Start from the left edge', 'North is up on the map'],
        timeLimit: 60,
    },
    {
        id: 'dp-007',
        title: 'Dance Choreography',
        description: 'Follow the dance moves to find the final position on stage.',
        difficulty: 'medium',
        gridSize: 9,
        startPosition: { x: 4, y: 7 },
        startDirection: 'N',
        moves: [
            { id: 'm1', type: 'forward', steps: 2, label: 'Glide 2 steps forward', icon: '⬆️' },
            { id: 'm2', type: 'move-right', label: 'Side-step right', icon: '➡️' },
            { id: 'm3', type: 'move-right', label: 'Side-step right', icon: '➡️' },
            { id: 'm4', type: 'turn-left', label: 'Spin left', icon: '↩️' },
            { id: 'm5', type: 'forward', steps: 3, label: 'Leap 3 steps forward', icon: '⬆️' },
        ],
        questionType: 'both',
        hints: ['Side-step moves you without changing direction', 'The stage is viewed from the audience'],
        timeLimit: 120,
    },
    {
        id: 'dp-008',
        title: 'Robot Navigation',
        description: 'Program the robot with these commands. Where will it end up?',
        difficulty: 'hard',
        gridSize: 11,
        startPosition: { x: 5, y: 5 },
        startDirection: 'N',
        moves: [
            { id: 'm1', type: 'forward', steps: 3, label: 'MOVE(3)', icon: '⬆️' },
            { id: 'm2', type: 'turn-right', label: 'ROTATE(90)', icon: '↪️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'MOVE(2)', icon: '⬆️' },
            { id: 'm4', type: 'backward', steps: 1, label: 'MOVE(-1)', icon: '⬇️' },
            { id: 'm5', type: 'turn-left', label: 'ROTATE(-90)', icon: '↩️' },
            { id: 'm6', type: 'turn-left', label: 'ROTATE(-90)', icon: '↩️' },
            { id: 'm7', type: 'forward', steps: 4, label: 'MOVE(4)', icon: '⬆️' },
            { id: 'm8', type: 'turn-right', label: 'ROTATE(90)', icon: '↪️' },
            { id: 'm9', type: 'forward', steps: 2, label: 'MOVE(2)', icon: '⬆️' },
        ],
        questionType: 'both',
        hints: ['MOVE(-1) means backward', 'ROTATE uses degrees, 90 = right turn'],
        timeLimit: 180,
    },
    {
        id: 'dp-009',
        title: 'Treasure Hunt',
        description: 'Follow the pirate map instructions to find the buried treasure!',
        difficulty: 'easy',
        gridSize: 7,
        startPosition: { x: 1, y: 1 },
        startDirection: 'E',
        moves: [
            { id: 'm1', type: 'forward', steps: 3, label: 'Pace 3 steps East', icon: '⬆️' },
            { id: 'm2', type: 'turn-left', label: 'Turn to face the palm tree', icon: '↩️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'Walk 2 steps', icon: '⬆️' },
        ],
        questionType: 'final-position',
        hints: ['Start from the bottom-left corner', 'Turning left from East faces North'],
        timeLimit: 60,
    },
    {
        id: 'dp-010',
        title: 'Airport Terminal',
        description: 'Navigate through the airport following the gate signs.',
        difficulty: 'medium',
        gridSize: 9,
        startPosition: { x: 0, y: 4 },
        startDirection: 'E',
        moves: [
            { id: 'm1', type: 'forward', steps: 4, label: 'Walk to Gate A', icon: '⬆️' },
            { id: 'm2', type: 'turn-right', label: 'Turn toward Gate B', icon: '↪️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'Proceed to Gate B', icon: '⬆️' },
            { id: 'm4', type: 'turn-left', label: 'Turn left at the food court', icon: '↩️' },
            { id: 'm5', type: 'forward', steps: 3, label: 'Walk to Gate C', icon: '⬆️' },
            { id: 'm6', type: 'turn-left', label: 'Turn to face the window', icon: '↩️' },
        ],
        questionType: 'both',
        hints: ['You start at the terminal entrance', 'Track each turn direction carefully'],
        timeLimit: 120,
    },
    {
        id: 'dp-011',
        title: 'City Explorer',
        description: 'A tourist follows the walking tour guide through the city.',
        difficulty: 'medium',
        gridSize: 9,
        startPosition: { x: 4, y: 8 },
        startDirection: 'N',
        moves: [
            { id: 'm1', type: 'forward', steps: 3, label: 'Walk toward the monument', icon: '⬆️' },
            { id: 'm2', type: 'move-left', label: 'Sidestep left to take a photo', icon: '⬅️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'Continue forward', icon: '⬆️' },
            { id: 'm4', type: 'turn-right', label: 'Turn right at the cafe', icon: '↪️' },
            { id: 'm5', type: 'forward', steps: 2, label: 'Walk to the fountain', icon: '⬆️' },
        ],
        questionType: 'final-position',
        hints: ['Side-stepping maintains your facing direction', 'You start at the south end of the tour'],
        timeLimit: 120,
    },
    {
        id: 'dp-012',
        title: 'Warehouse Worker',
        description: 'Move the forklift through the warehouse following the dispatch order.',
        difficulty: 'hard',
        gridSize: 11,
        startPosition: { x: 1, y: 9 },
        startDirection: 'N',
        moves: [
            { id: 'm1', type: 'forward', steps: 4, label: 'Drive to Aisle A', icon: '⬆️' },
            { id: 'm2', type: 'turn-right', label: 'Turn into aisle', icon: '↪️' },
            { id: 'm3', type: 'forward', steps: 3, label: 'Move to shelf', icon: '⬆️' },
            { id: 'm4', type: 'backward', steps: 1, label: 'Back up', icon: '⬇️' },
            { id: 'm5', type: 'turn-left', label: 'Turn left', icon: '↩️' },
            { id: 'm6', type: 'forward', steps: 2, label: 'To Aisle B', icon: '⬆️' },
            { id: 'm7', type: 'turn-right', label: 'Turn right', icon: '↪️' },
            { id: 'm8', type: 'forward', steps: 5, label: 'To loading dock', icon: '⬆️' },
        ],
        questionType: 'both',
        hints: ['Start from the bottom-left area', 'Backing up doesn\'t change direction'],
        timeLimit: 180,
    },
    {
        id: 'dp-013',
        title: 'Hiking Trail',
        description: 'Follow the trail markers to reach the scenic viewpoint.',
        difficulty: 'hard',
        gridSize: 11,
        startPosition: { x: 5, y: 10 },
        startDirection: 'N',
        moves: [
            { id: 'm1', type: 'forward', steps: 3, label: 'Head to first marker', icon: '⬆️' },
            { id: 'm2', type: 'turn-left', label: 'Take the left fork', icon: '↩️' },
            { id: 'm3', type: 'forward', steps: 2, label: 'Continue on trail', icon: '⬆️' },
            { id: 'm4', type: 'turn-right', label: 'Turn at the boulder', icon: '↪️' },
            { id: 'm5', type: 'turn-right', label: 'Sharp right turn', icon: '↪️' },
            { id: 'm6', type: 'forward', steps: 4, label: 'Climb the ridge', icon: '⬆️' },
            { id: 'm7', type: 'move-left', label: 'Step left to viewpoint', icon: '⬅️' },
            { id: 'm8', type: 'move-left', label: 'Move to railing', icon: '⬅️' },
            { id: 'm9', type: 'turn-left', label: 'Face the valley', icon: '↩️' },
        ],
        questionType: 'both',
        hints: ['Start at the trailhead (bottom center)', 'Multiple turns in a row compound'],
        timeLimit: 180,
    },
];

// Helper function to get puzzles by difficulty
export const getPuzzlesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): DirectionPuzzle[] => {
    return directionPuzzles.filter(p => p.difficulty === difficulty);
};

// Get a random puzzle
export const getRandomDirectionPuzzle = (): DirectionPuzzle => {
    const index = Math.floor(Math.random() * directionPuzzles.length);
    return directionPuzzles[index];
};

// Get next puzzle
export const getNextPuzzle = (currentId: string): DirectionPuzzle | null => {
    const currentIndex = directionPuzzles.findIndex(p => p.id === currentId);
    if (currentIndex === -1 || currentIndex === directionPuzzles.length - 1) {
        return null;
    }
    return directionPuzzles[currentIndex + 1];
};
