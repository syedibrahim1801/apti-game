import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Compass,
    Navigation,
    RotateCcw,
    Play,
    Pause,
    SkipForward,
    Check,
    X,
    ArrowUp,
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    Trophy,
    Clock,
    Lightbulb,
    Eye,
    Sparkles,
    ChevronRight,
    Home
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    DirectionPuzzle,
    Direction,
    MoveInstruction,
    getNextPuzzle
} from '@/data/directionPuzzles';
import { cn } from '@/lib/utils';

interface Position {
    x: number;
    y: number;
}

interface DirectionSensePuzzleProps {
    puzzle: DirectionPuzzle;
    onComplete?: (score: number, time: number) => void;
    onNextPuzzle?: () => void;
    onBackToMenu?: () => void;
}

// Direction utilities
const DIRECTIONS: Direction[] = ['N', 'E', 'S', 'W'];
const DIRECTION_ANGLES: Record<Direction, number> = { N: 0, E: 90, S: 180, W: 270 };
const DIRECTION_NAMES: Record<Direction, string> = { N: 'North', E: 'East', S: 'South', W: 'West' };
const DIRECTION_VECTORS: Record<Direction, { dx: number; dy: number }> = {
    N: { dx: 0, dy: -1 },
    E: { dx: 1, dy: 0 },
    S: { dx: 0, dy: 1 },
    W: { dx: -1, dy: 0 },
};

const turnRight = (dir: Direction): Direction => {
    const idx = DIRECTIONS.indexOf(dir);
    return DIRECTIONS[(idx + 1) % 4];
};

const turnLeft = (dir: Direction): Direction => {
    const idx = DIRECTIONS.indexOf(dir);
    return DIRECTIONS[(idx + 3) % 4];
};

const getOppositeDirection = (dir: Direction): Direction => {
    const idx = DIRECTIONS.indexOf(dir);
    return DIRECTIONS[(idx + 2) % 4];
};

const getRightDirection = (dir: Direction): Direction => turnRight(dir);
const getLeftDirection = (dir: Direction): Direction => turnLeft(dir);

