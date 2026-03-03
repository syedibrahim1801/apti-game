// Logic Flow Puzzle Data Types and Puzzles

export type NodeType =
    | 'start'           // Starting input node
    | 'end'             // Final output node
    | 'condition'       // If/else branching
    | 'transform'       // Math operation or transformation
    | 'compare'         // Comparison operation
    | 'switch'          // Multi-way branching
    | 'loop'            // Repeat operation
    | 'gate'            // AND/OR/NOT logic gates
    | 'store'           // Store value in variable
    | 'merge';          // Merge multiple paths

export type DataType = 'number' | 'string' | 'boolean' | 'object';

export interface FlowNode {
    id: string;
    type: NodeType;
    label: string;
    description?: string;
    position: { x: number; y: number };
    data?: {
        value?: number | string | boolean;
        operation?: string;
        condition?: string;
        variable?: string;
        options?: string[];  // For switch nodes
    };
    isHidden?: boolean;      // Initially hidden
    isLocked?: boolean;      // Cannot be modified
    isSelectable?: boolean;  // Can be selected as answer
    style?: {
        color?: string;
        icon?: string;
    };
}

export interface FlowConnection {
    id: string;
    from: string;          // Source node ID
    to: string;            // Target node ID
    label?: string;        // Edge label (e.g., "true", "false", ">0")
    condition?: string;    // Condition for this path
    isActive?: boolean;    // Whether this path is active
    isHidden?: boolean;    // Initially hidden
}

export interface ExecutionStep {
    nodeId: string;
    value: number | string | boolean;
    description: string;
    success: boolean;
}

export interface LogicFlowPuzzle {
    id: string;
    title: string;
    description: string;
    difficulty: 'easy' | 'medium' | 'hard';
    category: 'arithmetic' | 'conditional' | 'loop' | 'gate' | 'mixed';

    // Input configuration
    input: {
        type: DataType;
        value: number | string | boolean;
        label: string;
    };

    // Flow structure
    nodes: FlowNode[];
    connections: FlowConnection[];

    // Correct answer
    correctOutputNodeId: string;
    expectedValue: number | string | boolean;

    // Game settings
    selectableOutputs: string[];  // IDs of output nodes player can choose from
    hints?: string[];
    timeLimit?: number;

    // Execution trace for animation
    executionPath?: string[];  // Correct path of node IDs
}

// Helper: Evaluate condition
export const evaluateCondition = (value: any, condition: string): boolean => {
    try {
        // Parse conditions like "> 0", "== 5", "% 2 == 0", etc.
        if (condition.includes('% 2 == 0')) return value % 2 === 0;
        if (condition.includes('% 2 != 0') || condition.includes('% 2 == 1')) return value % 2 !== 0;
        if (condition.startsWith('> ')) return value > parseFloat(condition.slice(2));
        if (condition.startsWith('< ')) return value < parseFloat(condition.slice(2));
        if (condition.startsWith('>= ')) return value >= parseFloat(condition.slice(3));
        if (condition.startsWith('<= ')) return value <= parseFloat(condition.slice(3));
        if (condition.startsWith('== ')) return value === parseFloat(condition.slice(3));
        if (condition.startsWith('!= ')) return value !== parseFloat(condition.slice(3));
        if (condition === 'true') return value === true;
        if (condition === 'false') return value === false;
        return false;
    } catch {
        return false;
    }
};

// Helper: Apply transformation
export const applyTransform = (value: any, operation: string): any => {
    try {
        if (operation.startsWith('+ ')) return value + parseFloat(operation.slice(2));
        if (operation.startsWith('- ')) return value - parseFloat(operation.slice(2));
        if (operation.startsWith('* ')) return value * parseFloat(operation.slice(2));
        if (operation.startsWith('/ ')) return value / parseFloat(operation.slice(2));
        if (operation.startsWith('% ')) return value % parseFloat(operation.slice(2));
        if (operation === '++ ') return value + 1;
        if (operation === '-- ') return value - 1;
        if (operation === 'abs') return Math.abs(value);
        if (operation === 'negate') return -value;
        if (operation === 'double') return value * 2;
        if (operation === 'half') return value / 2;
        if (operation === 'square') return value * value;
        if (operation === 'sqrt') return Math.sqrt(value);
        return value;
    } catch {
        return value;
    }
};

