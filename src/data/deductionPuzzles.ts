// Deduction Puzzle Data Types and Puzzles

export type CellState = 'unknown' | 'true' | 'false';

export interface Entity {
    id: string;
    name: string;
    emoji: string;
    color?: string;
}

export interface Category {
    id: string;
    name: string;
    entities: Entity[];
}

export interface Clue {
    id: string;
    text: string;
    type: 'direct' | 'elimination' | 'relative' | 'conditional' | 'negative' | 'misleading';
    isRevealed?: boolean;
    affectedCells?: Array<{ row: string; col: string; state: CellState }>;
    explanation?: string;
    isMisleading?: boolean; // Doesn't actually help
}

export interface Solution {
    // Maps primary entity ID to array of matched entity IDs from other categories
    [primaryEntityId: string]: string[];
}

export interface DeductionPuzzle {
    id: string;
    title: string;
    description: string;
    scenario: string;
    difficulty: 'easy' | 'medium' | 'hard';
    categories: Category[];
    clues: Clue[];
    solution: Solution;
    hints?: string[];
    timeLimit?: number;
    storyline?: string;
}

// Helper: Check if solution is correct
export const checkSolution = (puzzle: DeductionPuzzle, userSolution: Solution): boolean => {
    const correctSolution = puzzle.solution;

    for (const [key, values] of Object.entries(correctSolution)) {
        if (!userSolution[key]) return false;
        if (values.length !== userSolution[key].length) return false;
        for (const value of values) {
            if (!userSolution[key].includes(value)) return false;
        }
    }

    return true;
};