export default function DirectionSensePuzzle({
    puzzle,
    onComplete,
    onNextPuzzle,
    onBackToMenu
}: DirectionSensePuzzleProps) {
    // Game state
    const [gamePhase, setGamePhase] = useState<'setup' | 'playing' | 'answering' | 'replay' | 'result'>('setup');
    const [currentMoveIndex, setCurrentMoveIndex] = useState(-1);
    const [revealedMoves, setRevealedMoves] = useState<number[]>([]);
    const [position, setPosition] = useState<Position>(puzzle.startPosition);
    const [direction, setDirection] = useState<Direction>(puzzle.startDirection);
    const [pathHistory, setPathHistory] = useState<Array<{ pos: Position; dir: Direction }>>([]);

    // Answer state
    const [selectedPosition, setSelectedPosition] = useState<Position | null>(null);
    const [selectedDirection, setSelectedDirection] = useState<Direction | null>(null);
    const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    // Animation state
    const [isAnimating, setIsAnimating] = useState(false);
    const [animatedPosition, setAnimatedPosition] = useState<Position>(puzzle.startPosition);
    const [animatedDirection, setAnimatedDirection] = useState<Direction>(puzzle.startDirection);
    const [currentAnimStep, setCurrentAnimStep] = useState(0);

    // Timer
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Hints
    const [showHint, setShowHint] = useState(false);
    const [hintsUsed, setHintsUsed] = useState(0);

    // Score
    const [score, setScore] = useState(0);

    // Calculate final position after all moves
    const calculateFinalState = useCallback(() => {
        let pos = { ...puzzle.startPosition };
        let dir = puzzle.startDirection;
        const history: Array<{ pos: Position; dir: Direction }> = [{ pos: { ...pos }, dir }];

        for (const move of puzzle.moves) {
            switch (move.type) {
                case 'forward': {
                    const vec = DIRECTION_VECTORS[dir];
                    const steps = move.steps || 1;
                    for (let i = 0; i < steps; i++) {
                        pos = { x: pos.x + vec.dx, y: pos.y + vec.dy };
                        history.push({ pos: { ...pos }, dir });
                    }
                    break;
                }
                case 'backward': {
                    const oppDir = getOppositeDirection(dir);
                    const vec = DIRECTION_VECTORS[oppDir];
                    const steps = move.steps || 1;
                    for (let i = 0; i < steps; i++) {
                        pos = { x: pos.x + vec.dx, y: pos.y + vec.dy };
                        history.push({ pos: { ...pos }, dir });
                    }
                    break;
                }
                case 'turn-right':
                    dir = turnRight(dir);
                    history.push({ pos: { ...pos }, dir });
                    break;
                case 'turn-left':
                    dir = turnLeft(dir);
                    history.push({ pos: { ...pos }, dir });
                    break;
                case 'move-right': {
                    const rightDir = getRightDirection(dir);
                    const vec = DIRECTION_VECTORS[rightDir];
                    pos = { x: pos.x + vec.dx, y: pos.y + vec.dy };
                    history.push({ pos: { ...pos }, dir });
                    break;
                }
                case 'move-left': {
                    const leftDir = getLeftDirection(dir);
                    const vec = DIRECTION_VECTORS[leftDir];
                    pos = { x: pos.x + vec.dx, y: pos.y + vec.dy };
                    history.push({ pos: { ...pos }, dir });
                    break;
                }
            }
        }

        return { finalPosition: pos, finalDirection: dir, history };
    }, [puzzle]);

    const { finalPosition, finalDirection, history } = calculateFinalState();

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
        setCurrentMoveIndex(0);
        setRevealedMoves([0]);
    };

    // Reveal next move
    const revealNextMove = () => {
        if (currentMoveIndex < puzzle.moves.length - 1) {
            const nextIndex = currentMoveIndex + 1;
            setCurrentMoveIndex(nextIndex);
            setRevealedMoves(prev => [...prev, nextIndex]);
        } else {
            // All moves revealed, proceed to answering
            setGamePhase('answering');
        }
    };

    // Submit answer
    const submitAnswer = () => {
        setIsTimerRunning(false);
        setIsAnswerSubmitted(true);

        let correct = true;

        if (puzzle.questionType === 'final-position' || puzzle.questionType === 'both') {
            if (!selectedPosition ||
                selectedPosition.x !== finalPosition.x ||
                selectedPosition.y !== finalPosition.y) {
                correct = false;
            }
        }

        if (puzzle.questionType === 'final-direction' || puzzle.questionType === 'both') {
            if (!selectedDirection || selectedDirection !== finalDirection) {
                correct = false;
            }
        }

        setIsCorrect(correct);

        // Calculate score
        let calculatedScore = 0;
        if (correct) {
            const baseScore = puzzle.difficulty === 'easy' ? 100 : puzzle.difficulty === 'medium' ? 200 : 300;
            const timeBonus = Math.max(0, (puzzle.timeLimit || 120) - timeElapsed);
            const hintPenalty = hintsUsed * 20;
            calculatedScore = Math.max(0, baseScore + timeBonus - hintPenalty);
        }
        setScore(calculatedScore);

        // Start replay
        setGamePhase('replay');
        playReplayAnimation();
    };

    // Replay animation
    const playReplayAnimation = async () => {
        setIsAnimating(true);
        setAnimatedPosition(puzzle.startPosition);
        setAnimatedDirection(puzzle.startDirection);
        setCurrentAnimStep(0);

        for (let i = 0; i < history.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 500));
            setAnimatedPosition(history[i].pos);
            setAnimatedDirection(history[i].dir);
            setCurrentAnimStep(i);
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsAnimating(false);
        setGamePhase('result');

        if (onComplete) {
            onComplete(score, timeElapsed);
        }
    };

    // Reset puzzle
    const resetPuzzle = () => {
        setGamePhase('setup');
        setCurrentMoveIndex(-1);
        setRevealedMoves([]);
        setPosition(puzzle.startPosition);
        setDirection(puzzle.startDirection);
        setPathHistory([]);
        setSelectedPosition(null);
        setSelectedDirection(null);
        setIsAnswerSubmitted(false);
        setIsCorrect(false);
        setTimeElapsed(0);
        setIsTimerRunning(false);
        setShowHint(false);
        setHintsUsed(0);
        setScore(0);
        setAnimatedPosition(puzzle.startPosition);
        setAnimatedDirection(puzzle.startDirection);
        setCurrentAnimStep(0);
    };

    // Use hint
    const useHint = () => {
        if (puzzle.hints && hintsUsed < puzzle.hints.length) {
            setShowHint(true);
            setHintsUsed(prev => prev + 1);
        }
    };

    // Format time
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Get grid cell size
    const getCellSize = () => {
        const baseSize = 50;
        if (puzzle.gridSize > 9) return 40;
        if (puzzle.gridSize > 7) return 45;
        return baseSize;
    };

    const cellSize = getCellSize();
    const gridPixelSize = puzzle.gridSize * cellSize;

    return (
        <div className="min-h-screen pt-20 pb-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30">
                                <Compass className="w-6 h-6 text-emerald-400" />
                            </div>
                            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                                {puzzle.title}
                            </h1>
                            <Badge
                                variant="outline"
                                className={cn(
                                    "capitalize",
                                    puzzle.difficulty === 'easy' && "border-green-500/50 text-green-400",
                                    puzzle.difficulty === 'medium' && "border-yellow-500/50 text-yellow-400",
                                    puzzle.difficulty === 'hard' && "border-red-500/50 text-red-400"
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
                                "font-mono text-lg font-semibold",
                                puzzle.timeLimit && timeElapsed > puzzle.timeLimit * 0.8 ? "text-red-400" : "text-foreground"
                            )}>
                                {formatTime(timeElapsed)}
                            </span>
                            {puzzle.timeLimit && (
                                <span className="text-muted-foreground text-sm">/ {formatTime(puzzle.timeLimit)}</span>
                            )}
                        </div>

                        {/* Hint Button */}
                        {puzzle.hints && puzzle.hints.length > 0 && gamePhase !== 'result' && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={useHint}
                                disabled={hintsUsed >= puzzle.hints.length || gamePhase === 'setup'}
                                className="gap-2"
                            >
                                <Lightbulb className="w-4 h-4" />
                                Hint ({puzzle.hints.length - hintsUsed})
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
                                        <p className="font-medium text-yellow-400 mb-1">Hint {hintsUsed}</p>
                                        <p className="text-foreground">{puzzle.hints[hintsUsed - 1]}</p>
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

                <div className="grid lg:grid-cols-[1fr_350px] gap-6">
                    {/* Main Grid Area */}
                    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                        {/* Compass Rose */}
                        <div className="flex justify-center mb-4">
                            <div className="relative w-20 h-20">
                                <div className="absolute inset-0 rounded-full bg-secondary/50 border border-border/50" />
                                <div className="absolute top-1 left-1/2 -translate-x-1/2 text-xs font-bold text-red-400">N</div>
                                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs font-bold text-muted-foreground">S</div>
                                <div className="absolute left-1 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">W</div>
                                <div className="absolute right-1 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">E</div>
                                <Navigation
                                    className="absolute top-1/2 left-1/2 w-8 h-8 text-accent transition-transform duration-500"
                                    style={{
                                        transform: `translate(-50%, -50%) rotate(${gamePhase === 'replay'
                                                ? DIRECTION_ANGLES[animatedDirection]
                                                : DIRECTION_ANGLES[puzzle.startDirection]
                                            }deg)`
                                    }}
                                />
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="flex justify-center">
                            <div
                                className="relative grid-pattern rounded-2xl p-4 bg-secondary/20 border border-border/50"
                                style={{
                                    width: gridPixelSize + 32,
                                    height: gridPixelSize + 32
                                }}
                            >
                                {/* Grid Lines */}
                                <div
                                    className="relative"
                                    style={{ width: gridPixelSize, height: gridPixelSize }}
                                >
                                    {/* Grid Cells */}
                                    {Array.from({ length: puzzle.gridSize }).map((_, y) => (
                                        Array.from({ length: puzzle.gridSize }).map((_, x) => {
                                            const isStart = x === puzzle.startPosition.x && y === puzzle.startPosition.y;
                                            const isFinal = x === finalPosition.x && y === finalPosition.y;
                                            const isSelected = selectedPosition?.x === x && selectedPosition?.y === y;
                                            const isAnimatedPos = gamePhase === 'replay' &&
                                                x === animatedPosition.x && y === animatedPosition.y;
                                            const isInPath = gamePhase === 'replay' &&
                                                history.slice(0, currentAnimStep + 1).some(h => h.pos.x === x && h.pos.y === y);

                                            return (
                                                <div
                                                    key={`${x}-${y}`}
                                                    className={cn(
                                                        "absolute border border-border/30 rounded-md transition-all duration-300 cursor-pointer hover:bg-accent/10",
                                                        isStart && "bg-blue-500/20 border-blue-500/50",
                                                        isInPath && !isStart && "bg-accent/10",
                                                        isSelected && "ring-2 ring-accent bg-accent/20",
                                                        gamePhase === 'result' && isFinal && isCorrect && "bg-green-500/30 border-green-500/50",
                                                        gamePhase === 'result' && isFinal && !isCorrect && "bg-red-500/30 border-red-500/50"
                                                    )}
                                                    style={{
                                                        left: x * cellSize,
                                                        top: y * cellSize,
                                                        width: cellSize,
                                                        height: cellSize
                                                    }}
                                                    onClick={() => {
                                                        if (gamePhase === 'answering' &&
                                                            (puzzle.questionType === 'final-position' || puzzle.questionType === 'both')) {
                                                            setSelectedPosition({ x, y });
                                                        }
                                                    }}
                                                >
                                                    {/* Coordinate labels on edges */}
                                                    {y === 0 && (
                                                        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">
                                                            {x}
                                                        </span>
                                                    )}
                                                    {x === 0 && (
                                                        <span className="absolute -left-5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                                                            {y}
                                                        </span>
                                                    )}

                                                    {/* Start marker */}
                                                    {isStart && gamePhase !== 'replay' && (
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <div
                                                                className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg"
                                                            >
                                                                <ArrowUp
                                                                    className="w-5 h-5 text-white transition-transform duration-300"
                                                                    style={{ transform: `rotate(${DIRECTION_ANGLES[puzzle.startDirection]}deg)` }}
                                                                />
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Animated character during replay */}
                                                    {isAnimatedPos && gamePhase === 'replay' && (
                                                        <motion.div
                                                            className="absolute inset-0 flex items-center justify-center z-10"
                                                            initial={{ scale: 0.8 }}
                                                            animate={{ scale: 1 }}
                                                            transition={{ type: 'spring', stiffness: 300 }}
                                                        >
                                                            <div
                                                                className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center shadow-xl ring-4 ring-accent/30"
                                                            >
                                                                <ArrowUp
                                                                    className="w-6 h-6 text-white transition-transform duration-300"
                                                                    style={{ transform: `rotate(${DIRECTION_ANGLES[animatedDirection]}deg)` }}
                                                                />
                                                            </div>
                                                        </motion.div>
                                                    )}

                                                    {/* Selected position marker */}
                                                    {isSelected && gamePhase === 'answering' && (
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <div className="w-8 h-8 rounded-full bg-accent/50 border-2 border-accent flex items-center justify-center animate-pulse">
                                                                <Check className="w-4 h-4 text-white" />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })
                                    ))}

                                    {/* Path trail during replay */}
                                    {gamePhase === 'replay' && history.slice(0, currentAnimStep).map((step, idx) => {
                                        if (idx === 0) return null;
                                        const prevStep = history[idx - 1];
                                        const dx = step.pos.x - prevStep.pos.x;
                                        const dy = step.pos.y - prevStep.pos.y;

                                        if (dx === 0 && dy === 0) return null; // Turn, no movement

                                        return (
                                            <motion.div
                                                key={`path-${idx}`}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="absolute bg-accent/40 rounded-full"
                                                style={{
                                                    left: Math.min(step.pos.x, prevStep.pos.x) * cellSize + cellSize / 2 - 3,
                                                    top: Math.min(step.pos.y, prevStep.pos.y) * cellSize + cellSize / 2 - 3,
                                                    width: dx !== 0 ? Math.abs(dx) * cellSize + 6 : 6,
                                                    height: dy !== 0 ? Math.abs(dy) * cellSize + 6 : 6,
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Direction Selection (for final-direction questions) */}
                        {gamePhase === 'answering' && (puzzle.questionType === 'final-direction' || puzzle.questionType === 'both') && (
                            <div className="mt-6">
                                <p className="text-center text-muted-foreground mb-4">
                                    Select the final facing direction:
                                </p>
                                <div className="flex justify-center gap-3">
                                    {DIRECTIONS.map(dir => (
                                        <Button
                                            key={dir}
                                            variant={selectedDirection === dir ? "default" : "outline"}
                                            className={cn(
                                                "w-16 h-16 flex-col gap-1",
                                                selectedDirection === dir && "bg-accent hover:bg-accent/90"
                                            )}
                                            onClick={() => setSelectedDirection(dir)}
                                        >
                                            <ArrowUp
                                                className="w-6 h-6"
                                                style={{ transform: `rotate(${DIRECTION_ANGLES[dir]}deg)` }}
                                            />
                                            <span className="text-xs">{DIRECTION_NAMES[dir]}</span>
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex justify-center gap-4 mt-6">
                            {gamePhase === 'setup' && (
                                <Button onClick={startGame} className="btn-game gap-2">
                                    <Play className="w-5 h-5" />
                                    Start Puzzle
                                </Button>
                            )}

                            {gamePhase === 'playing' && (
                                <Button onClick={revealNextMove} className="btn-game gap-2">
                                    <ChevronRight className="w-5 h-5" />
                                    {currentMoveIndex < puzzle.moves.length - 1 ? 'Next Move' : 'Ready to Answer'}
                                </Button>
                            )}

                            {gamePhase === 'answering' && (
                                <Button
                                    onClick={submitAnswer}
                                    className="btn-game gap-2"
                                    disabled={
                                        (puzzle.questionType === 'final-position' && !selectedPosition) ||
                                        (puzzle.questionType === 'final-direction' && !selectedDirection) ||
                                        (puzzle.questionType === 'both' && (!selectedPosition || !selectedDirection))
                                    }
                                >
                                    <Check className="w-5 h-5" />
                                    Submit Answer
                                </Button>
                            )}

                            {gamePhase === 'replay' && isAnimating && (
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                                    <span>Replaying movement...</span>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Side Panel */}
                    <div className="space-y-4">
                        {/* Instructions / Move Cards */}
                        <Card className="p-5 bg-card/50 backdrop-blur-sm border-border/50">
                            <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                                <Navigation className="w-5 h-5 text-accent" />
                                Movement Instructions
                            </h3>

                            {gamePhase === 'setup' && (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
                                        <Play className="w-8 h-8 text-muted-foreground" />
                                    </div>
                                    <p className="text-muted-foreground">
                                        Press "Start Puzzle" to reveal movement instructions one by one.
                                    </p>
                                </div>
                            )}

                            <div className="space-y-3">
                                <AnimatePresence>
                                    {puzzle.moves.map((move, idx) => (
                                        <motion.div
                                            key={move.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{
                                                opacity: revealedMoves.includes(idx) ? 1 : 0.3,
                                                x: 0
                                            }}
                                            transition={{ delay: 0.1 * idx }}
                                            className={cn(
                                                "flex items-center gap-3 p-3 rounded-xl border transition-all",
                                                revealedMoves.includes(idx)
                                                    ? "bg-secondary/50 border-border/50"
                                                    : "bg-secondary/20 border-transparent",
                                                currentMoveIndex === idx && gamePhase === 'playing' && "ring-2 ring-accent",
                                                gamePhase === 'replay' && currentAnimStep >= idx && "bg-accent/20 border-accent/30"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-10 h-10 rounded-lg flex items-center justify-center text-xl",
                                                revealedMoves.includes(idx) ? "bg-accent/20" : "bg-secondary/50"
                                            )}>
                                                {revealedMoves.includes(idx) ? move.icon : '?'}
                                            </div>
                                            <div className="flex-1">
                                                <p className={cn(
                                                    "font-medium",
                                                    !revealedMoves.includes(idx) && "text-muted-foreground"
                                                )}>
                                                    {revealedMoves.includes(idx) ? move.label : 'Hidden instruction'}
                                                </p>
                                                <p className="text-xs text-muted-foreground capitalize">
                                                    {revealedMoves.includes(idx) ? move.type.replace('-', ' ') : '???'}
                                                </p>
                                            </div>
                                            {revealedMoves.includes(idx) && (
                                                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                                                    <Check className="w-4 h-4 text-green-400" />
                                                </div>
                                            )}
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {gamePhase !== 'setup' && (
                                <div className="mt-4">
                                    <Progress
                                        value={(revealedMoves.length / puzzle.moves.length) * 100}
                                        className="h-2"
                                    />
                                    <p className="text-xs text-muted-foreground mt-2 text-center">
                                        {revealedMoves.length} / {puzzle.moves.length} moves revealed
                                    </p>
                                </div>
                            )}
                        </Card>

                        {/* Starting Info */}
                        <Card className="p-4 bg-blue-500/10 border-blue-500/30">
                            <h4 className="font-medium text-blue-400 mb-2 flex items-center gap-2">
                                <Eye className="w-4 h-4" />
                                Starting Position
                            </h4>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <span className="text-muted-foreground">Position:</span>
                                    <span className="ml-2 font-mono">({puzzle.startPosition.x}, {puzzle.startPosition.y})</span>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">Facing:</span>
                                    <span className="ml-2 font-semibold text-blue-400">{DIRECTION_NAMES[puzzle.startDirection]}</span>
                                </div>
                            </div>
                        </Card>

                        {/* Answer Requirements */}
                        {gamePhase === 'answering' && (
                            <Card className="p-4 bg-accent/10 border-accent/30">
                                <h4 className="font-medium text-accent mb-2 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" />
                                    What to Find
                                </h4>
                                <ul className="space-y-2 text-sm">
                                    {(puzzle.questionType === 'final-position' || puzzle.questionType === 'both') && (
                                        <li className="flex items-center gap-2">
                                            <div className={cn(
                                                "w-5 h-5 rounded-full flex items-center justify-center",
                                                selectedPosition ? "bg-green-500/20" : "bg-secondary/50"
                                            )}>
                                                {selectedPosition ? <Check className="w-3 h-3 text-green-400" /> : null}
                                            </div>
                                            <span>Click the final position on the grid</span>
                                        </li>
                                    )}
                                    {(puzzle.questionType === 'final-direction' || puzzle.questionType === 'both') && (
                                        <li className="flex items-center gap-2">
                                            <div className={cn(
                                                "w-5 h-5 rounded-full flex items-center justify-center",
                                                selectedDirection ? "bg-green-500/20" : "bg-secondary/50"
                                            )}>
                                                {selectedDirection ? <Check className="w-3 h-3 text-green-400" /> : null}
                                            </div>
                                            <span>Select the final facing direction</span>
                                        </li>
                                    )}
                                </ul>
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
                                    "p-8 text-center border-2",
                                    isCorrect ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10"
                                )}>
                                    <div className={cn(
                                        "w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center",
                                        isCorrect ? "bg-green-500/20" : "bg-red-500/20"
                                    )}>
                                        {isCorrect ? (
                                            <Trophy className="w-10 h-10 text-green-400" />
                                        ) : (
                                            <X className="w-10 h-10 text-red-400" />
                                        )}
                                    </div>

                                    <h2 className={cn(
                                        "font-display text-2xl font-bold mb-2",
                                        isCorrect ? "text-green-400" : "text-red-400"
                                    )}>
                                        {isCorrect ? 'Excellent!' : 'Not Quite Right'}
                                    </h2>

                                    <p className="text-muted-foreground mb-6">
                                        {isCorrect
                                            ? 'You successfully traced the path and found the correct answer!'
                                            : 'The path animation shows where the character actually ends up.'}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Final Position</p>
                                            <p className="font-mono font-bold">({finalPosition.x}, {finalPosition.y})</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Final Direction</p>
                                            <p className="font-bold">{DIRECTION_NAMES[finalDirection]}</p>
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
                                        {getNextPuzzle(puzzle.id) && (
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