// Execute flow and get path
export const executeFlow = (puzzle: LogicFlowPuzzle): ExecutionStep[] => {
    const steps: ExecutionStep[] = [];
    let currentValue = puzzle.input.value;
    let currentNodeId = puzzle.nodes.find(n => n.type === 'start')?.id;
    const visited = new Set<string>();
    let iterations = 0;
    const maxIterations = 50;

    while (currentNodeId && iterations < maxIterations) {
        iterations++;

        if (visited.has(currentNodeId) && iterations > 10) {
            // Prevent infinite loops
            break;
        }
        visited.add(currentNodeId);

        const node = puzzle.nodes.find(n => n.id === currentNodeId);
        if (!node) break;

        let stepDescription = '';
        let success = true;

        switch (node.type) {
            case 'start':
                stepDescription = `Start with value: ${currentValue}`;
                break;

            case 'end':
                stepDescription = `Final output: ${currentValue}`;
                steps.push({ nodeId: currentNodeId, value: currentValue, description: stepDescription, success });
                return steps;

            case 'transform':
                if (node.data?.operation) {
                    const newValue = applyTransform(currentValue, node.data.operation);
                    stepDescription = `Transform: ${currentValue} ${node.data.operation} = ${newValue}`;
                    currentValue = newValue;
                }
                break;

            case 'condition':
                if (node.data?.condition) {
                    const result = evaluateCondition(currentValue, node.data.condition);
                    stepDescription = `Check: ${currentValue} ${node.data.condition} → ${result ? 'TRUE' : 'FALSE'}`;
                }
                break;

            case 'compare':
                if (node.data?.condition) {
                    const result = evaluateCondition(currentValue, node.data.condition);
                    stepDescription = `Compare: ${currentValue} ${node.data.condition} = ${result}`;
                    currentValue = result;
                }
                break;

            case 'gate':
                stepDescription = `Logic gate: ${node.data?.operation || 'AND'}`;
                break;

            case 'merge':
                stepDescription = `Merge paths, value: ${currentValue}`;
                break;

            default:
                stepDescription = node.label;
        }

        steps.push({ nodeId: currentNodeId, value: currentValue, description: stepDescription, success });

        // Find next node
        const outgoingConnections = puzzle.connections.filter(c => c.from === currentNodeId);

        if (outgoingConnections.length === 0) {
            break;
        } else if (outgoingConnections.length === 1) {
            currentNodeId = outgoingConnections[0].to;
        } else {
            // Multiple paths - evaluate conditions
            let nextNode: string | undefined;

            for (const conn of outgoingConnections) {
                if (conn.condition) {
                    if (evaluateCondition(currentValue, conn.condition)) {
                        nextNode = conn.to;
                        break;
                    }
                } else if (conn.label === 'true' && currentValue === true) {
                    nextNode = conn.to;
                    break;
                } else if (conn.label === 'false' && currentValue === false) {
                    nextNode = conn.to;
                    break;
                } else if (conn.label === 'Yes' || conn.label === 'TRUE') {
                    const condNode = puzzle.nodes.find(n => n.id === currentNodeId);
                    if (condNode?.data?.condition && evaluateCondition(currentValue, condNode.data.condition)) {
                        nextNode = conn.to;
                        break;
                    }
                } else if (conn.label === 'No' || conn.label === 'FALSE') {
                    const condNode = puzzle.nodes.find(n => n.id === currentNodeId);
                    if (condNode?.data?.condition && !evaluateCondition(currentValue, condNode.data.condition)) {
                        nextNode = conn.to;
                        break;
                    }
                }
            }

            if (!nextNode) {
                // Default to first connection or one without condition
                nextNode = outgoingConnections.find(c => !c.condition && !c.label)?.to || outgoingConnections[0].to;
            }

            currentNodeId = nextNode;
        }
    }

    return steps;
};

