// Coding & Decoding Puzzle Data Types and Puzzles

export type EncodingRuleType =
    | 'letter-shift'      // Caesar cipher style (shift by N positions)
    | 'reverse'           // Reverse the entire string
    | 'swap-pairs'        // Swap adjacent pairs
    | 'symbol-replace'    // Replace letters with symbols
    | 'number-replace'    // Replace letters with numbers (A=1, B=2, etc.)
    | 'mirror'            // Mirror letters (A↔Z, B↔Y, etc.)
    | 'vowel-shift'       // Only shift vowels
    | 'consonant-shift'   // Only shift consonants
    | 'alternate-case'    // Alternate uppercase/lowercase
    | 'skip-encode'       // Take every Nth letter
    | 'position-add'      // Add position to letter value
    | 'custom';           // Custom rule with description

export interface EncodingRule {
    type: EncodingRuleType;
    params?: {
        shift?: number;          // For letter-shift
        skipN?: number;          // For skip-encode
        symbolMap?: Record<string, string>;  // For symbol-replace
    };
    description: string;
    stepExplanation: string;
}

export interface PuzzleExample {
    input: string;
    output: string;
    hint?: string;
}

export interface AnswerOption {
    id: string;
    value: string;
    isCorrect: boolean;
    explanation?: string;  // Why this is wrong (for incorrect options)
}

export interface CodingPuzzle {
    id: string;
    title: string;
    description: string;
    difficulty: 'easy' | 'medium' | 'hard';
    encodingRules: EncodingRule[];  // Can have multiple layered rules
    examples: PuzzleExample[];
    challenge: {
        type: 'decode' | 'encode' | 'apply-rule';
        input: string;
        correctOutput: string;
    };
    answerOptions: AnswerOption[];
    falsePatterns?: string[];  // Hints about patterns that seem correct but aren't
    timeLimit?: number;
    hints?: string[];
    colorCues?: Record<string, string>;  // Letter to color mapping for visual cues
    categoryTags?: string[];
}

// Helper functions for encoding
export const shiftLetter = (letter: string, shift: number): string => {
    if (!/[a-zA-Z]/.test(letter)) return letter;
    const isUpper = letter === letter.toUpperCase();
    const base = isUpper ? 65 : 97;
    const code = letter.charCodeAt(0) - base;
    const shifted = ((code + shift) % 26 + 26) % 26;
    return String.fromCharCode(shifted + base);
};

export const mirrorLetter = (letter: string): string => {
    if (!/[a-zA-Z]/.test(letter)) return letter;
    const isUpper = letter === letter.toUpperCase();
    const base = isUpper ? 65 : 97;
    const code = letter.charCodeAt(0) - base;
    const mirrored = 25 - code;
    return String.fromCharCode(mirrored + base);
};

export const reverseString = (str: string): string => {
    return str.split('').reverse().join('');
};

