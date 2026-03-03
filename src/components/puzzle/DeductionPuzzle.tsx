import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    RotateCcw,
    Check,
    X,
    Trophy,
    Clock,
    Lightbulb,
    Sparkles,
    ChevronRight,
    Home,
    Eye,
    EyeOff,
    HelpCircle,
    CheckCircle2,
    XCircle,
    MinusCircle,
    BookOpen,
    Users,
    Target,
    AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    DeductionPuzzle,
    CellState,
    Clue,
    getNextDeductionPuzzle
} from '@/data/deductionPuzzles';
import { cn } from '@/lib/utils';

interface DeductionPuzzleProps {
    puzzle: DeductionPuzzle;
    onComplete?: (score: number, time: number) => void;
    onNextPuzzle?: () => void;
    onBackToMenu?: () => void;
}

// Cell state icons
const CellIcon = ({ state }: { state: CellState }) => {
    switch (state) {
        case 'true':
            return <CheckCircle2 className="w-5 h-5 text-green-400" />;
        case 'false':
            return <XCircle className="w-5 h-5 text-red-400" />;
        default:
            return <MinusCircle className="w-4 h-4 text-muted-foreground/30" />;
    }
};

// Grid cell component
const GridCell = ({
    state,
    onClick,
    isHighlighted,
    isAnimating,
    disabled
}: {
    state: CellState;
    onClick: () => void;
    isHighlighted?: boolean;
    isAnimating?: boolean;
    disabled?: boolean;
}) => {
    const getCellStyle = () => {
        const base = 'w-12 h-12 flex items-center justify-center rounded-lg border-2 transition-all duration-200 cursor-pointer';

        if (isAnimating) {
            return cn(base, 'bg-accent/30 border-accent ring-2 ring-accent/50 scale-110');
        }

        switch (state) {
            case 'true':
                return cn(base, 'bg-green-500/20 border-green-500/50 hover:bg-green-500/30');
            case 'false':
                return cn(base, 'bg-red-500/20 border-red-500/50 hover:bg-red-500/30');
            default:
                return cn(base, 'bg-secondary/30 border-border/50 hover:bg-secondary/50 hover:border-accent/50');
        }
    };

    return (
        <motion.button
            whileHover={!disabled ? { scale: 1.05 } : {}}
            whileTap={!disabled ? { scale: 0.95 } : {}}
            onClick={onClick}
            disabled={disabled}
            className={cn(
                getCellStyle(),
                isHighlighted && 'ring-2 ring-primary/50',
                disabled && 'cursor-not-allowed opacity-60'
            )}
        >
            <CellIcon state={state} />
        </motion.button>
    );
};

// Clue card component
const ClueCard = ({
    clue,
    index,
    isRevealed,
    isAnimating,
    onReveal
}: {
    clue: Clue;
    index: number;
    isRevealed: boolean;
    isAnimating?: boolean;
    onReveal: () => void;
}) => {
    const getClueTypeColor = () => {
        switch (clue.type) {
            case 'direct': return 'text-green-400 bg-green-500/10 border-green-500/30';
            case 'negative': return 'text-red-400 bg-red-500/10 border-red-500/30';
            case 'elimination': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
            case 'conditional': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
            case 'relative': return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
            case 'misleading': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
            default: return 'text-muted-foreground bg-secondary/30 border-border/50';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
                'p-3 rounded-xl border transition-all',
                isRevealed ? getClueTypeColor() : 'bg-secondary/20 border-border/30',
                isAnimating && 'ring-2 ring-accent animate-pulse'
            )}
        >
            {isRevealed ? (
                <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-secondary/50 flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {index + 1}
                    </span>
                    <div className="flex-1">
                        <p className="text-sm">{clue.text}</p>
                        {clue.isMisleading && (
                            <p className="text-xs text-yellow-400 mt-1 flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                This clue may be misleading!
                            </p>
                        )}
                    </div>
                    <Badge variant="outline" className="text-[10px] capitalize">
                        {clue.type}
                    </Badge>
                </div>
            ) : (
                <button
                    onClick={onReveal}
                    className="w-full flex items-center justify-center gap-2 py-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">Reveal Clue {index + 1}</span>
                </button>
            )}
        </motion.div>
    );
};