// Puzzle collection
export const logicFlowPuzzles: LogicFlowPuzzle[] = [
    // Easy Puzzles
    {
        id: 'lf-001',
        title: 'Simple Doubler',
        description: 'Trace the flow: what happens when we double a number and add 3?',
        difficulty: 'easy',
        category: 'arithmetic',
        input: { type: 'number', value: 5, label: 'Input: 5' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 50 }, data: { value: 5 } },
            { id: 'double', type: 'transform', label: '× 2', description: 'Multiply by 2', position: { x: 200, y: 150 }, data: { operation: '* 2' } },
            { id: 'add3', type: 'transform', label: '+ 3', description: 'Add 3', position: { x: 200, y: 250 }, data: { operation: '+ 3' } },
            { id: 'out_10', type: 'end', label: '10', position: { x: 100, y: 380 }, data: { value: 10 }, isSelectable: true },
            { id: 'out_13', type: 'end', label: '13', position: { x: 200, y: 380 }, data: { value: 13 }, isSelectable: true },
            { id: 'out_16', type: 'end', label: '16', position: { x: 300, y: 380 }, data: { value: 16 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'double' },
            { id: 'c2', from: 'double', to: 'add3' },
            { id: 'c3', from: 'add3', to: 'out_13', isHidden: true },
        ],
        correctOutputNodeId: 'out_13',
        expectedValue: 13,
        selectableOutputs: ['out_10', 'out_13', 'out_16'],
        hints: ['First multiply, then add', '5 × 2 = 10, then 10 + 3 = ?'],
        timeLimit: 60,
        executionPath: ['start', 'double', 'add3', 'out_13']
    },
    {
        id: 'lf-002',
        title: 'Even or Odd Path',
        description: 'The flow takes different paths based on whether the number is even or odd.',
        difficulty: 'easy',
        category: 'conditional',
        input: { type: 'number', value: 7, label: 'Input: 7' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 50 }, data: { value: 7 } },
            { id: 'check_even', type: 'condition', label: 'Even?', description: 'Is number even?', position: { x: 200, y: 150 }, data: { condition: '% 2 == 0' } },
            { id: 'half', type: 'transform', label: '÷ 2', description: 'Divide by 2', position: { x: 100, y: 250 }, data: { operation: '/ 2' } },
            { id: 'triple', type: 'transform', label: '× 3', description: 'Multiply by 3', position: { x: 300, y: 250 }, data: { operation: '* 3' } },
            { id: 'out_3', type: 'end', label: '3.5', position: { x: 80, y: 380 }, data: { value: 3.5 }, isSelectable: true },
            { id: 'out_21', type: 'end', label: '21', position: { x: 200, y: 380 }, data: { value: 21 }, isSelectable: true },
            { id: 'out_14', type: 'end', label: '14', position: { x: 320, y: 380 }, data: { value: 14 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'check_even' },
            { id: 'c2', from: 'check_even', to: 'half', label: 'Yes', condition: '% 2 == 0' },
            { id: 'c3', from: 'check_even', to: 'triple', label: 'No', condition: '% 2 != 0' },
            { id: 'c4', from: 'half', to: 'out_3' },
            { id: 'c5', from: 'triple', to: 'out_21' },
        ],
        correctOutputNodeId: 'out_21',
        expectedValue: 21,
        selectableOutputs: ['out_3', 'out_21', 'out_14'],
        hints: ['7 is not divisible by 2 (odd)', 'Odd numbers go to the "No" path'],
        timeLimit: 90,
        executionPath: ['start', 'check_even', 'triple', 'out_21']
    },
    {
        id: 'lf-003',
        title: 'Sign Checker',
        description: 'Follow the flow to determine outcome based on sign of number.',
        difficulty: 'easy',
        category: 'conditional',
        input: { type: 'number', value: -4, label: 'Input: -4' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 50 }, data: { value: -4 } },
            { id: 'check_pos', type: 'condition', label: '> 0?', description: 'Is positive?', position: { x: 200, y: 150 }, data: { condition: '> 0' } },
            { id: 'square', type: 'transform', label: 'x²', description: 'Square the number', position: { x: 100, y: 250 }, data: { operation: 'square' } },
            { id: 'negate', type: 'transform', label: '-x', description: 'Negate', position: { x: 300, y: 250 }, data: { operation: 'negate' } },
            { id: 'out_16', type: 'end', label: '16', position: { x: 80, y: 380 }, data: { value: 16 }, isSelectable: true },
            { id: 'out_4', type: 'end', label: '4', position: { x: 200, y: 380 }, data: { value: 4 }, isSelectable: true },
            { id: 'out_neg4', type: 'end', label: '-4', position: { x: 320, y: 380 }, data: { value: -4 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'check_pos' },
            { id: 'c2', from: 'check_pos', to: 'square', label: 'Yes', condition: '> 0' },
            { id: 'c3', from: 'check_pos', to: 'negate', label: 'No', condition: '<= 0' },
            { id: 'c4', from: 'square', to: 'out_16' },
            { id: 'c5', from: 'negate', to: 'out_4' },
        ],
        correctOutputNodeId: 'out_4',
        expectedValue: 4,
        selectableOutputs: ['out_16', 'out_4', 'out_neg4'],
        hints: ['-4 is not positive', 'Negating -4 gives positive 4'],
        timeLimit: 90,
        executionPath: ['start', 'check_pos', 'negate', 'out_4']
    },

    // Medium Puzzles
    {
        id: 'lf-004',
        title: 'Cascading Conditions',
        description: 'Multiple conditions determine the final transformation.',
        difficulty: 'medium',
        category: 'conditional',
        input: { type: 'number', value: 15, label: 'Input: 15' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 250, y: 30 }, data: { value: 15 } },
            { id: 'check_10', type: 'condition', label: '> 10?', position: { x: 250, y: 110 }, data: { condition: '> 10' } },
            { id: 'check_20', type: 'condition', label: '> 20?', position: { x: 150, y: 190 }, data: { condition: '> 20' } },
            { id: 'add5', type: 'transform', label: '+ 5', position: { x: 350, y: 190 }, data: { operation: '+ 5' } },
            { id: 'sub10', type: 'transform', label: '- 10', position: { x: 80, y: 280 }, data: { operation: '- 10' } },
            { id: 'double', type: 'transform', label: '× 2', position: { x: 220, y: 280 }, data: { operation: '* 2' } },
            { id: 'out_5', type: 'end', label: '5', position: { x: 60, y: 380 }, data: { value: 5 }, isSelectable: true },
            { id: 'out_20', type: 'end', label: '20', position: { x: 160, y: 380 }, data: { value: 20 }, isSelectable: true },
            { id: 'out_30', type: 'end', label: '30', position: { x: 260, y: 380 }, data: { value: 30 }, isSelectable: true },
            { id: 'out_25', type: 'end', label: '25', position: { x: 360, y: 380 }, data: { value: 25 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'check_10' },
            { id: 'c2', from: 'check_10', to: 'check_20', label: 'Yes', condition: '> 10' },
            { id: 'c3', from: 'check_10', to: 'add5', label: 'No', condition: '<= 10' },
            { id: 'c4', from: 'check_20', to: 'sub10', label: 'Yes', condition: '> 20' },
            { id: 'c5', from: 'check_20', to: 'double', label: 'No', condition: '<= 20' },
            { id: 'c6', from: 'sub10', to: 'out_5' },
            { id: 'c7', from: 'double', to: 'out_30' },
            { id: 'c8', from: 'add5', to: 'out_20' },
        ],
        correctOutputNodeId: 'out_30',
        expectedValue: 30,
        selectableOutputs: ['out_5', 'out_20', 'out_30', 'out_25'],
        hints: ['15 > 10, so we go Yes first', '15 is NOT > 20, so we double'],
        timeLimit: 120,
        executionPath: ['start', 'check_10', 'check_20', 'double', 'out_30']
    },
    {
        id: 'lf-005',
        title: 'Transform Chain',
        description: 'A sequence of transformations leads to different outputs.',
        difficulty: 'medium',
        category: 'arithmetic',
        input: { type: 'number', value: 8, label: 'Input: 8' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 30 }, data: { value: 8 } },
            { id: 'add2', type: 'transform', label: '+ 2', position: { x: 200, y: 100 }, data: { operation: '+ 2' } },
            { id: 'check', type: 'condition', label: '> 15?', position: { x: 200, y: 180 }, data: { condition: '> 15' } },
            { id: 'half', type: 'transform', label: '÷ 2', position: { x: 100, y: 260 }, data: { operation: '/ 2' } },
            { id: 'times3', type: 'transform', label: '× 3', position: { x: 300, y: 260 }, data: { operation: '* 3' } },
            { id: 'minus5', type: 'transform', label: '- 5', position: { x: 200, y: 340 }, data: { operation: '- 5' } },
            { id: 'out_0', type: 'end', label: '0', position: { x: 80, y: 430 }, data: { value: 0 }, isSelectable: true },
            { id: 'out_25', type: 'end', label: '25', position: { x: 200, y: 430 }, data: { value: 25 }, isSelectable: true },
            { id: 'out_30', type: 'end', label: '30', position: { x: 320, y: 430 }, data: { value: 30 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'add2' },
            { id: 'c2', from: 'add2', to: 'check' },
            { id: 'c3', from: 'check', to: 'half', label: 'Yes', condition: '> 15' },
            { id: 'c4', from: 'check', to: 'times3', label: 'No', condition: '<= 15' },
            { id: 'c5', from: 'half', to: 'out_0' },
            { id: 'c6', from: 'times3', to: 'minus5' },
            { id: 'c7', from: 'minus5', to: 'out_25' },
        ],
        correctOutputNodeId: 'out_25',
        expectedValue: 25,
        selectableOutputs: ['out_0', 'out_25', 'out_30'],
        hints: ['8 + 2 = 10, is 10 > 15?', '10 × 3 = 30, then 30 - 5 = ?'],
        timeLimit: 120,
        executionPath: ['start', 'add2', 'check', 'times3', 'minus5', 'out_25']
    },
    {
        id: 'lf-006',
        title: 'Divisibility Test',
        description: 'Check if the number is divisible by multiple factors.',
        difficulty: 'medium',
        category: 'conditional',
        input: { type: 'number', value: 12, label: 'Input: 12' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 30 }, data: { value: 12 } },
            { id: 'div3', type: 'condition', label: '÷3 = 0?', description: 'Divisible by 3?', position: { x: 200, y: 110 }, data: { condition: '% 3 == 0' } },
            { id: 'div4', type: 'condition', label: '÷4 = 0?', description: 'Divisible by 4?', position: { x: 100, y: 200 }, data: { condition: '% 4 == 0' } },
            { id: 'add10', type: 'transform', label: '+ 10', position: { x: 300, y: 200 }, data: { operation: '+ 10' } },
            { id: 'times5', type: 'transform', label: '× 5', position: { x: 50, y: 300 }, data: { operation: '* 5' } },
            { id: 'plus1', type: 'transform', label: '+ 1', position: { x: 150, y: 300 }, data: { operation: '+ 1' } },
            { id: 'out_60', type: 'end', label: '60', position: { x: 30, y: 400 }, data: { value: 60 }, isSelectable: true },
            { id: 'out_13', type: 'end', label: '13', position: { x: 130, y: 400 }, data: { value: 13 }, isSelectable: true },
            { id: 'out_22', type: 'end', label: '22', position: { x: 230, y: 400 }, data: { value: 22 }, isSelectable: true },
            { id: 'out_12', type: 'end', label: '12', position: { x: 330, y: 400 }, data: { value: 12 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'div3' },
            { id: 'c2', from: 'div3', to: 'div4', label: 'Yes', condition: '% 3 == 0' },
            { id: 'c3', from: 'div3', to: 'add10', label: 'No', condition: '% 3 != 0' },
            { id: 'c4', from: 'div4', to: 'times5', label: 'Yes', condition: '% 4 == 0' },
            { id: 'c5', from: 'div4', to: 'plus1', label: 'No', condition: '% 4 != 0' },
            { id: 'c6', from: 'times5', to: 'out_60' },
            { id: 'c7', from: 'plus1', to: 'out_13' },
            { id: 'c8', from: 'add10', to: 'out_22' },
        ],
        correctOutputNodeId: 'out_60',
        expectedValue: 60,
        selectableOutputs: ['out_60', 'out_13', 'out_22', 'out_12'],
        hints: ['12 ÷ 3 = 4 (no remainder)', '12 ÷ 4 = 3 (no remainder)'],
        timeLimit: 120,
        executionPath: ['start', 'div3', 'div4', 'times5', 'out_60']
    },

    // Hard Puzzles
    {
        id: 'lf-007',
        title: 'Multi-Path Maze',
        description: 'Complex branching with multiple conditions and merges.',
        difficulty: 'hard',
        category: 'mixed',
        input: { type: 'number', value: 25, label: 'Input: 25' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 250, y: 20 }, data: { value: 25 } },
            { id: 'check50', type: 'condition', label: '> 50?', position: { x: 250, y: 90 }, data: { condition: '> 50' } },
            { id: 'check25', type: 'condition', label: '> 25?', position: { x: 150, y: 160 }, data: { condition: '> 25' } },
            { id: 'halve', type: 'transform', label: '÷ 2', position: { x: 350, y: 160 }, data: { operation: '/ 2' } },
            { id: 'double', type: 'transform', label: '× 2', position: { x: 80, y: 240 }, data: { operation: '* 2' } },
            { id: 'sqrt', type: 'transform', label: '√', position: { x: 220, y: 240 }, data: { operation: 'sqrt' } },
            { id: 'add20', type: 'transform', label: '+ 20', position: { x: 350, y: 240 }, data: { operation: '+ 20' } },
            { id: 'check10', type: 'condition', label: '> 10?', position: { x: 150, y: 320 }, data: { condition: '> 10' } },
            { id: 'minus3', type: 'transform', label: '- 3', position: { x: 80, y: 400 }, data: { operation: '- 3' } },
            { id: 'times10', type: 'transform', label: '× 10', position: { x: 220, y: 400 }, data: { operation: '* 10' } },
            { id: 'out_47', type: 'end', label: '47', position: { x: 60, y: 490 }, data: { value: 47 }, isSelectable: true },
            { id: 'out_50', type: 'end', label: '50', position: { x: 160, y: 490 }, data: { value: 50 }, isSelectable: true },
            { id: 'out_45', type: 'end', label: '45', position: { x: 260, y: 490 }, data: { value: 45 }, isSelectable: true },
            { id: 'out_32', type: 'end', label: '32.5', position: { x: 360, y: 490 }, data: { value: 32.5 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'check50' },
            { id: 'c2', from: 'check50', to: 'check25', label: 'No', condition: '<= 50' },
            { id: 'c3', from: 'check50', to: 'halve', label: 'Yes', condition: '> 50' },
            { id: 'c4', from: 'check25', to: 'double', label: 'Yes', condition: '> 25' },
            { id: 'c5', from: 'check25', to: 'sqrt', label: 'No', condition: '<= 25' },
            { id: 'c6', from: 'halve', to: 'add20' },
            { id: 'c7', from: 'double', to: 'check10' },
            { id: 'c8', from: 'sqrt', to: 'check10' },
            { id: 'c9', from: 'add20', to: 'out_32' },
            { id: 'c10', from: 'check10', to: 'minus3', label: 'Yes', condition: '> 10' },
            { id: 'c11', from: 'check10', to: 'times10', label: 'No', condition: '<= 10' },
            { id: 'c12', from: 'minus3', to: 'out_47' },
            { id: 'c13', from: 'times10', to: 'out_50' },
        ],
        correctOutputNodeId: 'out_50',
        expectedValue: 50,
        selectableOutputs: ['out_47', 'out_50', 'out_45', 'out_32'],
        hints: ['25 is NOT > 50, and also NOT > 25 (it\'s equal)', 'sqrt(25) = 5, is 5 > 10?'],
        timeLimit: 180,
        executionPath: ['start', 'check50', 'check25', 'sqrt', 'check10', 'times10', 'out_50']
    },
    {
        id: 'lf-008',
        title: 'Compound Logic',
        description: 'Chain of arithmetic and multiple conditional checks.',
        difficulty: 'hard',
        category: 'mixed',
        input: { type: 'number', value: 18, label: 'Input: 18' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 20 }, data: { value: 18 } },
            { id: 'minus8', type: 'transform', label: '- 8', position: { x: 200, y: 90 }, data: { operation: '- 8' } },
            { id: 'check_even', type: 'condition', label: 'Even?', position: { x: 200, y: 160 }, data: { condition: '% 2 == 0' } },
            { id: 'triple', type: 'transform', label: '× 3', position: { x: 100, y: 240 }, data: { operation: '* 3' } },
            { id: 'add7', type: 'transform', label: '+ 7', position: { x: 300, y: 240 }, data: { operation: '+ 7' } },
            { id: 'check15', type: 'condition', label: '> 15?', position: { x: 100, y: 320 }, data: { condition: '> 15' } },
            { id: 'mod5', type: 'transform', label: '% 5', position: { x: 50, y: 400 }, data: { operation: '% 5' } },
            { id: 'div2', type: 'transform', label: '÷ 2', position: { x: 150, y: 400 }, data: { operation: '/ 2' } },
            { id: 'out_0', type: 'end', label: '0', position: { x: 30, y: 490 }, data: { value: 0 }, isSelectable: true },
            { id: 'out_15', type: 'end', label: '15', position: { x: 130, y: 490 }, data: { value: 15 }, isSelectable: true },
            { id: 'out_17', type: 'end', label: '17', position: { x: 230, y: 490 }, data: { value: 17 }, isSelectable: true },
            { id: 'out_30', type: 'end', label: '30', position: { x: 330, y: 490 }, data: { value: 30 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'minus8' },
            { id: 'c2', from: 'minus8', to: 'check_even' },
            { id: 'c3', from: 'check_even', to: 'triple', label: 'Yes', condition: '% 2 == 0' },
            { id: 'c4', from: 'check_even', to: 'add7', label: 'No', condition: '% 2 != 0' },
            { id: 'c5', from: 'triple', to: 'check15' },
            { id: 'c6', from: 'add7', to: 'out_17' },
            { id: 'c7', from: 'check15', to: 'mod5', label: 'Yes', condition: '> 15' },
            { id: 'c8', from: 'check15', to: 'div2', label: 'No', condition: '<= 15' },
            { id: 'c9', from: 'mod5', to: 'out_0' },
            { id: 'c10', from: 'div2', to: 'out_15' },
        ],
        correctOutputNodeId: 'out_0',
        expectedValue: 0,
        selectableOutputs: ['out_0', 'out_15', 'out_17', 'out_30'],
        hints: ['18 - 8 = 10, is 10 even?', '10 × 3 = 30, is 30 > 15?', '30 % 5 = ?'],
        timeLimit: 180,
        executionPath: ['start', 'minus8', 'check_even', 'triple', 'check15', 'mod5', 'out_0']
    },
    {
        id: 'lf-009',
        title: 'Nested Decisions',
        description: 'Navigate through multiple levels of conditional logic.',
        difficulty: 'hard',
        category: 'conditional',
        input: { type: 'number', value: 42, label: 'Input: 42' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 220, y: 20 }, data: { value: 42 } },
            { id: 'check100', type: 'condition', label: '≥ 100?', position: { x: 220, y: 90 }, data: { condition: '>= 100' } },
            { id: 'check50', type: 'condition', label: '≥ 50?', position: { x: 120, y: 160 }, data: { condition: '>= 50' } },
            { id: 'div10', type: 'transform', label: '÷ 10', position: { x: 320, y: 160 }, data: { operation: '/ 10' } },
            { id: 'check30', type: 'condition', label: '≥ 30?', position: { x: 60, y: 240 }, data: { condition: '>= 30' } },
            { id: 'sub25', type: 'transform', label: '- 25', position: { x: 180, y: 240 }, data: { operation: '- 25' } },
            { id: 'add8', type: 'transform', label: '+ 8', position: { x: 0, y: 320 }, data: { operation: '+ 8' } },
            { id: 'times2', type: 'transform', label: '× 2', position: { x: 120, y: 320 }, data: { operation: '* 2' } },
            { id: 'out_50', type: 'end', label: '50', position: { x: 0, y: 420 }, data: { value: 50 }, isSelectable: true },
            { id: 'out_84', type: 'end', label: '84', position: { x: 100, y: 420 }, data: { value: 84 }, isSelectable: true },
            { id: 'out_25', type: 'end', label: '25', position: { x: 200, y: 420 }, data: { value: 25 }, isSelectable: true },
            { id: 'out_4', type: 'end', label: '4.2', position: { x: 300, y: 420 }, data: { value: 4.2 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'check100' },
            { id: 'c2', from: 'check100', to: 'check50', label: 'No', condition: '< 100' },
            { id: 'c3', from: 'check100', to: 'div10', label: 'Yes', condition: '>= 100' },
            { id: 'c4', from: 'check50', to: 'sub25', label: 'Yes', condition: '>= 50' },
            { id: 'c5', from: 'check50', to: 'check30', label: 'No', condition: '< 50' },
            { id: 'c6', from: 'check30', to: 'add8', label: 'Yes', condition: '>= 30' },
            { id: 'c7', from: 'check30', to: 'times2', label: 'No', condition: '< 30' },
            { id: 'c8', from: 'add8', to: 'out_50' },
            { id: 'c9', from: 'times2', to: 'out_84' },
            { id: 'c10', from: 'sub25', to: 'out_25' },
            { id: 'c11', from: 'div10', to: 'out_4' },
        ],
        correctOutputNodeId: 'out_50',
        expectedValue: 50,
        selectableOutputs: ['out_50', 'out_84', 'out_25', 'out_4'],
        hints: ['42 is less than 100', '42 is also less than 50', '42 >= 30, so add 8'],
        timeLimit: 180,
        executionPath: ['start', 'check100', 'check50', 'check30', 'add8', 'out_50']
    },
    {
        id: 'lf-010',
        title: 'Calculator Flow',
        description: 'Follow the calculator\'s logic through various operations.',
        difficulty: 'medium',
        category: 'arithmetic',
        input: { type: 'number', value: 6, label: 'Input: 6' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 30 }, data: { value: 6 } },
            { id: 'square', type: 'transform', label: 'x²', position: { x: 200, y: 100 }, data: { operation: 'square' } },
            { id: 'add19', type: 'transform', label: '+ 19', position: { x: 200, y: 180 }, data: { operation: '+ 19' } },
            { id: 'check55', type: 'condition', label: '> 55?', position: { x: 200, y: 260 }, data: { condition: '> 55' } },
            { id: 'sub5', type: 'transform', label: '- 5', position: { x: 100, y: 340 }, data: { operation: '- 5' } },
            { id: 'div11', type: 'transform', label: '÷ 11', position: { x: 300, y: 340 }, data: { operation: '/ 11' } },
            { id: 'out_50', type: 'end', label: '50', position: { x: 80, y: 430 }, data: { value: 50 }, isSelectable: true },
            { id: 'out_5', type: 'end', label: '5', position: { x: 200, y: 430 }, data: { value: 5 }, isSelectable: true },
            { id: 'out_55', type: 'end', label: '55', position: { x: 320, y: 430 }, data: { value: 55 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'square' },
            { id: 'c2', from: 'square', to: 'add19' },
            { id: 'c3', from: 'add19', to: 'check55' },
            { id: 'c4', from: 'check55', to: 'sub5', label: 'Yes', condition: '> 55' },
            { id: 'c5', from: 'check55', to: 'div11', label: 'No', condition: '<= 55' },
            { id: 'c6', from: 'sub5', to: 'out_50' },
            { id: 'c7', from: 'div11', to: 'out_5' },
        ],
        correctOutputNodeId: 'out_5',
        expectedValue: 5,
        selectableOutputs: ['out_50', 'out_5', 'out_55'],
        hints: ['6² = 36', '36 + 19 = 55, is 55 > 55?', '55 ÷ 11 = ?'],
        timeLimit: 120,
        executionPath: ['start', 'square', 'add19', 'check55', 'div11', 'out_5']
    },
    {
        id: 'lf-011',
        title: 'Absolute Value',
        description: 'Learn how absolute value transforms numbers!',
        difficulty: 'easy',
        category: 'arithmetic',
        input: { type: 'number', value: -8, label: 'Input: -8' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 50 }, data: { value: -8 } },
            { id: 'abs', type: 'transform', label: '|x|', description: 'Absolute value', position: { x: 200, y: 150 }, data: { operation: 'abs' } },
            { id: 'add4', type: 'transform', label: '+ 4', description: 'Add 4', position: { x: 200, y: 250 }, data: { operation: '+ 4' } },
            { id: 'out_4', type: 'end', label: '4', position: { x: 80, y: 380 }, data: { value: 4 }, isSelectable: true },
            { id: 'out_12', type: 'end', label: '12', position: { x: 200, y: 380 }, data: { value: 12 }, isSelectable: true },
            { id: 'out_neg4', type: 'end', label: '-4', position: { x: 320, y: 380 }, data: { value: -4 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'abs' },
            { id: 'c2', from: 'abs', to: 'add4' },
            { id: 'c3', from: 'add4', to: 'out_12', isHidden: true },
        ],
        correctOutputNodeId: 'out_12',
        expectedValue: 12,
        selectableOutputs: ['out_4', 'out_12', 'out_neg4'],
        hints: ['Absolute value makes negative numbers positive', '|-8| = 8, then 8 + 4 = ?'],
        timeLimit: 60,
        executionPath: ['start', 'abs', 'add4', 'out_12']
    },
    {
        id: 'lf-012',
        title: 'Triple Branch',
        description: 'Three possible paths based on value ranges.',
        difficulty: 'medium',
        category: 'conditional',
        input: { type: 'number', value: 35, label: 'Input: 35' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 30 }, data: { value: 35 } },
            { id: 'check50', type: 'condition', label: '≥ 50?', position: { x: 200, y: 100 }, data: { condition: '>= 50' } },
            { id: 'check25', type: 'condition', label: '≥ 25?', position: { x: 100, y: 180 }, data: { condition: '>= 25' } },
            { id: 'div5', type: 'transform', label: '÷ 5', position: { x: 300, y: 180 }, data: { operation: '/ 5' } },
            { id: 'minus20', type: 'transform', label: '- 20', position: { x: 50, y: 270 }, data: { operation: '- 20' } },
            { id: 'times2', type: 'transform', label: '× 2', position: { x: 150, y: 270 }, data: { operation: '* 2' } },
            { id: 'out_15', type: 'end', label: '15', position: { x: 30, y: 370 }, data: { value: 15 }, isSelectable: true },
            { id: 'out_70', type: 'end', label: '70', position: { x: 130, y: 370 }, data: { value: 70 }, isSelectable: true },
            { id: 'out_10', type: 'end', label: '10', position: { x: 230, y: 370 }, data: { value: 10 }, isSelectable: true },
            { id: 'out_7', type: 'end', label: '7', position: { x: 330, y: 370 }, data: { value: 7 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'check50' },
            { id: 'c2', from: 'check50', to: 'div5', label: 'Yes', condition: '>= 50' },
            { id: 'c3', from: 'check50', to: 'check25', label: 'No', condition: '< 50' },
            { id: 'c4', from: 'check25', to: 'minus20', label: 'Yes', condition: '>= 25' },
            { id: 'c5', from: 'check25', to: 'times2', label: 'No', condition: '< 25' },
            { id: 'c6', from: 'div5', to: 'out_10' },
            { id: 'c7', from: 'minus20', to: 'out_15' },
            { id: 'c8', from: 'times2', to: 'out_70' },
        ],
        correctOutputNodeId: 'out_15',
        expectedValue: 15,
        selectableOutputs: ['out_15', 'out_70', 'out_10', 'out_7'],
        hints: ['35 is less than 50', '35 is greater than or equal to 25', '35 - 20 = ?'],
        timeLimit: 120,
        executionPath: ['start', 'check50', 'check25', 'minus20', 'out_15']
    },
    {
        id: 'lf-013',
        title: 'Prime Check',
        description: 'Check divisibility to determine the path.',
        difficulty: 'medium',
        category: 'conditional',
        input: { type: 'number', value: 21, label: 'Input: 21' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 30 }, data: { value: 21 } },
            { id: 'check2', type: 'condition', label: '÷2=0?', position: { x: 200, y: 100 }, data: { condition: '% 2 == 0' } },
            { id: 'check3', type: 'condition', label: '÷3=0?', position: { x: 100, y: 180 }, data: { condition: '% 3 == 0' } },
            { id: 'half', type: 'transform', label: '÷ 2', position: { x: 300, y: 180 }, data: { operation: '/ 2' } },
            { id: 'third', type: 'transform', label: '÷ 3', position: { x: 50, y: 270 }, data: { operation: '/ 3' } },
            { id: 'add10', type: 'transform', label: '+ 10', position: { x: 150, y: 270 }, data: { operation: '+ 10' } },
            { id: 'out_7', type: 'end', label: '7', position: { x: 30, y: 370 }, data: { value: 7 }, isSelectable: true },
            { id: 'out_31', type: 'end', label: '31', position: { x: 130, y: 370 }, data: { value: 31 }, isSelectable: true },
            { id: 'out_10', type: 'end', label: '10.5', position: { x: 230, y: 370 }, data: { value: 10.5 }, isSelectable: true },
            { id: 'out_21', type: 'end', label: '21', position: { x: 330, y: 370 }, data: { value: 21 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'check2' },
            { id: 'c2', from: 'check2', to: 'half', label: 'Yes', condition: '% 2 == 0' },
            { id: 'c3', from: 'check2', to: 'check3', label: 'No', condition: '% 2 != 0' },
            { id: 'c4', from: 'check3', to: 'third', label: 'Yes', condition: '% 3 == 0' },
            { id: 'c5', from: 'check3', to: 'add10', label: 'No', condition: '% 3 != 0' },
            { id: 'c6', from: 'half', to: 'out_10' },
            { id: 'c7', from: 'third', to: 'out_7' },
            { id: 'c8', from: 'add10', to: 'out_31' },
        ],
        correctOutputNodeId: 'out_7',
        expectedValue: 7,
        selectableOutputs: ['out_7', 'out_31', 'out_10', 'out_21'],
        hints: ['21 is odd (not divisible by 2)', '21 ÷ 3 = 7 (yes, divisible)', '21 ÷ 3 = ?'],
        timeLimit: 120,
        executionPath: ['start', 'check2', 'check3', 'third', 'out_7']
    },
    {
        id: 'lf-014',
        title: 'Remainder Route',
        description: 'The remainder determines your path!',
        difficulty: 'hard',
        category: 'conditional',
        input: { type: 'number', value: 17, label: 'Input: 17' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 20 }, data: { value: 17 } },
            { id: 'mod5', type: 'transform', label: '% 5', position: { x: 200, y: 90 }, data: { operation: '% 5' } },
            { id: 'check0', type: 'condition', label: '= 0?', position: { x: 200, y: 160 }, data: { condition: '== 0' } },
            { id: 'check1', type: 'condition', label: '= 1?', position: { x: 100, y: 240 }, data: { condition: '== 1' } },
            { id: 'times10', type: 'transform', label: '× 10', position: { x: 300, y: 240 }, data: { operation: '* 10' } },
            { id: 'times5', type: 'transform', label: '× 5', position: { x: 50, y: 320 }, data: { operation: '* 5' } },
            { id: 'square', type: 'transform', label: 'x²', position: { x: 150, y: 320 }, data: { operation: 'square' } },
            { id: 'out_5', type: 'end', label: '5', position: { x: 30, y: 420 }, data: { value: 5 }, isSelectable: true },
            { id: 'out_4', type: 'end', label: '4', position: { x: 130, y: 420 }, data: { value: 4 }, isSelectable: true },
            { id: 'out_0', type: 'end', label: '0', position: { x: 230, y: 420 }, data: { value: 0 }, isSelectable: true },
            { id: 'out_20', type: 'end', label: '20', position: { x: 330, y: 420 }, data: { value: 20 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'mod5' },
            { id: 'c2', from: 'mod5', to: 'check0' },
            { id: 'c3', from: 'check0', to: 'times10', label: 'Yes', condition: '== 0' },
            { id: 'c4', from: 'check0', to: 'check1', label: 'No', condition: '!= 0' },
            { id: 'c5', from: 'check1', to: 'times5', label: 'Yes', condition: '== 1' },
            { id: 'c6', from: 'check1', to: 'square', label: 'No', condition: '!= 1' },
            { id: 'c7', from: 'times10', to: 'out_0' },
            { id: 'c8', from: 'times5', to: 'out_5' },
            { id: 'c9', from: 'square', to: 'out_4' },
        ],
        correctOutputNodeId: 'out_4',
        expectedValue: 4,
        selectableOutputs: ['out_5', 'out_4', 'out_0', 'out_20'],
        hints: ['17 % 5 = 2 (remainder)', '2 is not 0, and 2 is not 1', '2² = ?'],
        timeLimit: 150,
        executionPath: ['start', 'mod5', 'check0', 'check1', 'square', 'out_4']
    },
    {
        id: 'lf-015',
        title: 'Power Pipeline',
        description: 'Multiple transformations with final check.',
        difficulty: 'hard',
        category: 'mixed',
        input: { type: 'number', value: 3, label: 'Input: 3' },
        nodes: [
            { id: 'start', type: 'start', label: 'START', position: { x: 200, y: 20 }, data: { value: 3 } },
            { id: 'square', type: 'transform', label: 'x²', position: { x: 200, y: 90 }, data: { operation: 'square' } },
            { id: 'add7', type: 'transform', label: '+ 7', position: { x: 200, y: 160 }, data: { operation: '+ 7' } },
            { id: 'check20', type: 'condition', label: '> 20?', position: { x: 200, y: 240 }, data: { condition: '> 20' } },
            { id: 'half', type: 'transform', label: '÷ 2', position: { x: 100, y: 320 }, data: { operation: '/ 2' } },
            { id: 'double', type: 'transform', label: '× 2', position: { x: 300, y: 320 }, data: { operation: '* 2' } },
            { id: 'minus6', type: 'transform', label: '- 6', position: { x: 200, y: 400 }, data: { operation: '- 6' } },
            { id: 'out_2', type: 'end', label: '2', position: { x: 80, y: 490 }, data: { value: 2 }, isSelectable: true },
            { id: 'out_26', type: 'end', label: '26', position: { x: 200, y: 490 }, data: { value: 26 }, isSelectable: true },
            { id: 'out_32', type: 'end', label: '32', position: { x: 320, y: 490 }, data: { value: 32 }, isSelectable: true },
        ],
        connections: [
            { id: 'c1', from: 'start', to: 'square' },
            { id: 'c2', from: 'square', to: 'add7' },
            { id: 'c3', from: 'add7', to: 'check20' },
            { id: 'c4', from: 'check20', to: 'half', label: 'Yes', condition: '> 20' },
            { id: 'c5', from: 'check20', to: 'double', label: 'No', condition: '<= 20' },
            { id: 'c6', from: 'half', to: 'minus6' },
            { id: 'c7', from: 'double', to: 'minus6' },
            { id: 'c8', from: 'minus6', to: 'out_26' },
        ],
        correctOutputNodeId: 'out_26',
        expectedValue: 26,
        selectableOutputs: ['out_2', 'out_26', 'out_32'],
        hints: ['3² = 9', '9 + 7 = 16, is 16 > 20?', '16 × 2 = 32, then 32 - 6 = ?'],
        timeLimit: 150,
        executionPath: ['start', 'square', 'add7', 'check20', 'double', 'minus6', 'out_26']
    }
];

// Helper functions
export const getPuzzlesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): LogicFlowPuzzle[] => {
    return logicFlowPuzzles.filter(p => p.difficulty === difficulty);
};

export const getRandomLogicFlowPuzzle = (): LogicFlowPuzzle => {
    const index = Math.floor(Math.random() * logicFlowPuzzles.length);
    return logicFlowPuzzles[index];
};

export const getNextLogicFlowPuzzle = (currentId: string): LogicFlowPuzzle | null => {
    const currentIndex = logicFlowPuzzles.findIndex(p => p.id === currentId);
    if (currentIndex === -1 || currentIndex === logicFlowPuzzles.length - 1) {
        return null;
    }
    return logicFlowPuzzles[currentIndex + 1];
};