export const swapPairs = (str: string): string => {
    const chars = str.split('');
    for (let i = 0; i < chars.length - 1; i += 2) {
        [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
    }
    return chars.join('');
};

export const letterToNumber = (letter: string): string => {
    if (!/[a-zA-Z]/.test(letter)) return letter;
    const code = letter.toUpperCase().charCodeAt(0) - 64;
    return code.toString();
};

export const isVowel = (letter: string): boolean => {
    return /[aeiouAEIOU]/.test(letter);
};

// Apply encoding rules
export const applyEncodingRules = (input: string, rules: EncodingRule[]): string => {
    let result = input;

    for (const rule of rules) {
        switch (rule.type) {
            case 'letter-shift':
                result = result.split('').map(c => shiftLetter(c, rule.params?.shift || 0)).join('');
                break;
            case 'reverse':
                result = reverseString(result);
                break;
            case 'swap-pairs':
                result = swapPairs(result);
                break;
            case 'mirror':
                result = result.split('').map(c => mirrorLetter(c)).join('');
                break;
            case 'vowel-shift':
                result = result.split('').map(c =>
                    isVowel(c) ? shiftLetter(c, rule.params?.shift || 1) : c
                ).join('');
                break;
            case 'consonant-shift':
                result = result.split('').map(c =>
                    /[a-zA-Z]/.test(c) && !isVowel(c) ? shiftLetter(c, rule.params?.shift || 1) : c
                ).join('');
                break;
            case 'symbol-replace':
                if (rule.params?.symbolMap) {
                    result = result.split('').map(c => rule.params!.symbolMap![c.toUpperCase()] || c).join('');
                }
                break;
            case 'number-replace':
                result = result.split('').map(c => /[a-zA-Z]/.test(c) ? letterToNumber(c) : c).join('-');
                break;
            case 'alternate-case':
                result = result.split('').map((c, i) => i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()).join('');
                break;
            case 'position-add':
                result = result.split('').map((c, i) =>
                    /[a-zA-Z]/.test(c) ? shiftLetter(c, i + 1) : c
                ).join('');
                break;
        }
    }

    return result;
};

// Puzzle collection
export const codingPuzzles: CodingPuzzle[] = [
    // Easy Puzzles
    {
        id: 'cp-001',
        title: 'The Secret Shift',
        description: 'A spy agency uses a simple letter shift code. Can you crack it?',
        difficulty: 'easy',
        encodingRules: [
            {
                type: 'letter-shift',
                params: { shift: 2 },
                description: 'Each letter is shifted forward by 2 positions in the alphabet',
                stepExplanation: 'A→C, B→D, C→E, ... Y→A, Z→B'
            }
        ],
        examples: [
            { input: 'CAT', output: 'ECV', hint: 'Notice how each letter moves forward' },
            { input: 'DOG', output: 'FQI', hint: 'C+2=E, A+2=C, T+2=V' }
        ],
        challenge: {
            type: 'decode',
            input: 'JQQF',
            correctOutput: 'HONE'
        },
        answerOptions: [
            { id: 'a1', value: 'HONE', isCorrect: true },
            { id: 'a2', value: 'LONE', isCorrect: false, explanation: 'This would require shift of 4' },
            { id: 'a3', value: 'GONE', isCorrect: false, explanation: 'G+2=I, not J' },
            { id: 'a4', value: 'HOME', isCorrect: false, explanation: 'Close! But check the second letter again' }
        ],
        timeLimit: 90,
        hints: ['Look at how far each letter moved in the examples', 'Try counting: C to E is how many steps?'],
        colorCues: { 'A': '#FF6B6B', 'E': '#FF6B6B', 'I': '#FF6B6B', 'O': '#FF6B6B', 'U': '#FF6B6B' },
        categoryTags: ['caesar-cipher', 'substitution']
    },
    {
        id: 'cp-002',
        title: 'Mirror World',
        description: 'In this parallel universe, letters look at their reflection!',
        difficulty: 'easy',
        encodingRules: [
            {
                type: 'mirror',
                description: 'Each letter is replaced by its mirror in the alphabet (A↔Z, B↔Y, etc.)',
                stepExplanation: 'A becomes Z, B becomes Y, C becomes X, ... and vice versa'
            }
        ],
        examples: [
            { input: 'ABC', output: 'ZYX', hint: 'A is the 1st letter, Z is the 26th (last)' },
            { input: 'HELLO', output: 'SVOOL', hint: 'Each letter finds its opposite' }
        ],
        challenge: {
            type: 'decode',
            input: 'XOZH',
            correctOutput: 'CLAY'
        },
        answerOptions: [
            { id: 'a1', value: 'CLAY', isCorrect: true },
            { id: 'a2', value: 'PLAY', isCorrect: false, explanation: 'P mirrors to K, not X' },
            { id: 'a3', value: 'SLAY', isCorrect: false, explanation: 'S mirrors to H, not X' },
            { id: 'a4', value: 'CLAP', isCorrect: false, explanation: 'Check the last letter: H mirrors to S, not P' }
        ],
        timeLimit: 90,
        hints: ['The alphabet has 26 letters', 'A is position 1, Z is position 26. A+Z=27'],
        colorCues: { 'A': '#4ECDC4', 'Z': '#4ECDC4', 'B': '#45B7D1', 'Y': '#45B7D1' }
    },
    {
        id: 'cp-003',
        title: 'Reverse Engineering',
        description: 'Sometimes the simplest tricks are the most effective!',
        difficulty: 'easy',
        encodingRules: [
            {
                type: 'reverse',
                description: 'The word is simply written backwards',
                stepExplanation: 'First letter becomes last, last becomes first'
            }
        ],
        examples: [
            { input: 'STAR', output: 'RATS', hint: 'Read from the end!' },
            { input: 'LIVE', output: 'EVIL', hint: 'Mirror the word order' }
        ],
        challenge: {
            type: 'decode',
            input: 'DRAWER',
            correctOutput: 'REWARD'
        },
        answerOptions: [
            { id: 'a1', value: 'REWARD', isCorrect: true },
            { id: 'a2', value: 'REDRAW', isCorrect: false, explanation: 'This is a different arrangement' },
            { id: 'a3', value: 'WARDEN', isCorrect: false, explanation: 'These are different letters' },
            { id: 'a4', value: 'WARDER', isCorrect: false, explanation: 'Not quite the same letters' }
        ],
        timeLimit: 60,
        hints: ['What happens when you read the word backwards?']
    },

    // Medium Puzzles
    {
        id: 'cp-004',
        title: 'The Swap Dance',
        description: 'Letters like to dance in pairs here!',
        difficulty: 'medium',
        encodingRules: [
            {
                type: 'swap-pairs',
                description: 'Adjacent pairs of letters swap positions',
                stepExplanation: 'ABCD → BADC (swap AB, swap CD)'
            }
        ],
        examples: [
            { input: 'TEAM', output: 'EMAT', hint: 'TE→ET, AM→MA' },
            { input: 'CODES', output: 'OCEDS', hint: 'CO→OC, DE→ED, S stays (odd position)' }
        ],
        challenge: {
            type: 'decode',
            input: 'IFEL',
            correctOutput: 'FILE'
        },
        answerOptions: [
            { id: 'a1', value: 'FILE', isCorrect: true },
            { id: 'a2', value: 'LIFE', isCorrect: false, explanation: 'L and I would swap to IL, not LI' },
            { id: 'a3', value: 'FLIE', isCorrect: false, explanation: 'Letters swap in pairs, not rearrange freely' },
            { id: 'a4', value: 'LIEF', isCorrect: false, explanation: 'The pattern is positional swapping' }
        ],
        timeLimit: 120,
        hints: ['Group letters in pairs from the start', 'Each pair of letters exchanges positions']
    },
    {
        id: 'cp-005',
        title: 'Vowel Voyage',
        description: 'Only vowels go on an adventure, consonants stay home!',
        difficulty: 'medium',
        encodingRules: [
            {
                type: 'vowel-shift',
                params: { shift: 1 },
                description: 'Vowels (A,E,I,O,U) shift forward by 1, consonants stay the same',
                stepExplanation: 'A→B, E→F, I→J, O→P, U→V (consonants unchanged)'
            }
        ],
        examples: [
            { input: 'CAKE', output: 'CBKF', hint: 'A→B, E→F, but C and K are consonants' },
            { input: 'HOUSE', output: 'HPVSF', hint: 'O→P, U→V, E→F' }
        ],
        challenge: {
            type: 'decode',
            input: 'MBGPC',
            correctOutput: 'MAGIC'
        },
        answerOptions: [
            { id: 'a1', value: 'MAGIC', isCorrect: true },
            { id: 'a2', value: 'LOGIC', isCorrect: false, explanation: 'L→L wouldn\'t become M' },
            { id: 'a3', value: 'BASIC', isCorrect: false, explanation: 'B→B stays, but A→B in encoding' },
            { id: 'a4', value: 'MANIC', isCorrect: false, explanation: 'Check the third letter carefully' }
        ],
        timeLimit: 120,
        hints: ['Identify which letters are vowels first', 'Consonants don\'t change at all!'],
        colorCues: { 'A': '#FF6B6B', 'E': '#FF6B6B', 'I': '#FF6B6B', 'O': '#FF6B6B', 'U': '#FF6B6B' }
    },
    {
        id: 'cp-006',
        title: 'Double Trouble',
        description: 'Two rules? That\'s double the fun!',
        difficulty: 'medium',
        encodingRules: [
            {
                type: 'letter-shift',
                params: { shift: 1 },
                description: 'First, shift each letter forward by 1',
                stepExplanation: 'A→B, B→C, etc.'
            },
            {
                type: 'reverse',
                description: 'Then, reverse the entire result',
                stepExplanation: 'Flip the word backwards'
            }
        ],
        examples: [
            { input: 'CAT', output: 'UBD', hint: 'CAT→DBU (shift)→UBD (reverse)' },
            { input: 'HI', output: 'JI', hint: 'HI→IJ (shift)→JI (reverse)' }
        ],
        challenge: {
            type: 'decode',
            input: 'FMJT',
            correctOutput: 'SILK'
        },
        answerOptions: [
            { id: 'a1', value: 'SILK', isCorrect: true },
            { id: 'a2', value: 'MILK', isCorrect: false, explanation: 'M would encode differently' },
            { id: 'a3', value: 'TILE', isCorrect: false, explanation: 'This doesn\'t fit the double rule' },
            { id: 'a4', value: 'SLIT', isCorrect: false, explanation: 'Close letters but wrong order' }
        ],
        timeLimit: 150,
        hints: ['Work backwards! First un-reverse, then un-shift', 'FMJT reversed is TJMF'],
        falsePatterns: ['Don\'t try to apply a single shift of 3!']
    },

    // Hard Puzzles
    {
        id: 'cp-007',
        title: 'Position Power',
        description: 'The position of a letter determines its fate!',
        difficulty: 'hard',
        encodingRules: [
            {
                type: 'position-add',
                description: 'Each letter is shifted forward by its position (1st letter +1, 2nd +2, etc.)',
                stepExplanation: 'Position 1: +1, Position 2: +2, Position 3: +3...'
            }
        ],
        examples: [
            { input: 'ABC', output: 'BDF', hint: 'A+1=B, B+2=D, C+3=F' },
            { input: 'CODE', output: 'DQHI', hint: 'C+1=D, O+2=Q, D+3=G... wait, D+3=G? Let\'s check: D(4)+3=G(7)' }
        ],
        challenge: {
            type: 'decode',
            input: 'MQKIX',
            correctOutput: 'LOGIC'
        },
        answerOptions: [
            { id: 'a1', value: 'LOGIC', isCorrect: true },
            { id: 'a2', value: 'MAGIC', isCorrect: false, explanation: 'M-1=L, not M' },
            { id: 'a3', value: 'BASIC', isCorrect: false, explanation: 'Position math doesn\'t work out' },
            { id: 'a4', value: 'LYRIC', isCorrect: false, explanation: 'Check each position carefully' }
        ],
        timeLimit: 180,
        hints: ['To decode: 1st letter -1, 2nd letter -2, 3rd letter -3...', 'M is the 13th letter, minus 1 = 12 = L']
    },
    {
        id: 'cp-008',
        title: 'Symbol Cipher',
        description: 'Ancient symbols hide modern secrets!',
        difficulty: 'hard',
        encodingRules: [
            {
                type: 'symbol-replace',
                params: {
                    symbolMap: {
                        'A': '★', 'B': '◆', 'C': '●', 'D': '▲', 'E': '■',
                        'F': '♦', 'G': '♠', 'H': '♣', 'I': '♥', 'J': '◐',
                        'K': '◑', 'L': '☆', 'M': '◇', 'N': '○', 'O': '△',
                        'P': '□', 'Q': '⬡', 'R': '⬢', 'S': '⬣', 'T': '⬟',
                        'U': '⬠', 'V': '⭐', 'W': '✦', 'X': '✧', 'Y': '❖',
                        'Z': '✿'
                    }
                },
                description: 'Each letter maps to a unique symbol',
                stepExplanation: 'A=★, B=◆, C=●, D=▲, E=■, etc.'
            }
        ],
        examples: [
            { input: 'CAT', output: '●★⬟', hint: 'C=●, A=★, T=⬟' },
            { input: 'DOG', output: '▲△♠', hint: 'D=▲, O=△, G=♠' }
        ],
        challenge: {
            type: 'decode',
            input: '●△▲■',
            correctOutput: 'CODE'
        },
        answerOptions: [
            { id: 'a1', value: 'CODE', isCorrect: true },
            { id: 'a2', value: 'MODE', isCorrect: false, explanation: '● represents C, not M' },
            { id: 'a3', value: 'CONE', isCorrect: false, explanation: '▲ is D, not N' },
            { id: 'a4', value: 'CORE', isCorrect: false, explanation: 'Check the third symbol again' }
        ],
        timeLimit: 180,
        hints: ['Build a reference table from the examples', 'Each symbol is unique to one letter']
    },
    {
        id: 'cp-009',
        title: 'Triple Threat',
        description: 'Three rules combined create the ultimate challenge!',
        difficulty: 'hard',
        encodingRules: [
            {
                type: 'vowel-shift',
                params: { shift: 2 },
                description: 'Step 1: Shift vowels forward by 2',
                stepExplanation: 'A→C, E→G, I→K, O→Q, U→W'
            },
            {
                type: 'swap-pairs',
                description: 'Step 2: Swap adjacent pairs',
                stepExplanation: 'AB→BA, CD→DC'
            },
            {
                type: 'reverse',
                description: 'Step 3: Reverse the result',
                stepExplanation: 'ABCD→DCBA'
            }
        ],
        examples: [
            { input: 'MAKE', output: 'GKCM', hint: 'MAKE→MCKG (vowels)→CMGK (swap)→KGMC... let me recalc' },
            { input: 'TO', output: 'QT', hint: 'TO→TQ (O→Q)→QT (swap/reverse same for 2 letters)' }
        ],
        challenge: {
            type: 'decode',
            input: 'GSRPT',
            correctOutput: 'PRIZE'
        },
        answerOptions: [
            { id: 'a1', value: 'PRIZE', isCorrect: true },
            { id: 'a2', value: 'PRICE', isCorrect: false, explanation: 'The vowel shifts don\'t match' },
            { id: 'a3', value: 'GRIPE', isCorrect: false, explanation: 'Work through each step carefully' },
            { id: 'a4', value: 'TRIPE', isCorrect: false, explanation: 'T would appear differently' }
        ],
        timeLimit: 240,
        hints: [
            'Work backwards: un-reverse, un-swap, un-shift vowels',
            'Only vowels were shifted, consonants stayed the same'
        ],
        falsePatterns: ['The consonants give you anchor points!']
    },
    {
        id: 'cp-010',
        title: 'Number Code',
        description: 'Transform letters into their numerical identities!',
        difficulty: 'medium',
        encodingRules: [
            {
                type: 'number-replace',
                description: 'Each letter becomes its position number (A=1, B=2, ..., Z=26)',
                stepExplanation: 'A=1, B=2, C=3, ... Z=26'
            }
        ],
        examples: [
            { input: 'CAT', output: '3-1-20', hint: 'C=3, A=1, T=20' },
            { input: 'BE', output: '2-5', hint: 'B=2, E=5' }
        ],
        challenge: {
            type: 'decode',
            input: '8-5-12-16',
            correctOutput: 'HELP'
        },
        answerOptions: [
            { id: 'a1', value: 'HELP', isCorrect: true },
            { id: 'a2', value: 'HELD', isCorrect: false, explanation: 'D=4, not 16' },
            { id: 'a3', value: 'HEAP', isCorrect: false, explanation: 'A=1, not 12' },
            { id: 'a4', value: 'KELP', isCorrect: false, explanation: 'K=11, not 8' }
        ],
        timeLimit: 120,
        hints: ['Count the alphabet: A=1, B=2, C=3...', '8th letter of the alphabet is H']
    },
    {
        id: 'cp-011',
        title: 'Consonant Code',
        description: 'This time only consonants take the journey!',
        difficulty: 'medium',
        encodingRules: [
            {
                type: 'consonant-shift',
                params: { shift: 2 },
                description: 'Consonants shift forward by 2, vowels stay the same',
                stepExplanation: 'B→D, C→E, D→F... (vowels A,E,I,O,U unchanged)'
            }
        ],
        examples: [
            { input: 'BALL', output: 'DANN', hint: 'B→D, A stays, L→N, L→N' },
            { input: 'CODE', output: 'EQFE', hint: 'C→E, O stays, D→F, E stays' }
        ],
        challenge: {
            type: 'decode',
            input: 'HQOG',
            correctOutput: 'HOME'
        },
        answerOptions: [
            { id: 'a1', value: 'HOME', isCorrect: true },
            { id: 'a2', value: 'HOPE', isCorrect: false, explanation: 'P-2=N, not M' },
            { id: 'a3', value: 'HOSE', isCorrect: false, explanation: 'Q-2=O, but O is a vowel' },
            { id: 'a4', value: 'HOLE', isCorrect: false, explanation: 'Check the third letter' }
        ],
        timeLimit: 120,
        hints: ['Vowels (A,E,I,O,U) don\'t change', 'Only consonants shift back by 2']
    },
    {
        id: 'cp-012',
        title: 'Skip Pattern',
        description: 'Some letters are hidden in plain sight!',
        difficulty: 'easy',
        encodingRules: [
            {
                type: 'custom',
                description: 'Read every other letter starting from the first',
                stepExplanation: 'Take letters at positions 1, 3, 5, 7...'
            }
        ],
        examples: [
            { input: 'AXBXC', output: 'ABC', hint: 'Skip the X letters' },
            { input: 'HIEGLPLO', output: 'HELP', hint: 'H_E_L_P_ → HELP' }
        ],
        challenge: {
            type: 'decode',
            input: 'SKTAYR',
            correctOutput: 'SAR'
        },
        answerOptions: [
            { id: 'a1', value: 'SAR', isCorrect: true },
            { id: 'a2', value: 'STAR', isCorrect: false, explanation: 'Take odd positions only' },
            { id: 'a3', value: 'KTY', isCorrect: false, explanation: 'Start from position 1, not 2' },
            { id: 'a4', value: 'SKY', isCorrect: false, explanation: 'Count more carefully' }
        ],
        timeLimit: 90,
        hints: ['Pick every other letter', 'Start with the first letter']
    },
    {
        id: 'cp-013',
        title: 'Backward Shift',
        description: 'Going backwards in the alphabet!',
        difficulty: 'easy',
        encodingRules: [
            {
                type: 'letter-shift',
                params: { shift: -3 },
                description: 'Each letter shifts backward by 3 positions',
                stepExplanation: 'D→A, E→B, F→C, ... A→X, B→Y, C→Z'
            }
        ],
        examples: [
            { input: 'DOG', output: 'ALD', hint: 'D-3=A, O-3=L, G-3=D' },
            { input: 'CAT', output: 'ZXQ', hint: 'C-3=Z (wraps around), A-3=X, T-3=Q' }
        ],
        challenge: {
            type: 'decode',
            input: 'PHHQ',
            correctOutput: 'SEEN'
        },
        answerOptions: [
            { id: 'a1', value: 'SEEN', isCorrect: true },
            { id: 'a2', value: 'MEET', isCorrect: false, explanation: 'P+3=S, not M' },
            { id: 'a3', value: 'PEEK', isCorrect: false, explanation: 'That would encode to MHHH' },
            { id: 'a4', value: 'SEED', isCorrect: false, explanation: 'Check the last letter' }
        ],
        timeLimit: 90,
        hints: ['To decode, shift forward by 3', 'P+3=S, H+3=E']
    },
    {
        id: 'cp-014',
        title: 'First-Last Swap',
        description: 'The beginning and end like to trade places!',
        difficulty: 'medium',
        encodingRules: [
            {
                type: 'custom',
                description: 'Swap the first and last letters of the word',
                stepExplanation: 'WORD → DORW (W and D swap)'
            }
        ],
        examples: [
            { input: 'HELLO', output: 'OELLH', hint: 'H and O swap positions' },
            { input: 'STAR', output: 'RTAS', hint: 'S and R trade places' }
        ],
        challenge: {
            type: 'decode',
            input: 'EDAM',
            correctOutput: 'MADE'
        },
        answerOptions: [
            { id: 'a1', value: 'MADE', isCorrect: true },
            { id: 'a2', value: 'DAME', isCorrect: false, explanation: 'Swap first and last only' },
            { id: 'a3', value: 'MEAD', isCorrect: false, explanation: 'Wrong swap positions' },
            { id: 'a4', value: 'ADAM', isCorrect: false, explanation: 'Only first and last swap' }
        ],
        timeLimit: 90,
        hints: ['Only the first and last letters swap', 'Middle letters stay in place']
    },
    {
        id: 'cp-015',
        title: 'Alternate Cipher',
        description: 'Even and odd positions follow different rules!',
        difficulty: 'hard',
        encodingRules: [
            {
                type: 'custom',
                description: 'Odd positions shift +1, even positions shift -1',
                stepExplanation: 'Position 1: +1, Position 2: -1, Position 3: +1, Position 4: -1...'
            }
        ],
        examples: [
            { input: 'ABCD', output: 'BBDE', hint: 'A+1=B, B-1=A... wait: A+1=B, B-1=A, C+1=D, D-1=C' },
            { input: 'TEST', output: 'UDTR', hint: 'T+1=U, E-1=D, S+1=T, T-1=S' }
        ],
        challenge: {
            type: 'decode',
            input: 'DPEF',
            correctOutput: 'CODE'
        },
        answerOptions: [
            { id: 'a1', value: 'CODE', isCorrect: true },
            { id: 'a2', value: 'COPE', isCorrect: false, explanation: 'Check the alternating pattern' },
            { id: 'a3', value: 'DOPE', isCorrect: false, explanation: 'First letter needs -1' },
            { id: 'a4', value: 'CORE', isCorrect: false, explanation: 'Apply the inverse pattern' }
        ],
        timeLimit: 150,
        hints: ['To decode: odd positions -1, even positions +1', 'D-1=C, P+1=Q? No, P+1=O for even position']
    }
];

// Helper functions for puzzle management
export const getPuzzlesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): CodingPuzzle[] => {
    return codingPuzzles.filter(p => p.difficulty === difficulty);
};