export default function DeductionPuzzleComponent({
    puzzle,
    onComplete,
    onNextPuzzle,
    onBackToMenu
}: DeductionPuzzleProps) {
    // Game state
    const [gamePhase, setGamePhase] = useState<'intro' | 'playing' | 'checking' | 'result'>('intro');

    // Grid state - maps "rowId-colId" to CellState
    const [gridState, setGridState] = useState<Record<string, CellState>>({});

    // Clue state
    const [revealedClues, setRevealedClues] = useState<Set<string>>(new Set());
    const [animatingClueId, setAnimatingClueId] = useState<string | null>(null);

    // Timer
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Hints
    const [showHint, setShowHint] = useState(false);
    const [currentHintIndex, setCurrentHintIndex] = useState(0);
    const [hintsUsed, setHintsUsed] = useState(0);

    // Result state
    const [isCorrect, setIsCorrect] = useState(false);
    const [score, setScore] = useState(0);
    const [animatingCells, setAnimatingCells] = useState<Set<string>>(new Set());
    const [deductionSteps, setDeductionSteps] = useState<Array<{ clueId: string; cells: string[] }>>([]);
    const [currentDeductionStep, setCurrentDeductionStep] = useState(-1);

    // Get primary and secondary categories
    const primaryCategory = puzzle.categories[0];
    const secondaryCategories = puzzle.categories.slice(1);

    // Initialize grid
    useEffect(() => {
        const initialState: Record<string, CellState> = {};
        for (const primary of primaryCategory.entities) {
            for (const category of secondaryCategories) {
                for (const entity of category.entities) {
                    initialState[`${primary.id}-${entity.id}`] = 'unknown';
                }
            }
        }
        setGridState(initialState);
    }, [puzzle]);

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

    // Start game
    const startGame = () => {
        setGamePhase('playing');
        setIsTimerRunning(true);
        // Reveal first clue automatically
        if (puzzle.clues.length > 0) {
            setRevealedClues(new Set([puzzle.clues[0].id]));
        }
    };

    // Cycle cell state: unknown -> true -> false -> unknown
    const cycleCellState = (cellKey: string) => {
        if (gamePhase !== 'playing') return;

        setGridState(prev => {
            const currentState = prev[cellKey] || 'unknown';
            let nextState: CellState;

            switch (currentState) {
                case 'unknown': nextState = 'true'; break;
                case 'true': nextState = 'false'; break;
                case 'false': nextState = 'unknown'; break;
                default: nextState = 'unknown';
            }

            return { ...prev, [cellKey]: nextState };
        });
    };

    // Reveal clue
    const revealClue = (clueId: string) => {
        setRevealedClues(prev => new Set([...prev, clueId]));
    };

    // Reveal all clues
    const revealAllClues = () => {
        setRevealedClues(new Set(puzzle.clues.map(c => c.id)));
    };

    // Check solution
    const checkSolution = () => {
        setIsTimerRunning(false);
        setGamePhase('checking');

        // Build user's solution from grid
        const userSolution: Record<string, string[]> = {};

        for (const primary of primaryCategory.entities) {
            userSolution[primary.id] = [];
            for (const category of secondaryCategories) {
                for (const entity of category.entities) {
                    const cellKey = `${primary.id}-${entity.id}`;
                    if (gridState[cellKey] === 'true') {
                        userSolution[primary.id].push(entity.id);
                    }
                }
            }
        }

        // Compare with correct solution
        let correct = true;
        for (const [primaryId, expectedValues] of Object.entries(puzzle.solution)) {
            const userValues = userSolution[primaryId] || [];
            if (expectedValues.length !== userValues.length) {
                correct = false;
                break;
            }
            for (const val of expectedValues) {
                if (!userValues.includes(val)) {
                    correct = false;
                    break;
                }
            }
        }

        setIsCorrect(correct);

        // Calculate score
        let calculatedScore = 0;
        if (correct) {
            const baseScore = puzzle.difficulty === 'easy' ? 100 : puzzle.difficulty === 'medium' ? 200 : 300;
            const timeBonus = Math.max(0, (puzzle.timeLimit || 180) - timeElapsed);
            const hintPenalty = hintsUsed * 25;
            const clueBonus = (puzzle.clues.length - revealedClues.size) * 10;
            calculatedScore = Math.max(0, baseScore + timeBonus + clueBonus - hintPenalty);
        }
        setScore(calculatedScore);

        // Animate deduction process
        animateDeduction();
    };

    // Animate the deduction process
    const animateDeduction = async () => {
        // Build deduction steps from clues
        const steps: Array<{ clueId: string; cells: string[] }> = [];

        for (const clue of puzzle.clues) {
            if (clue.affectedCells && clue.affectedCells.length > 0) {
                const cells = clue.affectedCells.map(c => `${c.row}-${c.col}`);
                steps.push({ clueId: clue.id, cells });
            }
        }

        setDeductionSteps(steps);

        // Animate each step
        for (let i = 0; i < steps.length; i++) {
            setCurrentDeductionStep(i);
            setAnimatingClueId(steps[i].clueId);
            setAnimatingCells(new Set(steps[i].cells));

            await new Promise(resolve => setTimeout(resolve, 1500));
        }

        setAnimatingClueId(null);
        setAnimatingCells(new Set());
        setCurrentDeductionStep(-1);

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
        setGamePhase('intro');
        const initialState: Record<string, CellState> = {};
        for (const primary of primaryCategory.entities) {
            for (const category of secondaryCategories) {
                for (const entity of category.entities) {
                    initialState[`${primary.id}-${entity.id}`] = 'unknown';
                }
            }
        }
        setGridState(initialState);
        setRevealedClues(new Set());
        setAnimatingClueId(null);
        setTimeElapsed(0);
        setIsTimerRunning(false);
        setShowHint(false);
        setCurrentHintIndex(0);
        setHintsUsed(0);
        setIsCorrect(false);
        setScore(0);
        setAnimatingCells(new Set());
        setDeductionSteps([]);
        setCurrentDeductionStep(-1);
    };

    // Auto-fill based on elimination (if one true in row/col, others must be false)
    const autoEliminate = () => {
        setGridState(prev => {
            const newState = { ...prev };

            // For each primary entity
            for (const primary of primaryCategory.entities) {
                // For each secondary category
                for (const category of secondaryCategories) {
                    // Check if there's exactly one "true" in this row/category
                    let trueCount = 0;
                    let trueEntityId = '';

                    for (const entity of category.entities) {
                        const key = `${primary.id}-${entity.id}`;
                        if (newState[key] === 'true') {
                            trueCount++;
                            trueEntityId = entity.id;
                        }
                    }

                    // If exactly one true, mark others as false
                    if (trueCount === 1) {
                        for (const entity of category.entities) {
                            const key = `${primary.id}-${entity.id}`;
                            if (entity.id !== trueEntityId && newState[key] === 'unknown') {
                                newState[key] = 'false';
                            }
                        }

                        // Also mark same entity as false for other primaries
                        for (const otherPrimary of primaryCategory.entities) {
                            if (otherPrimary.id !== primary.id) {
                                const key = `${otherPrimary.id}-${trueEntityId}`;
                                if (newState[key] === 'unknown') {
                                    newState[key] = 'false';
                                }
                            }
                        }
                    }
                }
            }

            return newState;
        });
    };

    // Format time
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Count marked cells
    const markedCells = useMemo(() => {
        let trueCount = 0;
        let falseCount = 0;
        for (const state of Object.values(gridState)) {
            if (state === 'true') trueCount++;
            if (state === 'false') falseCount++;
        }
        return { trueCount, falseCount };
    }, [gridState]);

    return (
        <div className="min-h-screen pt-20 pb-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-xl bg-gradient-to-br from-rose-500/20 to-orange-500/20 border border-rose-500/30">
                                <Target className="w-6 h-6 text-rose-400" />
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
                        {puzzle.hints && puzzle.hints.length > 0 && gamePhase === 'playing' && (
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

                {/* Intro Phase */}
                {gamePhase === 'intro' && (
                    <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 text-center max-w-2xl mx-auto">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-500/20 to-orange-500/20 flex items-center justify-center">
                            <Users className="w-10 h-10 text-rose-400" />
                        </div>
                        <h2 className="font-display text-2xl font-bold mb-4">The Scenario</h2>
                        <p className="text-muted-foreground mb-6">{puzzle.scenario}</p>

                        <div className="flex flex-wrap justify-center gap-4 mb-8">
                            {puzzle.categories.map(cat => (
                                <div key={cat.id} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/30 border border-border/50">
                                    <span className="font-medium">{cat.name}:</span>
                                    <div className="flex gap-1">
                                        {cat.entities.map(e => (
                                            <span key={e.id} className="text-xl" title={e.name}>{e.emoji}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col items-center gap-4">
                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <BookOpen className="w-4 h-4 text-accent" />
                                    <span>{puzzle.clues.length} Clues</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span>{puzzle.timeLimit ? `${Math.floor(puzzle.timeLimit / 60)}min` : 'No limit'}</span>
                                </div>
                            </div>
                            <Button onClick={startGame} className="btn-game gap-2">
                                <Play className="w-5 h-5" />
                                Start Deduction
                            </Button>
                        </div>
                    </Card>
                )}

                {/* Playing/Checking Phase */}
                {(gamePhase === 'playing' || gamePhase === 'checking') && (
                    <div className="grid lg:grid-cols-[1fr_380px] gap-6">
                        {/* Main Grid */}
                        <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 overflow-auto">
                            {/* Instructions */}
                            <div className="flex items-center justify-between mb-4 p-3 rounded-xl bg-secondary/30 border border-border/50">
                                <div className="flex items-center gap-4 text-sm">
                                    <div className="flex items-center gap-1">
                                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                                        <span>= Match</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <XCircle className="w-4 h-4 text-red-400" />
                                        <span>= No Match</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MinusCircle className="w-4 h-4 text-muted-foreground/50" />
                                        <span>= Unknown</span>
                                    </div>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    Click cells to cycle states
                                </div>
                            </div>

                            {/* Grid Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr>
                                            <th className="p-2"></th>
                                            {secondaryCategories.map(cat => (
                                                cat.entities.map(entity => (
                                                    <th key={entity.id} className="p-2 text-center">
                                                        <div className="flex flex-col items-center gap-1">
                                                            <span className="text-2xl">{entity.emoji}</span>
                                                            <span className="text-xs text-muted-foreground">{entity.name}</span>
                                                        </div>
                                                    </th>
                                                ))
                                            ))}
                                        </tr>
                                        {/* Category headers */}
                                        <tr>
                                            <th className="p-1"></th>
                                            {secondaryCategories.map(cat => (
                                                <th
                                                    key={cat.id}
                                                    colSpan={cat.entities.length}
                                                    className="text-xs text-muted-foreground border-b border-border/50 pb-2"
                                                >
                                                    {cat.name}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {primaryCategory.entities.map(primary => (
                                            <tr key={primary.id}>
                                                <td className="p-2">
                                                    <div className="flex items-center gap-2 pr-4">
                                                        <span className="text-2xl">{primary.emoji}</span>
                                                        <span className="font-medium text-sm">{primary.name}</span>
                                                    </div>
                                                </td>
                                                {secondaryCategories.map(cat => (
                                                    cat.entities.map(entity => {
                                                        const cellKey = `${primary.id}-${entity.id}`;
                                                        return (
                                                            <td key={cellKey} className="p-1 text-center">
                                                                <GridCell
                                                                    state={gridState[cellKey] || 'unknown'}
                                                                    onClick={() => cycleCellState(cellKey)}
                                                                    isAnimating={animatingCells.has(cellKey)}
                                                                    disabled={gamePhase === 'checking'}
                                                                />
                                                            </td>
                                                        );
                                                    })
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-center gap-4 mt-6">
                                <Button
                                    variant="outline"
                                    onClick={autoEliminate}
                                    disabled={gamePhase === 'checking'}
                                    className="gap-2"
                                >
                                    <Sparkles className="w-4 h-4" />
                                    Auto-Eliminate
                                </Button>
                                <Button
                                    onClick={checkSolution}
                                    className="btn-game gap-2"
                                    disabled={gamePhase === 'checking' || markedCells.trueCount < primaryCategory.entities.length}
                                >
                                    {gamePhase === 'checking' ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Checking...
                                        </>
                                    ) : (
                                        <>
                                            <Check className="w-5 h-5" />
                                            Submit Solution
                                        </>
                                    )}
                                </Button>
                            </div>

                            {/* Progress */}
                            <div className="mt-4 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                                    {markedCells.trueCount} matches
                                </span>
                                <span className="flex items-center gap-1">
                                    <XCircle className="w-4 h-4 text-red-400" />
                                    {markedCells.falseCount} eliminated
                                </span>
                            </div>
                        </Card>

                        {/* Clues Panel */}
                        <div className="space-y-4">
                            <Card className="p-5 bg-card/50 backdrop-blur-sm border-border/50">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-display text-lg font-semibold flex items-center gap-2">
                                        <BookOpen className="w-5 h-5 text-accent" />
                                        Clues
                                    </h3>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={revealAllClues}
                                        disabled={revealedClues.size === puzzle.clues.length}
                                        className="text-xs"
                                    >
                                        <Eye className="w-3 h-3 mr-1" />
                                        Reveal All
                                    </Button>
                                </div>

                                <ScrollArea className="h-[400px] pr-4">
                                    <div className="space-y-3">
                                        {puzzle.clues.map((clue, idx) => (
                                            <ClueCard
                                                key={clue.id}
                                                clue={clue}
                                                index={idx}
                                                isRevealed={revealedClues.has(clue.id)}
                                                isAnimating={animatingClueId === clue.id}
                                                onReveal={() => revealClue(clue.id)}
                                            />
                                        ))}
                                    </div>
                                </ScrollArea>

                                <div className="mt-4 pt-4 border-t border-border/50">
                                    <Progress
                                        value={(revealedClues.size / puzzle.clues.length) * 100}
                                        className="h-2"
                                    />
                                    <p className="text-xs text-muted-foreground text-center mt-2">
                                        {revealedClues.size} / {puzzle.clues.length} clues revealed
                                    </p>
                                </div>
                            </Card>

                            {/* Legend */}
                            <Card className="p-4 bg-secondary/30 border-border/50">
                                <h4 className="font-medium text-sm mb-3">Clue Types</h4>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-green-400" />
                                        <span>Direct - Definite fact</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-red-400" />
                                        <span>Negative - Rules out</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-orange-400" />
                                        <span>Elimination - Multiple rules out</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-purple-400" />
                                        <span>Relative - Comparison</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                                        <span>Conditional - If-then</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-yellow-400" />
                                        <span>Misleading - Red herring</span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                )}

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
                                className="w-full max-w-lg"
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
                                        {isCorrect ? 'Case Solved!' : 'Not Quite Right'}
                                    </h2>

                                    <p className="text-muted-foreground mb-6">
                                        {isCorrect
                                            ? 'Your deduction was flawless! Every match is correct.'
                                            : 'Some matches are incorrect. Review the clues and try again!'}
                                    </p>

                                    {/* Show correct solution */}
                                    {!isCorrect && (
                                        <div className="mb-6 p-4 rounded-xl bg-secondary/30 text-left">
                                            <h4 className="font-medium mb-3 text-sm">Correct Solution:</h4>
                                            <div className="space-y-2 text-sm">
                                                {Object.entries(puzzle.solution).map(([primaryId, values]) => {
                                                    const primary = primaryCategory.entities.find(e => e.id === primaryId);
                                                    return (
                                                        <div key={primaryId} className="flex items-center gap-2">
                                                            <span>{primary?.emoji} {primary?.name}:</span>
                                                            <span className="text-muted-foreground">
                                                                {values.map(v => {
                                                                    for (const cat of secondaryCategories) {
                                                                        const entity = cat.entities.find(e => e.id === v);
                                                                        if (entity) return `${entity.emoji} ${entity.name}`;
                                                                    }
                                                                    return v;
                                                                }).join(', ')}
                                                            </span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-3 gap-4 mb-6">
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Time</p>
                                            <p className="font-mono font-bold">{formatTime(timeElapsed)}</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Clues Used</p>
                                            <p className="font-bold">{revealedClues.size}/{puzzle.clues.length}</p>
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
                                        {getNextDeductionPuzzle(puzzle.id) && (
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
