import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    Pause,
    RotateCcw,
    Check,
    X,
    Trophy,
    Clock,
    Lightbulb,
    Sparkles,
    ChevronRight,
    Home,
    Zap,
    GitBranch,
    ArrowRight,
    Circle,
    Square,
    Diamond,
    Hexagon,
    Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    LogicFlowPuzzle,
    FlowNode,
    FlowConnection,
    ExecutionStep,
    executeFlow,
    getNextLogicFlowPuzzle
} from '@/data/logicFlowPuzzles';
import { cn } from '@/lib/utils';

interface LogicFlowPuzzleProps {
    puzzle: LogicFlowPuzzle;
    onComplete?: (score: number, time: number) => void;
    onNextPuzzle?: () => void;
    onBackToMenu?: () => void;
}

// Node component
const FlowNodeComponent = ({
    node,
    isActive,
    isSelected,
    isCorrect,
    isIncorrect,
    isExecuting,
    currentValue,
    onClick,
    disabled
}: {
    node: FlowNode;
    isActive?: boolean;
    isSelected?: boolean;
    isCorrect?: boolean;
    isIncorrect?: boolean;
    isExecuting?: boolean;
    currentValue?: number | string | boolean;
    onClick?: () => void;
    disabled?: boolean;
}) => {
    const getNodeStyle = () => {
        const baseClasses = 'absolute flex flex-col items-center justify-center rounded-xl border-2 shadow-lg transition-all duration-300 cursor-pointer';

        if (isCorrect) {
            return cn(baseClasses, 'bg-green-500/30 border-green-500 ring-4 ring-green-500/30');
        }
        if (isIncorrect) {
            return cn(baseClasses, 'bg-red-500/30 border-red-500 ring-4 ring-red-500/30');
        }
        if (isExecuting) {
            return cn(baseClasses, 'bg-accent/40 border-accent ring-4 ring-accent/50 scale-110');
        }
        if (isSelected) {
            return cn(baseClasses, 'bg-primary/30 border-primary ring-4 ring-primary/30');
        }
        if (isActive) {
            return cn(baseClasses, 'bg-accent/20 border-accent/60');
        }

        switch (node.type) {
            case 'start':
                return cn(baseClasses, 'bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border-blue-400/60');
            case 'end':
                return cn(baseClasses, 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-purple-400/60', node.isSelectable && 'hover:scale-105 hover:border-primary');
            case 'condition':
                return cn(baseClasses, 'bg-gradient-to-br from-yellow-500/30 to-orange-500/30 border-yellow-400/60');
            case 'transform':
                return cn(baseClasses, 'bg-gradient-to-br from-green-500/30 to-emerald-500/30 border-green-400/60');
            case 'compare':
                return cn(baseClasses, 'bg-gradient-to-br from-red-500/30 to-pink-500/30 border-red-400/60');
            default:
                return cn(baseClasses, 'bg-secondary/50 border-border/60');
        }
    };

    const getNodeShape = () => {
        switch (node.type) {
            case 'start':
                return 'rounded-full w-16 h-16';
            case 'end':
                return 'rounded-xl w-16 h-16';
            case 'condition':
                return 'rotate-45 w-14 h-14';
            case 'transform':
                return 'rounded-lg w-16 h-12';
            default:
                return 'rounded-xl w-16 h-12';
        }
    };

    const getNodeIcon = () => {
        switch (node.type) {
            case 'start':
                return <Play className="w-5 h-5 text-blue-400" />;
            case 'end':
                return <Circle className="w-5 h-5 text-purple-400" fill="currentColor" />;
            case 'condition':
                return <Diamond className="w-4 h-4 text-yellow-400" />;
            case 'transform':
                return <Zap className="w-4 h-4 text-green-400" />;
            case 'compare':
                return <Activity className="w-4 h-4 text-red-400" />;
            default:
                return <Square className="w-4 h-4 text-muted-foreground" />;
        }
    };

    return (
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={cn(getNodeStyle(), getNodeShape())}
            style={{
                left: node.position.x,
                top: node.position.y,
                zIndex: isExecuting ? 20 : 10
            }}
            onClick={() => !disabled && onClick?.()}
            whileHover={!disabled && node.isSelectable ? { scale: 1.08 } : {}}
            whileTap={!disabled && node.isSelectable ? { scale: 0.95 } : {}}
        >
            <div className={cn(node.type === 'condition' && '-rotate-45', 'flex flex-col items-center justify-center')}>
                {node.type !== 'end' && getNodeIcon()}
                <span className={cn(
                    'font-bold text-center',
                    node.type === 'start' ? 'text-xs' : 'text-sm',
                    node.type === 'end' ? 'text-lg' : ''
                )}>
                    {node.label}
                </span>
                {isExecuting && currentValue !== undefined && (
                    <motion.span
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-md whitespace-nowrap"
                    >
                        = {String(currentValue)}
                    </motion.span>
                )}
            </div>
        </motion.div>
    );
};

// Connection line component
const ConnectionLine = ({
    connection,
    fromNode,
    toNode,
    isActive,
    isExecuting
}: {
    connection: FlowConnection;
    fromNode: FlowNode;
    toNode: FlowNode;
    isActive?: boolean;
    isExecuting?: boolean;
}) => {
    if (!fromNode || !toNode) return null;

    const fromX = fromNode.position.x + 32;
    const fromY = fromNode.position.y + (fromNode.type === 'start' ? 64 : fromNode.type === 'condition' ? 56 : 48);
    const toX = toNode.position.x + 32;
    const toY = toNode.position.y;

    // Calculate control points for curved lines
    const midY = (fromY + toY) / 2;
    const path = `M ${fromX} ${fromY} Q ${fromX} ${midY}, ${(fromX + toX) / 2} ${midY} T ${toX} ${toY}`;

    return (
        <g>
            {/* Background line */}
            <path
                d={path}
                fill="none"
                stroke={isExecuting ? 'hsl(var(--accent))' : isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
                strokeWidth={isExecuting ? 4 : 2}
                strokeLinecap="round"
                className={cn('transition-all duration-300', isExecuting && 'filter drop-shadow-glow')}
                markerEnd="url(#arrowhead)"
            />

            {/* Animated flow during execution */}
            {isExecuting && (
                <motion.circle
                    r="6"
                    fill="hsl(var(--accent))"
                    initial={{ offsetDistance: '0%' }}
                    animate={{ offsetDistance: '100%' }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    style={{ offsetPath: `path('${path}')` }}
                />
            )}

            {/* Label */}
            {connection.label && (
                <text
                    x={(fromX + toX) / 2 + (fromX < toX ? -15 : 15)}
                    y={midY - 5}
                    fill={isExecuting ? 'hsl(var(--accent))' : 'hsl(var(--muted-foreground))'}
                    fontSize="11"
                    fontWeight="bold"
                    className="select-none"
                >
                    {connection.label}
                </text>
            )}
        </g>
    );
};

export default function LogicFlowPuzzleComponent({
    puzzle,
    onComplete,
    onNextPuzzle,
    onBackToMenu
}: LogicFlowPuzzleProps) {
    // Game state
    const [gamePhase, setGamePhase] = useState<'ready' | 'selecting' | 'executing' | 'result'>('ready');
    const [selectedOutputId, setSelectedOutputId] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState(false);

    // Execution state
    const [executionSteps, setExecutionSteps] = useState<ExecutionStep[]>([]);
    const [currentStepIndex, setCurrentStepIndex] = useState(-1);
    const [isAnimating, setIsAnimating] = useState(false);
    const [executingNodeId, setExecutingNodeId] = useState<string | null>(null);
    const [currentValue, setCurrentValue] = useState<number | string | boolean | null>(null);
    const [visitedNodes, setVisitedNodes] = useState<Set<string>>(new Set());
    const [activeConnections, setActiveConnections] = useState<Set<string>>(new Set());

    // Timer
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Hints
    const [showHint, setShowHint] = useState(false);
    const [currentHintIndex, setCurrentHintIndex] = useState(0);
    const [hintsUsed, setHintsUsed] = useState(0);

    // Score
    const [score, setScore] = useState(0);

    // Timer effect
    useEffect(() => {
        if (isTimerRunning) {
            timerRef.current = setInterval(() => {
                setTimeElapsed(prev => prev + 1);
            }, 1000);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isTimerRunning]);

    // Start the puzzle
    const startPuzzle = () => {
        setGamePhase('selecting');
        setIsTimerRunning(true);
    };

    // Handle output selection
    const handleNodeClick = (node: FlowNode) => {
        if (gamePhase !== 'selecting') return;
        if (!node.isSelectable) return;

        setSelectedOutputId(node.id);
    };

    // Submit answer and run execution
    const submitAnswer = async () => {
        if (!selectedOutputId) return;

        setIsTimerRunning(false);
        setGamePhase('executing');

        // Execute the flow
        const steps = executeFlow(puzzle);
        setExecutionSteps(steps);

        // Check if answer is correct
        const correct = selectedOutputId === puzzle.correctOutputNodeId;
        setIsCorrect(correct);

        // Calculate score
        let calculatedScore = 0;
        if (correct) {
            const baseScore = puzzle.difficulty === 'easy' ? 100 : puzzle.difficulty === 'medium' ? 200 : 300;
            const timeBonus = Math.max(0, (puzzle.timeLimit || 120) - timeElapsed);
            const hintPenalty = hintsUsed * 25;
            calculatedScore = Math.max(0, baseScore + timeBonus - hintPenalty);
        }
        setScore(calculatedScore);

        // Animate execution
        await animateExecution(steps);
    };

    // Animate step-by-step execution
    const animateExecution = async (steps: ExecutionStep[]) => {
        setIsAnimating(true);
        setCurrentStepIndex(-1);
        setVisitedNodes(new Set());
        setActiveConnections(new Set());

        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];

            setCurrentStepIndex(i);
            setExecutingNodeId(step.nodeId);
            setCurrentValue(step.value);

            // Add to visited nodes
            setVisitedNodes(prev => new Set([...prev, step.nodeId]));

            // Find and activate connection to this node
            if (i > 0) {
                const prevNodeId = steps[i - 1].nodeId;
                const conn = puzzle.connections.find(c => c.from === prevNodeId && c.to === step.nodeId);
                if (conn) {
                    setActiveConnections(prev => new Set([...prev, conn.id]));
                }
            }

            await new Promise(resolve => setTimeout(resolve, 1200));
        }

        setExecutingNodeId(null);
        setIsAnimating(false);

        // Show result after animation
        await new Promise(resolve => setTimeout(resolve, 500));
        setGamePhase('result');

        if (onComplete) {
            onComplete(score, timeElapsed);
        }
    };

    // Use hint
    const useHint = () => {
        if (puzzle.hints && currentHintIndex < puzzle.hints.length) {
            setShowHint(true);
            setHintsUsed(prev => prev + 1);
            setCurrentHintIndex(prev => prev + 1);
        }
    };

    // Reset puzzle
    const resetPuzzle = () => {
        setGamePhase('ready');
        setSelectedOutputId(null);
        setIsCorrect(false);
        setExecutionSteps([]);
        setCurrentStepIndex(-1);
        setIsAnimating(false);
        setExecutingNodeId(null);
        setCurrentValue(null);
        setVisitedNodes(new Set());
        setActiveConnections(new Set());
        setTimeElapsed(0);
        setIsTimerRunning(false);
        setShowHint(false);
        setCurrentHintIndex(0);
        setHintsUsed(0);
        setScore(0);
    };

    // Format time
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Calculate canvas size based on node positions
    const canvasWidth = Math.max(...puzzle.nodes.map(n => n.position.x)) + 120;
    const canvasHeight = Math.max(...puzzle.nodes.map(n => n.position.y)) + 120;

    return (
        <div className="min-h-screen pt-20 pb-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30">
                                <GitBranch className="w-6 h-6 text-indigo-400" />
                            </div>
                            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                                {puzzle.title}
                            </h1>
                            <Badge
                                variant="outline"
                                className={cn(
                                    'capitalize',
                                    puzzle.difficulty === 'easy' && 'border-green-500/50 text-green-400',
                                    puzzle.difficulty === 'medium' && 'border-yellow-500/50 text-yellow-400',
                                    puzzle.difficulty === 'hard' && 'border-red-500/50 text-red-400'
                                )}
                            >
                                {puzzle.difficulty}
                            </Badge>
                            <Badge variant="secondary" className="capitalize">
                                {puzzle.category}
                            </Badge>
                        </div>
                        <p className="text-muted-foreground">{puzzle.description}</p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Timer */}
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/50 border border-border/50">
                            <Clock className="w-5 h-5 text-accent" />
                            <span className={cn(
                                'font-mono text-lg font-semibold',
                                puzzle.timeLimit && timeElapsed > puzzle.timeLimit * 0.8 ? 'text-red-400' : 'text-foreground'
                            )}>
                                {formatTime(timeElapsed)}
                            </span>
                        </div>

                        {/* Hint Button */}
                        {puzzle.hints && puzzle.hints.length > 0 && gamePhase === 'selecting' && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={useHint}
                                disabled={currentHintIndex >= puzzle.hints.length}
                                className="gap-2"
                            >
                                <Lightbulb className="w-4 h-4" />
                                Hint ({puzzle.hints.length - currentHintIndex})
                            </Button>
                        )}

                        {/* Reset */}
                        <Button variant="outline" size="sm" onClick={resetPuzzle} className="gap-2">
                            <RotateCcw className="w-4 h-4" />
                            Reset
                        </Button>
                    </div>
                </div>

                {/* Hint Display */}
                <AnimatePresence>
                    {showHint && puzzle.hints && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mb-4"
                        >
                            <Card className="p-4 bg-yellow-500/10 border-yellow-500/30">
                                <div className="flex items-start gap-3">
                                    <Lightbulb className="w-5 h-5 text-yellow-400 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-yellow-400 mb-1">Hint {currentHintIndex}</p>
                                        <p className="text-foreground">{puzzle.hints[currentHintIndex - 1]}</p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setShowHint(false)}
                                        className="ml-auto"
                                    >
                                        <X className="w-4 h-4" />
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="grid lg:grid-cols-[1fr_320px] gap-6">
                    {/* Main Flow Canvas */}
                    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 overflow-auto">
                        {/* Input indicator */}
                        <div className="flex items-center justify-center gap-3 mb-4 p-3 rounded-xl bg-blue-500/10 border border-blue-500/30">
                            <Sparkles className="w-5 h-5 text-blue-400" />
                            <span className="font-medium text-blue-400">{puzzle.input.label}</span>
                            <ArrowRight className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">Trace the flow to find the output</span>
                        </div>

                        {/* Flow Canvas */}
                        <div
                            className="relative mx-auto"
                            style={{ width: canvasWidth, height: canvasHeight, minHeight: 400 }}
                        >
                            {/* SVG for connections */}
                            <svg
                                className="absolute inset-0 pointer-events-none"
                                width={canvasWidth}
                                height={canvasHeight}
                            >
                                <defs>
                                    <marker
                                        id="arrowhead"
                                        markerWidth="10"
                                        markerHeight="7"
                                        refX="9"
                                        refY="3.5"
                                        orient="auto"
                                    >
                                        <polygon
                                            points="0 0, 10 3.5, 0 7"
                                            fill="hsl(var(--muted-foreground))"
                                        />
                                    </marker>
                                    <marker
                                        id="arrowhead-active"
                                        markerWidth="10"
                                        markerHeight="7"
                                        refX="9"
                                        refY="3.5"
                                        orient="auto"
                                    >
                                        <polygon
                                            points="0 0, 10 3.5, 0 7"
                                            fill="hsl(var(--accent))"
                                        />
                                    </marker>
                                </defs>

                                {puzzle.connections.filter(c => !c.isHidden).map(conn => {
                                    const fromNode = puzzle.nodes.find(n => n.id === conn.from);
                                    const toNode = puzzle.nodes.find(n => n.id === conn.to);
                                    if (!fromNode || !toNode) return null;

                                    return (
                                        <ConnectionLine
                                            key={conn.id}
                                            connection={conn}
                                            fromNode={fromNode}
                                            toNode={toNode}
                                            isActive={visitedNodes.has(conn.from) && visitedNodes.has(conn.to)}
                                            isExecuting={activeConnections.has(conn.id) && executingNodeId === conn.to}
                                        />
                                    );
                                })}
                            </svg>

                            {/* Nodes */}
                            {puzzle.nodes.filter(n => !n.isHidden).map(node => (
                                <FlowNodeComponent
                                    key={node.id}
                                    node={node}
                                    isActive={visitedNodes.has(node.id)}
                                    isSelected={selectedOutputId === node.id}
                                    isCorrect={gamePhase === 'result' && node.id === puzzle.correctOutputNodeId}
                                    isIncorrect={gamePhase === 'result' && selectedOutputId === node.id && !isCorrect}
                                    isExecuting={executingNodeId === node.id}
                                    currentValue={executingNodeId === node.id ? currentValue ?? undefined : undefined}
                                    onClick={() => handleNodeClick(node)}
                                    disabled={gamePhase !== 'selecting'}
                                />
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-center gap-4 mt-6">
                            {gamePhase === 'ready' && (
                                <Button onClick={startPuzzle} className="btn-game gap-2">
                                    <Play className="w-5 h-5" />
                                    Start Puzzle
                                </Button>
                            )}

                            {gamePhase === 'selecting' && (
                                <>
                                    <p className="text-muted-foreground self-center mr-4">
                                        Select the correct output node →
                                    </p>
                                    <Button
                                        onClick={submitAnswer}
                                        className="btn-game gap-2"
                                        disabled={!selectedOutputId}
                                    >
                                        <Check className="w-5 h-5" />
                                        Submit Answer
                                    </Button>
                                </>
                            )}

                            {gamePhase === 'executing' && (
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                                    <span>Executing flow...</span>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Side Panel */}
                    <div className="space-y-4">
                        {/* Execution Log */}
                        <Card className="p-5 bg-card/50 backdrop-blur-sm border-border/50">
                            <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                                <Activity className="w-5 h-5 text-accent" />
                                Execution Log
                            </h3>

                            {gamePhase === 'ready' && (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
                                        <Play className="w-8 h-8 text-muted-foreground" />
                                    </div>
                                    <p className="text-muted-foreground text-sm">
                                        Start the puzzle to trace the logic flow
                                    </p>
                                </div>
                            )}

                            {gamePhase === 'selecting' && (
                                <div className="space-y-3">
                                    <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                                        <p className="text-sm font-medium text-blue-400">Input Value</p>
                                        <p className="text-2xl font-bold">{String(puzzle.input.value)}</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground text-center">
                                        Trace the flow mentally, then select where you think the value will end up.
                                    </p>
                                </div>
                            )}

                            {(gamePhase === 'executing' || gamePhase === 'result') && executionSteps.length > 0 && (
                                <div className="space-y-2 max-h-80 overflow-y-auto">
                                    <AnimatePresence>
                                        {executionSteps.slice(0, currentStepIndex + 1).map((step, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.1 }}
                                                className={cn(
                                                    'p-3 rounded-lg border text-sm',
                                                    idx === currentStepIndex && gamePhase === 'executing'
                                                        ? 'bg-accent/20 border-accent/50'
                                                        : 'bg-secondary/30 border-border/50'
                                                )}
                                            >
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">
                                                        {idx + 1}
                                                    </span>
                                                    <span className="font-medium text-foreground">
                                                        {puzzle.nodes.find(n => n.id === step.nodeId)?.label}
                                                    </span>
                                                </div>
                                                <p className="text-muted-foreground ml-7">{step.description}</p>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            )}
                        </Card>

                        {/* Legend */}
                        <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
                            <h4 className="font-medium text-sm mb-3">Node Types</h4>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-blue-500/30 border border-blue-400/60" />
                                    <span>Start</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded bg-purple-500/30 border border-purple-400/60" />
                                    <span>End/Output</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rotate-45 bg-yellow-500/30 border border-yellow-400/60" />
                                    <span>Condition</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded bg-green-500/30 border border-green-400/60" />
                                    <span>Transform</span>
                                </div>
                            </div>
                        </Card>

                        {/* Output Options */}
                        {gamePhase === 'selecting' && (
                            <Card className="p-4 bg-primary/10 border-primary/30">
                                <h4 className="font-medium text-primary mb-3 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" />
                                    Select Output
                                </h4>
                                <div className="grid grid-cols-2 gap-2">
                                    {puzzle.selectableOutputs.map(outputId => {
                                        const node = puzzle.nodes.find(n => n.id === outputId);
                                        if (!node) return null;
                                        return (
                                            <button
                                                key={outputId}
                                                onClick={() => setSelectedOutputId(outputId)}
                                                className={cn(
                                                    'p-3 rounded-xl border-2 font-bold text-lg transition-all',
                                                    selectedOutputId === outputId
                                                        ? 'bg-primary/30 border-primary'
                                                        : 'bg-secondary/30 border-border/50 hover:border-primary/50'
                                                )}
                                            >
                                                {node.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </Card>
                        )}
                    </div>
                </div>

                {/* Result Modal */}
                <AnimatePresence>
                    {gamePhase === 'result' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                        >
                            <motion.div
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                                className="w-full max-w-md"
                            >
                                <Card className={cn(
                                    'p-8 text-center border-2',
                                    isCorrect ? 'border-green-500/50 bg-green-500/10' : 'border-red-500/50 bg-red-500/10'
                                )}>
                                    <div className={cn(
                                        'w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center',
                                        isCorrect ? 'bg-green-500/20' : 'bg-red-500/20'
                                    )}>
                                        {isCorrect ? (
                                            <Trophy className="w-10 h-10 text-green-400" />
                                        ) : (
                                            <X className="w-10 h-10 text-red-400" />
                                        )}
                                    </div>

                                    <h2 className={cn(
                                        'font-display text-2xl font-bold mb-2',
                                        isCorrect ? 'text-green-400' : 'text-red-400'
                                    )}>
                                        {isCorrect ? 'Flow Mastered!' : 'Logic Error'}
                                    </h2>

                                    <p className="text-muted-foreground mb-6">
                                        {isCorrect
                                            ? 'You correctly traced the logic flow!'
                                            : `The correct output was: ${puzzle.expectedValue}`}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Input</p>
                                            <p className="font-mono font-bold text-lg">{String(puzzle.input.value)}</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Output</p>
                                            <p className="font-mono font-bold text-lg text-green-400">{String(puzzle.expectedValue)}</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Time</p>
                                            <p className="font-mono font-bold">{formatTime(timeElapsed)}</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Score</p>
                                            <p className="font-bold text-primary">{score}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <Button
                                            variant="outline"
                                            className="flex-1 gap-2"
                                            onClick={onBackToMenu}
                                        >
                                            <Home className="w-4 h-4" />
                                            Menu
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="flex-1 gap-2"
                                            onClick={resetPuzzle}
                                        >
                                            <RotateCcw className="w-4 h-4" />
                                            Retry
                                        </Button>
                                        {getNextLogicFlowPuzzle(puzzle.id) && (
                                            <Button
                                                className="flex-1 btn-game gap-2"
                                                onClick={onNextPuzzle}
                                            >
                                                <ChevronRight className="w-4 h-4" />
                                                Next
                                            </Button>
                                        )}
                                    </div>
                                </Card>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