// Puzzle collection
export const deductionPuzzles: DeductionPuzzle[] = [
    // Easy Puzzles
    {
        id: 'dp-001',
        title: 'The Pet Owners',
        description: 'Figure out which person owns which pet.',
        scenario: 'Three friends - Alex, Beth, and Carl - each own a different pet. Can you match each person to their pet?',
        difficulty: 'easy',
        categories: [
            {
                id: 'people',
                name: 'People',
                entities: [
                    { id: 'alex', name: 'Alex', emoji: '👨', color: '#3B82F6' },
                    { id: 'beth', name: 'Beth', emoji: '👩', color: '#EC4899' },
                    { id: 'carl', name: 'Carl', emoji: '👴', color: '#10B981' },
                ]
            },
            {
                id: 'pets',
                name: 'Pets',
                entities: [
                    { id: 'dog', name: 'Dog', emoji: '🐕', color: '#F59E0B' },
                    { id: 'cat', name: 'Cat', emoji: '🐱', color: '#8B5CF6' },
                    { id: 'bird', name: 'Bird', emoji: '🐦', color: '#06B6D4' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Alex is allergic to cats.',
                type: 'negative',
                affectedCells: [{ row: 'alex', col: 'cat', state: 'false' }],
                explanation: 'Alex cannot own the cat due to allergies.'
            },
            {
                id: 'c2',
                text: 'Beth loves animals that can fly.',
                type: 'direct',
                affectedCells: [
                    { row: 'beth', col: 'bird', state: 'true' },
                    { row: 'beth', col: 'dog', state: 'false' },
                    { row: 'beth', col: 'cat', state: 'false' }
                ],
                explanation: 'Beth owns the bird since it can fly.'
            },
            {
                id: 'c3',
                text: 'Carl mentioned he takes his pet for walks every morning.',
                type: 'direct',
                affectedCells: [
                    { row: 'carl', col: 'dog', state: 'true' },
                    { row: 'carl', col: 'cat', state: 'false' },
                    { row: 'carl', col: 'bird', state: 'false' }
                ],
                explanation: 'Only dogs are typically taken for walks, so Carl has the dog.'
            }
        ],
        solution: {
            'alex': ['cat'],
            'beth': ['bird'],
            'carl': ['dog']
        },
        hints: ['Think about what kind of pet you take for walks', 'Birds can fly!'],
        timeLimit: 120
    },
    {
        id: 'dp-002',
        title: 'Favorite Colors',
        description: 'Match each child to their favorite color.',
        scenario: 'Three children - Emma, Finn, and Grace - each have a different favorite color. Determine who likes which color.',
        difficulty: 'easy',
        categories: [
            {
                id: 'children',
                name: 'Children',
                entities: [
                    { id: 'emma', name: 'Emma', emoji: '👧', color: '#F472B6' },
                    { id: 'finn', name: 'Finn', emoji: '👦', color: '#60A5FA' },
                    { id: 'grace', name: 'Grace', emoji: '👧', color: '#34D399' },
                ]
            },
            {
                id: 'colors',
                name: 'Colors',
                entities: [
                    { id: 'red', name: 'Red', emoji: '🔴', color: '#EF4444' },
                    { id: 'blue', name: 'Blue', emoji: '🔵', color: '#3B82F6' },
                    { id: 'green', name: 'Green', emoji: '🟢', color: '#22C55E' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Emma\'s favorite color is not blue.',
                type: 'negative',
                affectedCells: [{ row: 'emma', col: 'blue', state: 'false' }],
                explanation: 'Emma doesn\'t like blue.'
            },
            {
                id: 'c2',
                text: 'Finn\'s room is painted in his favorite color - the color of the sky.',
                type: 'direct',
                affectedCells: [
                    { row: 'finn', col: 'blue', state: 'true' },
                    { row: 'finn', col: 'red', state: 'false' },
                    { row: 'finn', col: 'green', state: 'false' }
                ],
                explanation: 'The sky is blue, so Finn likes blue.'
            },
            {
                id: 'c3',
                text: 'Grace doesn\'t like the same color as stop signs.',
                type: 'negative',
                affectedCells: [{ row: 'grace', col: 'red', state: 'false' }],
                explanation: 'Stop signs are red, so Grace doesn\'t like red.'
            }
        ],
        solution: {
            'emma': ['red'],
            'finn': ['blue'],
            'grace': ['green']
        },
        hints: ['What color is the sky?', 'Stop signs are red'],
        timeLimit: 120
    },

    // Medium Puzzles
    {
        id: 'dp-003',
        title: 'The Mystery Dinner',
        description: 'Determine who ordered which meal and drink.',
        scenario: 'Four friends went to dinner. Each ordered a different main course and drink. Figure out what everyone ordered!',
        difficulty: 'medium',
        categories: [
            {
                id: 'friends',
                name: 'Friends',
                entities: [
                    { id: 'anna', name: 'Anna', emoji: '👩‍🦰', color: '#F97316' },
                    { id: 'ben', name: 'Ben', emoji: '👨', color: '#3B82F6' },
                    { id: 'cara', name: 'Cara', emoji: '👩', color: '#A855F7' },
                    { id: 'dan', name: 'Dan', emoji: '👨‍🦱', color: '#22C55E' },
                ]
            },
            {
                id: 'meals',
                name: 'Meals',
                entities: [
                    { id: 'pasta', name: 'Pasta', emoji: '🍝', color: '#FCD34D' },
                    { id: 'steak', name: 'Steak', emoji: '🥩', color: '#EF4444' },
                    { id: 'salad', name: 'Salad', emoji: '🥗', color: '#22C55E' },
                    { id: 'fish', name: 'Fish', emoji: '🐟', color: '#06B6D4' },
                ]
            },
            {
                id: 'drinks',
                name: 'Drinks',
                entities: [
                    { id: 'water', name: 'Water', emoji: '💧', color: '#93C5FD' },
                    { id: 'soda', name: 'Soda', emoji: '🥤', color: '#F87171' },
                    { id: 'juice', name: 'Juice', emoji: '🧃', color: '#FB923C' },
                    { id: 'tea', name: 'Tea', emoji: '🍵', color: '#A3E635' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Anna is vegetarian.',
                type: 'elimination',
                affectedCells: [
                    { row: 'anna', col: 'steak', state: 'false' },
                    { row: 'anna', col: 'fish', state: 'false' }
                ],
                explanation: 'Vegetarians don\'t eat meat or fish.'
            },
            {
                id: 'c2',
                text: 'Ben ordered the same color food as his drink.',
                type: 'relative',
                explanation: 'Ben\'s food and drink match in color somehow.'
            },
            {
                id: 'c3',
                text: 'Cara is allergic to seafood and doesn\'t drink caffeine.',
                type: 'elimination',
                affectedCells: [
                    { row: 'cara', col: 'fish', state: 'false' },
                    { row: 'cara', col: 'tea', state: 'false' }
                ],
                explanation: 'Cara can\'t have fish or tea.'
            },
            {
                id: 'c4',
                text: 'Dan loves red meat and always drinks water.',
                type: 'direct',
                affectedCells: [
                    { row: 'dan', col: 'steak', state: 'true' },
                    { row: 'dan', col: 'water', state: 'true' },
                    { row: 'dan', col: 'pasta', state: 'false' },
                    { row: 'dan', col: 'salad', state: 'false' },
                    { row: 'dan', col: 'fish', state: 'false' },
                    { row: 'dan', col: 'soda', state: 'false' },
                    { row: 'dan', col: 'juice', state: 'false' },
                    { row: 'dan', col: 'tea', state: 'false' }
                ],
                explanation: 'Dan has steak and water directly stated.'
            },
            {
                id: 'c5',
                text: 'The person who ordered pasta drank juice.',
                type: 'conditional',
                explanation: 'Pasta comes with juice.'
            },
            {
                id: 'c6',
                text: 'Anna didn\'t drink soda.',
                type: 'negative',
                affectedCells: [{ row: 'anna', col: 'soda', state: 'false' }],
                explanation: 'Anna avoids soda.'
            }
        ],
        solution: {
            'anna': ['salad', 'tea'],
            'ben': ['fish', 'soda'],
            'cara': ['pasta', 'juice'],
            'dan': ['steak', 'water']
        },
        hints: [
            'Start with what you know for certain (Dan\'s order)',
            'Anna can only have pasta or salad',
            'If Cara can\'t have fish, and Dan has steak...'
        ],
        timeLimit: 240
    },
    {
        id: 'dp-004',
        title: 'Office Seating',
        description: 'Figure out which employee sits in which office on which floor.',
        scenario: 'Four employees work in a building. Each has their own office on a different floor. Determine the arrangement!',
        difficulty: 'medium',
        categories: [
            {
                id: 'employees',
                name: 'Employees',
                entities: [
                    { id: 'kate', name: 'Kate', emoji: '👩‍💼', color: '#EC4899' },
                    { id: 'leo', name: 'Leo', emoji: '👨‍💼', color: '#8B5CF6' },
                    { id: 'mia', name: 'Mia', emoji: '👩‍💻', color: '#06B6D4' },
                    { id: 'nick', name: 'Nick', emoji: '👨‍🔧', color: '#F59E0B' },
                ]
            },
            {
                id: 'floors',
                name: 'Floors',
                entities: [
                    { id: 'floor1', name: 'Floor 1', emoji: '1️⃣', color: '#22C55E' },
                    { id: 'floor2', name: 'Floor 2', emoji: '2️⃣', color: '#3B82F6' },
                    { id: 'floor3', name: 'Floor 3', emoji: '3️⃣', color: '#EAB308' },
                    { id: 'floor4', name: 'Floor 4', emoji: '4️⃣', color: '#EF4444' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Kate works on a higher floor than Leo.',
                type: 'relative',
                explanation: 'Kate\'s floor number > Leo\'s floor number.'
            },
            {
                id: 'c2',
                text: 'Mia is afraid of heights and works on the lowest floor.',
                type: 'direct',
                affectedCells: [
                    { row: 'mia', col: 'floor1', state: 'true' },
                    { row: 'mia', col: 'floor2', state: 'false' },
                    { row: 'mia', col: 'floor3', state: 'false' },
                    { row: 'mia', col: 'floor4', state: 'false' }
                ],
                explanation: 'Mia is on Floor 1.'
            },
            {
                id: 'c3',
                text: 'Nick doesn\'t work on Floor 2 or Floor 4.',
                type: 'negative',
                affectedCells: [
                    { row: 'nick', col: 'floor2', state: 'false' },
                    { row: 'nick', col: 'floor4', state: 'false' }
                ],
                explanation: 'Nick is limited to Floor 1 or 3.'
            },
            {
                id: 'c4',
                text: 'Leo works exactly one floor below Kate.',
                type: 'relative',
                explanation: 'Kate and Leo are on adjacent floors, Kate higher.'
            },
            {
                id: 'c5',
                text: 'The IT department is on Floor 3, where Nick works.',
                type: 'direct',
                affectedCells: [
                    { row: 'nick', col: 'floor3', state: 'true' },
                    { row: 'nick', col: 'floor1', state: 'false' }
                ],
                explanation: 'Nick is on Floor 3.'
            }
        ],
        solution: {
            'kate': ['floor4'],
            'leo': ['floor2'],
            'mia': ['floor1'],
            'nick': ['floor3']
        },
        hints: [
            'Mia is definitely on Floor 1',
            'Nick must be on Floor 3',
            'If Leo is one below Kate, find which floors they can be on'
        ],
        timeLimit: 180
    },

    // Hard Puzzles
    {
        id: 'dp-005',
        title: 'The Costume Party',
        description: 'Deduce who wore which costume and brought which dessert.',
        scenario: 'Five friends attended a costume party. Each wore a unique costume and brought a different dessert. Unravel the mystery!',
        difficulty: 'hard',
        categories: [
            {
                id: 'friends',
                name: 'Friends',
                entities: [
                    { id: 'olivia', name: 'Olivia', emoji: '👩', color: '#F472B6' },
                    { id: 'peter', name: 'Peter', emoji: '👨', color: '#60A5FA' },
                    { id: 'quinn', name: 'Quinn', emoji: '🧑', color: '#A78BFA' },
                    { id: 'rachel', name: 'Rachel', emoji: '👩‍🦱', color: '#34D399' },
                    { id: 'sam', name: 'Sam', emoji: '👨‍🦰', color: '#FB923C' },
                ]
            },
            {
                id: 'costumes',
                name: 'Costumes',
                entities: [
                    { id: 'vampire', name: 'Vampire', emoji: '🧛', color: '#7C3AED' },
                    { id: 'witch', name: 'Witch', emoji: '🧙‍♀️', color: '#059669' },
                    { id: 'ghost', name: 'Ghost', emoji: '👻', color: '#E5E7EB' },
                    { id: 'pirate', name: 'Pirate', emoji: '🏴‍☠️', color: '#1F2937' },
                    { id: 'robot', name: 'Robot', emoji: '🤖', color: '#9CA3AF' },
                ]
            },
            {
                id: 'desserts',
                name: 'Desserts',
                entities: [
                    { id: 'cake', name: 'Cake', emoji: '🎂', color: '#EC4899' },
                    { id: 'cookies', name: 'Cookies', emoji: '🍪', color: '#D97706' },
                    { id: 'pie', name: 'Pie', emoji: '🥧', color: '#DC2626' },
                    { id: 'icecream', name: 'Ice Cream', emoji: '🍦', color: '#FCD34D' },
                    { id: 'brownies', name: 'Brownies', emoji: '🟫', color: '#78350F' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'The person dressed as a vampire brought the cake.',
                type: 'conditional',
                explanation: 'Vampire = Cake'
            },
            {
                id: 'c2',
                text: 'Olivia didn\'t dress as a witch or ghost.',
                type: 'negative',
                affectedCells: [
                    { row: 'olivia', col: 'witch', state: 'false' },
                    { row: 'olivia', col: 'ghost', state: 'false' }
                ],
                explanation: 'Olivia wore vampire, pirate, or robot.'
            },
            {
                id: 'c3',
                text: 'Peter brought cookies and didn\'t dress as a robot.',
                type: 'direct',
                affectedCells: [
                    { row: 'peter', col: 'cookies', state: 'true' },
                    { row: 'peter', col: 'robot', state: 'false' },
                    { row: 'peter', col: 'cake', state: 'false' },
                    { row: 'peter', col: 'pie', state: 'false' },
                    { row: 'peter', col: 'icecream', state: 'false' },
                    { row: 'peter', col: 'brownies', state: 'false' }
                ],
                explanation: 'Peter has cookies and isn\'t the robot.'
            },
            {
                id: 'c4',
                text: 'Quinn dressed as the ghost.',
                type: 'direct',
                affectedCells: [
                    { row: 'quinn', col: 'ghost', state: 'true' },
                    { row: 'quinn', col: 'vampire', state: 'false' },
                    { row: 'quinn', col: 'witch', state: 'false' },
                    { row: 'quinn', col: 'pirate', state: 'false' },
                    { row: 'quinn', col: 'robot', state: 'false' }
                ],
                explanation: 'Quinn is definitely the ghost.'
            },
            {
                id: 'c5',
                text: 'Rachel didn\'t bring brownies or ice cream.',
                type: 'negative',
                affectedCells: [
                    { row: 'rachel', col: 'brownies', state: 'false' },
                    { row: 'rachel', col: 'icecream', state: 'false' }
                ],
                explanation: 'Rachel brought cake, cookies, or pie.'
            },
            {
                id: 'c6',
                text: 'Sam wore the pirate costume.',
                type: 'direct',
                affectedCells: [
                    { row: 'sam', col: 'pirate', state: 'true' },
                    { row: 'sam', col: 'vampire', state: 'false' },
                    { row: 'sam', col: 'witch', state: 'false' },
                    { row: 'sam', col: 'ghost', state: 'false' },
                    { row: 'sam', col: 'robot', state: 'false' }
                ],
                explanation: 'Sam is the pirate.'
            },
            {
                id: 'c7',
                text: 'The witch brought pie.',
                type: 'conditional',
                explanation: 'Witch = Pie'
            },
            {
                id: 'c8',
                text: 'Olivia wore a costume that starts with the same letter as her name.',
                type: 'misleading',
                isMisleading: true,
                explanation: 'This is a red herring - no costume starts with O!'
            },
            {
                id: 'c9',
                text: 'The robot brought ice cream.',
                type: 'conditional',
                explanation: 'Robot = Ice Cream'
            }
        ],
        solution: {
            'olivia': ['vampire', 'cake'],
            'peter': ['witch', 'cookies'],
            'quinn': ['ghost', 'brownies'],
            'rachel': ['robot', 'icecream'],
            'sam': ['pirate', 'pie']
        },
        hints: [
            'Start with direct facts: Quinn is ghost, Sam is pirate',
            'Peter has cookies, so he\'s not the vampire (vampire has cake)',
            'Figure out who must be the vampire based on elimination'
        ],
        timeLimit: 360
    },
    {
        id: 'dp-006',
        title: 'The Suspect Lineup',
        description: 'Identify the culprit from witness statements.',
        scenario: 'A valuable painting was stolen! Five suspects were seen near the museum. Use witness statements to find the thief!',
        difficulty: 'hard',
        categories: [
            {
                id: 'suspects',
                name: 'Suspects',
                entities: [
                    { id: 'victor', name: 'Victor', emoji: '🕵️', color: '#1E3A8A' },
                    { id: 'wendy', name: 'Wendy', emoji: '👩‍🦳', color: '#BE185D' },
                    { id: 'xavier', name: 'Xavier', emoji: '🧔', color: '#047857' },
                    { id: 'yuki', name: 'Yuki', emoji: '👩‍🎤', color: '#7C3AED' },
                    { id: 'zack', name: 'Zack', emoji: '👨‍🎨', color: '#EA580C' },
                ]
            },
            {
                id: 'alibis',
                name: 'Alibis',
                entities: [
                    { id: 'restaurant', name: 'Restaurant', emoji: '🍽️', color: '#DC2626' },
                    { id: 'home', name: 'Home', emoji: '🏠', color: '#2563EB' },
                    { id: 'gym', name: 'Gym', emoji: '🏋️', color: '#16A34A' },
                    { id: 'museum', name: 'Museum', emoji: '🏛️', color: '#CA8A04' },
                    { id: 'park', name: 'Park', emoji: '🌳', color: '#65A30D' },
                ]
            },
            {
                id: 'evidence',
                name: 'Evidence',
                entities: [
                    { id: 'innocent', name: 'Innocent', emoji: '✅', color: '#22C55E' },
                    { id: 'guilty', name: 'Guilty', emoji: '🚨', color: '#EF4444' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Witness 1: "I saw Victor at the restaurant during the theft."',
                type: 'direct',
                affectedCells: [
                    { row: 'victor', col: 'restaurant', state: 'true' },
                    { row: 'victor', col: 'museum', state: 'false' },
                    { row: 'victor', col: 'innocent', state: 'true' }
                ],
                explanation: 'Victor has an alibi - he was at the restaurant.'
            },
            {
                id: 'c2',
                text: 'Witness 2: "Wendy was at home with her family all evening."',
                type: 'direct',
                affectedCells: [
                    { row: 'wendy', col: 'home', state: 'true' },
                    { row: 'wendy', col: 'museum', state: 'false' },
                    { row: 'wendy', col: 'innocent', state: 'true' }
                ],
                explanation: 'Wendy was home with witnesses.'
            },
            {
                id: 'c3',
                text: 'Security footage shows someone at the museum at 8pm.',
                type: 'conditional',
                explanation: 'The thief was at the museum.'
            },
            {
                id: 'c4',
                text: 'Xavier claims he was at the gym, but the gym was closed that day.',
                type: 'elimination',
                affectedCells: [
                    { row: 'xavier', col: 'gym', state: 'false' }
                ],
                explanation: 'Xavier\'s alibi is false!'
            },
            {
                id: 'c5',
                text: 'Yuki was photographed at the park for a magazine shoot.',
                type: 'direct',
                affectedCells: [
                    { row: 'yuki', col: 'park', state: 'true' },
                    { row: 'yuki', col: 'museum', state: 'false' },
                    { row: 'yuki', col: 'innocent', state: 'true' }
                ],
                explanation: 'Yuki has photographic proof of her alibi.'
            },
            {
                id: 'c6',
                text: 'Zack was caught on camera entering the gym at 7pm.',
                type: 'direct',
                affectedCells: [
                    { row: 'zack', col: 'gym', state: 'true' },
                    { row: 'zack', col: 'museum', state: 'false' },
                    { row: 'zack', col: 'innocent', state: 'true' }
                ],
                explanation: 'Zack was at the gym (which contradicts Xavier\'s claim).'
            },
            {
                id: 'c7',
                text: 'The thief left a glove with the letter "X" embroidered on it.',
                type: 'misleading',
                isMisleading: true,
                explanation: 'This seems to point to Xavier but could be planted evidence.'
            },
            {
                id: 'c8',
                text: 'Museum guard: "I only saw one unfamiliar face that night."',
                type: 'conditional',
                explanation: 'Only one suspect was at the museum.'
            }
        ],
        solution: {
            'victor': ['restaurant', 'innocent'],
            'wendy': ['home', 'innocent'],
            'xavier': ['museum', 'guilty'],
            'yuki': ['park', 'innocent'],
            'zack': ['gym', 'innocent']
        },
        hints: [
            'Check whose alibi doesn\'t hold up',
            'The gym was closed - who claimed to be there?',
            'Four people have solid alibis...'
        ],
        timeLimit: 300
    },
    {
        id: 'dp-007',
        title: 'Book Club Meeting',
        description: 'Figure out what book each member is reading and their favorite genre.',
        scenario: 'Four book club members each brought a different book and prefer different genres.',
        difficulty: 'medium',
        categories: [
            {
                id: 'members',
                name: 'Members',
                entities: [
                    { id: 'alice', name: 'Alice', emoji: '📚', color: '#8B5CF6' },
                    { id: 'bob', name: 'Bob', emoji: '📖', color: '#3B82F6' },
                    { id: 'carol', name: 'Carol', emoji: '📕', color: '#EC4899' },
                    { id: 'david', name: 'David', emoji: '📗', color: '#22C55E' },
                ]
            },
            {
                id: 'genres',
                name: 'Genres',
                entities: [
                    { id: 'mystery', name: 'Mystery', emoji: '🔍', color: '#6366F1' },
                    { id: 'romance', name: 'Romance', emoji: '💕', color: '#F472B6' },
                    { id: 'scifi', name: 'Sci-Fi', emoji: '🚀', color: '#06B6D4' },
                    { id: 'fantasy', name: 'Fantasy', emoji: '🧙', color: '#A855F7' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Alice doesn\'t like mystery or fantasy books.',
                type: 'negative',
                affectedCells: [
                    { row: 'alice', col: 'mystery', state: 'false' },
                    { row: 'alice', col: 'fantasy', state: 'false' }
                ],
                explanation: 'Alice only reads romance or sci-fi.'
            },
            {
                id: 'c2',
                text: 'Bob loves solving puzzles, which reflects in his reading.',
                type: 'direct',
                affectedCells: [
                    { row: 'bob', col: 'mystery', state: 'true' },
                    { row: 'bob', col: 'romance', state: 'false' },
                    { row: 'bob', col: 'scifi', state: 'false' },
                    { row: 'bob', col: 'fantasy', state: 'false' }
                ],
                explanation: 'Puzzle-lovers typically enjoy mystery!'
            },
            {
                id: 'c3',
                text: 'Carol thinks spaceships are boring.',
                type: 'negative',
                affectedCells: [{ row: 'carol', col: 'scifi', state: 'false' }],
                explanation: 'Carol doesn\'t read sci-fi.'
            },
            {
                id: 'c4',
                text: 'David\'s favorite book has dragons in it.',
                type: 'direct',
                affectedCells: [
                    { row: 'david', col: 'fantasy', state: 'true' },
                    { row: 'david', col: 'mystery', state: 'false' },
                    { row: 'david', col: 'romance', state: 'false' },
                    { row: 'david', col: 'scifi', state: 'false' }
                ],
                explanation: 'Dragons = Fantasy!'
            }
        ],
        solution: {
            'alice': ['scifi'],
            'bob': ['mystery'],
            'carol': ['romance'],
            'david': ['fantasy']
        },
        hints: [
            'Dragons are typically in fantasy books',
            'Who likes solving puzzles?',
            'Process of elimination helps with Alice and Carol'
        ],
        timeLimit: 150
    },
    {
        id: 'dp-008',
        title: 'Sports Tournament',
        description: 'Match each athlete to their sport and medal.',
        scenario: 'Four athletes competed in different sports at the tournament. Figure out who won which medal in which sport!',
        difficulty: 'medium',
        categories: [
            {
                id: 'athletes',
                name: 'Athletes',
                entities: [
                    { id: 'eva', name: 'Eva', emoji: '🏃‍♀️', color: '#EC4899' },
                    { id: 'frank', name: 'Frank', emoji: '🏃', color: '#3B82F6' },
                    { id: 'gina', name: 'Gina', emoji: '🤸‍♀️', color: '#10B981' },
                    { id: 'henry', name: 'Henry', emoji: '🏋️', color: '#F59E0B' },
                ]
            },
            {
                id: 'sports',
                name: 'Sports',
                entities: [
                    { id: 'tennis', name: 'Tennis', emoji: '🎾', color: '#84CC16' },
                    { id: 'swimming', name: 'Swimming', emoji: '🏊', color: '#06B6D4' },
                    { id: 'running', name: 'Running', emoji: '🏃', color: '#EF4444' },
                    { id: 'cycling', name: 'Cycling', emoji: '🚴', color: '#8B5CF6' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Eva can\'t swim.',
                type: 'negative',
                affectedCells: [{ row: 'eva', col: 'swimming', state: 'false' }],
                explanation: 'Eva doesn\'t do swimming.'
            },
            {
                id: 'c2',
                text: 'Frank competed in a water sport.',
                type: 'direct',
                affectedCells: [
                    { row: 'frank', col: 'swimming', state: 'true' },
                    { row: 'frank', col: 'tennis', state: 'false' },
                    { row: 'frank', col: 'running', state: 'false' },
                    { row: 'frank', col: 'cycling', state: 'false' }
                ],
                explanation: 'Swimming is the only water sport.'
            },
            {
                id: 'c3',
                text: 'Gina uses a racket in her sport.',
                type: 'direct',
                affectedCells: [
                    { row: 'gina', col: 'tennis', state: 'true' },
                    { row: 'gina', col: 'swimming', state: 'false' },
                    { row: 'gina', col: 'running', state: 'false' },
                    { row: 'gina', col: 'cycling', state: 'false' }
                ],
                explanation: 'Tennis uses a racket.'
            },
            {
                id: 'c4',
                text: 'Henry doesn\'t run or cycle.',
                type: 'negative',
                affectedCells: [
                    { row: 'henry', col: 'running', state: 'false' },
                    { row: 'henry', col: 'cycling', state: 'false' }
                ],
                explanation: 'Henry is limited to tennis or swimming.'
            }
        ],
        solution: {
            'eva': ['running'],
            'frank': ['swimming'],
            'gina': ['tennis'],
            'henry': ['cycling']
        },
        hints: [
            'Frank is definitely in swimming',
            'Gina plays tennis',
            'Use elimination for Eva and Henry'
        ],
        timeLimit: 150
    },
    {
        id: 'dp-009',
        title: 'Ice Cream Shop',
        description: 'Match each customer to their ice cream flavor and topping.',
        scenario: 'Four customers at the ice cream shop each ordered different flavors with different toppings.',
        difficulty: 'easy',
        categories: [
            {
                id: 'customers',
                name: 'Customers',
                entities: [
                    { id: 'ivy', name: 'Ivy', emoji: '👧', color: '#10B981' },
                    { id: 'jack', name: 'Jack', emoji: '👦', color: '#3B82F6' },
                    { id: 'kim', name: 'Kim', emoji: '👩', color: '#EC4899' },
                ]
            },
            {
                id: 'flavors',
                name: 'Flavors',
                entities: [
                    { id: 'vanilla', name: 'Vanilla', emoji: '🍦', color: '#FEF3C7' },
                    { id: 'chocolate', name: 'Chocolate', emoji: '🍫', color: '#78350F' },
                    { id: 'strawberry', name: 'Strawberry', emoji: '🍓', color: '#F472B6' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Ivy is allergic to chocolate.',
                type: 'negative',
                affectedCells: [{ row: 'ivy', col: 'chocolate', state: 'false' }],
                explanation: 'Ivy can\'t have chocolate.'
            },
            {
                id: 'c2',
                text: 'Jack always orders the flavor that matches his favorite fruit - berries with a red color.',
                type: 'direct',
                affectedCells: [
                    { row: 'jack', col: 'strawberry', state: 'true' },
                    { row: 'jack', col: 'vanilla', state: 'false' },
                    { row: 'jack', col: 'chocolate', state: 'false' }
                ],
                explanation: 'Strawberry is a red berry.'
            },
            {
                id: 'c3',
                text: 'Kim doesn\'t like fruity flavors.',
                type: 'negative',
                affectedCells: [{ row: 'kim', col: 'strawberry', state: 'false' }],
                explanation: 'Kim avoids strawberry.'
            }
        ],
        solution: {
            'ivy': ['vanilla'],
            'jack': ['strawberry'],
            'kim': ['chocolate']
        },
        hints: [
            'Jack likes strawberries',
            'What\'s left for Ivy and Kim?'
        ],
        timeLimit: 90
    },
    {
        id: 'dp-010',
        title: 'Vacation Destinations',
        description: 'Figure out where each family is vacationing.',
        scenario: 'Four families are going on vacation to different destinations. Match each family to their destination!',
        difficulty: 'medium',
        categories: [
            {
                id: 'families',
                name: 'Families',
                entities: [
                    { id: 'lees', name: 'The Lees', emoji: '👨‍👩‍👧', color: '#F97316' },
                    { id: 'martins', name: 'The Martins', emoji: '👨‍👩‍👦', color: '#8B5CF6' },
                    { id: 'nguyens', name: 'The Nguyens', emoji: '👨‍👩‍👧‍👦', color: '#06B6D4' },
                    { id: 'obrien', name: 'The O\'Briens', emoji: '👨‍👩‍👦‍👦', color: '#22C55E' },
                ]
            },
            {
                id: 'destinations',
                name: 'Destinations',
                entities: [
                    { id: 'beach', name: 'Beach', emoji: '🏖️', color: '#FCD34D' },
                    { id: 'mountains', name: 'Mountains', emoji: '⛰️', color: '#78716C' },
                    { id: 'city', name: 'City', emoji: '🏙️', color: '#6366F1' },
                    { id: 'theme_park', name: 'Theme Park', emoji: '🎢', color: '#EC4899' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'The Lees are afraid of roller coasters.',
                type: 'negative',
                affectedCells: [{ row: 'lees', col: 'theme_park', state: 'false' }],
                explanation: 'The Lees won\'t go to a theme park.'
            },
            {
                id: 'c2',
                text: 'The Martins love skiing and snow.',
                type: 'direct',
                affectedCells: [
                    { row: 'martins', col: 'mountains', state: 'true' },
                    { row: 'martins', col: 'beach', state: 'false' },
                    { row: 'martins', col: 'city', state: 'false' },
                    { row: 'martins', col: 'theme_park', state: 'false' }
                ],
                explanation: 'Skiing = Mountains.'
            },
            {
                id: 'c3',
                text: 'The Nguyens want to see museums and skyscrapers.',
                type: 'direct',
                affectedCells: [
                    { row: 'nguyens', col: 'city', state: 'true' },
                    { row: 'nguyens', col: 'beach', state: 'false' },
                    { row: 'nguyens', col: 'mountains', state: 'false' },
                    { row: 'nguyens', col: 'theme_park', state: 'false' }
                ],
                explanation: 'Museums and skyscrapers = City.'
            },
            {
                id: 'c4',
                text: 'The O\'Briens kids are excited about the big roller coaster.',
                type: 'direct',
                affectedCells: [
                    { row: 'obrien', col: 'theme_park', state: 'true' },
                    { row: 'obrien', col: 'beach', state: 'false' },
                    { row: 'obrien', col: 'mountains', state: 'false' },
                    { row: 'obrien', col: 'city', state: 'false' }
                ],
                explanation: 'Roller coasters = Theme Park.'
            }
        ],
        solution: {
            'lees': ['beach'],
            'martins': ['mountains'],
            'nguyens': ['city'],
            'obrien': ['theme_park']
        },
        hints: [
            'Three families have direct clues',
            'What\'s left for The Lees?'
        ],
        timeLimit: 120
    },
    {
        id: 'dp-011',
        title: 'Birthday Party',
        description: 'Match each child to their birthday month and favorite cake.',
        scenario: 'Four children are celebrating birthdays in different months with different cake preferences.',
        difficulty: 'hard',
        categories: [
            {
                id: 'children',
                name: 'Children',
                entities: [
                    { id: 'luke', name: 'Luke', emoji: '👦', color: '#3B82F6' },
                    { id: 'maya', name: 'Maya', emoji: '👧', color: '#EC4899' },
                    { id: 'noah', name: 'Noah', emoji: '👦', color: '#22C55E' },
                    { id: 'olivia', name: 'Olivia', emoji: '👧', color: '#F59E0B' },
                ]
            },
            {
                id: 'months',
                name: 'Months',
                entities: [
                    { id: 'january', name: 'January', emoji: '❄️', color: '#93C5FD' },
                    { id: 'april', name: 'April', emoji: '🌷', color: '#F472B6' },
                    { id: 'july', name: 'July', emoji: '☀️', color: '#FCD34D' },
                    { id: 'october', name: 'October', emoji: '🎃', color: '#F97316' },
                ]
            },
            {
                id: 'cakes',
                name: 'Cakes',
                entities: [
                    { id: 'chocolate', name: 'Chocolate', emoji: '🍫', color: '#78350F' },
                    { id: 'vanilla', name: 'Vanilla', emoji: '🍦', color: '#FEF3C7' },
                    { id: 'carrot', name: 'Carrot', emoji: '🥕', color: '#FB923C' },
                    { id: 'redvelvet', name: 'Red Velvet', emoji: '❤️', color: '#DC2626' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Luke\'s birthday is in a summer month.',
                type: 'direct',
                affectedCells: [
                    { row: 'luke', col: 'july', state: 'true' },
                    { row: 'luke', col: 'january', state: 'false' },
                    { row: 'luke', col: 'april', state: 'false' },
                    { row: 'luke', col: 'october', state: 'false' }
                ],
                explanation: 'July is the only summer month listed.'
            },
            {
                id: 'c2',
                text: 'Maya loves chocolate but her birthday is not in winter.',
                type: 'direct',
                affectedCells: [
                    { row: 'maya', col: 'chocolate', state: 'true' },
                    { row: 'maya', col: 'january', state: 'false' },
                    { row: 'maya', col: 'vanilla', state: 'false' },
                    { row: 'maya', col: 'carrot', state: 'false' },
                    { row: 'maya', col: 'redvelvet', state: 'false' }
                ],
                explanation: 'Maya has chocolate cake, not in January.'
            },
            {
                id: 'c3',
                text: 'Noah celebrates near Halloween with his favorite orange-colored cake.',
                type: 'direct',
                affectedCells: [
                    { row: 'noah', col: 'october', state: 'true' },
                    { row: 'noah', col: 'carrot', state: 'true' },
                    { row: 'noah', col: 'january', state: 'false' },
                    { row: 'noah', col: 'april', state: 'false' },
                    { row: 'noah', col: 'july', state: 'false' },
                    { row: 'noah', col: 'chocolate', state: 'false' },
                    { row: 'noah', col: 'vanilla', state: 'false' },
                    { row: 'noah', col: 'redvelvet', state: 'false' }
                ],
                explanation: 'Halloween is October, carrot cake is orange.'
            },
            {
                id: 'c4',
                text: 'Olivia doesn\'t like vanilla.',
                type: 'negative',
                affectedCells: [{ row: 'olivia', col: 'vanilla', state: 'false' }],
                explanation: 'Olivia won\'t have vanilla.'
            },
            {
                id: 'c5',
                text: 'The child with the January birthday loves red velvet.',
                type: 'conditional',
                explanation: 'January birthday = Red Velvet cake.'
            }
        ],
        solution: {
            'luke': ['july', 'vanilla'],
            'maya': ['april', 'chocolate'],
            'noah': ['october', 'carrot'],
            'olivia': ['january', 'redvelvet']
        },
        hints: [
            'Noah is definitely October with carrot cake',
            'Maya has chocolate, not in winter',
            'Who has January? They get red velvet'
        ],
        timeLimit: 240
    },
    {
        id: 'dp-012',
        title: 'The Orchestra',
        description: 'Match each musician to their instrument and seat position.',
        scenario: 'Four musicians in an orchestra play different instruments and sit in different sections.',
        difficulty: 'hard',
        categories: [
            {
                id: 'musicians',
                name: 'Musicians',
                entities: [
                    { id: 'paul', name: 'Paul', emoji: '👨‍🎤', color: '#8B5CF6' },
                    { id: 'quinn', name: 'Quinn', emoji: '👩‍🎤', color: '#EC4899' },
                    { id: 'rosa', name: 'Rosa', emoji: '👩', color: '#F97316' },
                    { id: 'sean', name: 'Sean', emoji: '👨', color: '#22C55E' },
                ]
            },
            {
                id: 'instruments',
                name: 'Instruments',
                entities: [
                    { id: 'violin', name: 'Violin', emoji: '🎻', color: '#92400E' },
                    { id: 'flute', name: 'Flute', emoji: '🎶', color: '#C0C0C0' },
                    { id: 'drums', name: 'Drums', emoji: '🥁', color: '#DC2626' },
                    { id: 'piano', name: 'Piano', emoji: '🎹', color: '#1F2937' },
                ]
            },
            {
                id: 'sections',
                name: 'Sections',
                entities: [
                    { id: 'front', name: 'Front', emoji: '⬆️', color: '#22C55E' },
                    { id: 'middle', name: 'Middle', emoji: '➡️', color: '#EAB308' },
                    { id: 'back', name: 'Back', emoji: '⬇️', color: '#EF4444' },
                    { id: 'side', name: 'Side', emoji: '↔️', color: '#3B82F6' },
                ]
            }
        ],
        clues: [
            {
                id: 'c1',
                text: 'Paul plays a string instrument and sits in front.',
                type: 'direct',
                affectedCells: [
                    { row: 'paul', col: 'violin', state: 'true' },
                    { row: 'paul', col: 'front', state: 'true' },
                    { row: 'paul', col: 'flute', state: 'false' },
                    { row: 'paul', col: 'drums', state: 'false' },
                    { row: 'paul', col: 'piano', state: 'false' },
                    { row: 'paul', col: 'middle', state: 'false' },
                    { row: 'paul', col: 'back', state: 'false' },
                    { row: 'paul', col: 'side', state: 'false' }
                ],
                explanation: 'Violin is the only string instrument, front seat.'
            },
            {
                id: 'c2',
                text: 'Quinn plays a wind instrument.',
                type: 'direct',
                affectedCells: [
                    { row: 'quinn', col: 'flute', state: 'true' },
                    { row: 'quinn', col: 'violin', state: 'false' },
                    { row: 'quinn', col: 'drums', state: 'false' },
                    { row: 'quinn', col: 'piano', state: 'false' }
                ],
                explanation: 'Flute is the wind instrument.'
            },
            {
                id: 'c3',
                text: 'The drummer sits in the back.',
                type: 'conditional',
                explanation: 'Drums = Back section.'
            },
            {
                id: 'c4',
                text: 'Rosa doesn\'t sit in the middle or side.',
                type: 'negative',
                affectedCells: [
                    { row: 'rosa', col: 'middle', state: 'false' },
                    { row: 'rosa', col: 'side', state: 'false' }
                ],
                explanation: 'Rosa is front or back.'
            },
            {
                id: 'c5',
                text: 'Sean plays the piano, which is always placed on the side.',
                type: 'direct',
                affectedCells: [
                    { row: 'sean', col: 'piano', state: 'true' },
                    { row: 'sean', col: 'side', state: 'true' },
                    { row: 'sean', col: 'violin', state: 'false' },
                    { row: 'sean', col: 'flute', state: 'false' },
                    { row: 'sean', col: 'drums', state: 'false' },
                    { row: 'sean', col: 'front', state: 'false' },
                    { row: 'sean', col: 'middle', state: 'false' },
                    { row: 'sean', col: 'back', state: 'false' }
                ],
                explanation: 'Sean plays piano on the side.'
            },
            {
                id: 'c6',
                text: 'Quinn sits in the middle of the orchestra.',
                type: 'direct',
                affectedCells: [
                    { row: 'quinn', col: 'middle', state: 'true' },
                    { row: 'quinn', col: 'front', state: 'false' },
                    { row: 'quinn', col: 'back', state: 'false' },
                    { row: 'quinn', col: 'side', state: 'false' }
                ],
                explanation: 'Quinn is in the middle.'
            }
        ],
        solution: {
            'paul': ['violin', 'front'],
            'quinn': ['flute', 'middle'],
            'rosa': ['drums', 'back'],
            'sean': ['piano', 'side']
        },
        hints: [
            'Paul has violin in front, Sean has piano on side',
            'Quinn has flute in middle',
            'What\'s left for Rosa?'
        ],
        timeLimit: 240
    }
];

// Helper functions
export const getPuzzlesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): DeductionPuzzle[] => {
    return deductionPuzzles.filter(p => p.difficulty === difficulty);
};

export const getRandomDeductionPuzzle = (): DeductionPuzzle => {
    const index = Math.floor(Math.random() * deductionPuzzles.length);
    return deductionPuzzles[index];
};

export const getNextDeductionPuzzle = (currentId: string): DeductionPuzzle | null => {
    const currentIndex = deductionPuzzles.findIndex(p => p.id === currentId);
    if (currentIndex === -1 || currentIndex === deductionPuzzles.length - 1) {
        return null;
    }
    return deductionPuzzles[currentIndex + 1];
};