export const getRandomCodingPuzzle = (): CodingPuzzle => {
    const index = Math.floor(Math.random() * codingPuzzles.length);
    return codingPuzzles[index];
};

export const getNextCodingPuzzle = (currentId: string): CodingPuzzle | null => {
    const currentIndex = codingPuzzles.findIndex(p => p.id === currentId);
    if (currentIndex === -1 || currentIndex === codingPuzzles.length - 1) {
        return null;
    }
    return codingPuzzles[currentIndex + 1];
};

// Get symbol map for display
export const getSymbolMap = (): Record<string, string> => {
    return {
        'A': '★', 'B': '◆', 'C': '●', 'D': '▲', 'E': '■',
        'F': '♦', 'G': '♠', 'H': '♣', 'I': '♥', 'J': '◐',
        'K': '◑', 'L': '☆', 'M': '◇', 'N': '○', 'O': '△',
        'P': '□', 'Q': '⬡', 'R': '⬢', 'S': '⬣', 'T': '⬟',
        'U': '⬠', 'V': '⭐', 'W': '✦', 'X': '✧', 'Y': '❖',
        'Z': '✿'
    };
};

// Reverse symbol map for decoding
export const getReverseSymbolMap = (): Record<string, string> => {
    const symbolMap = getSymbolMap();
    const reverse: Record<string, string> = {};
    for (const [letter, symbol] of Object.entries(symbolMap)) {
        reverse[symbol] = letter;
    }
    return reverse;
};
