import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import {
    Lock,
    Unlock,
    RotateCcw,
    Play,
    Check,
    X,
    Trophy,
    Clock,
    Lightbulb,
    Eye,
    Sparkles,
    ChevronRight,
    Home,
    ArrowRight,
    Shuffle,
    Layers,
    Zap,
    BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    CodingPuzzle,
    AnswerOption,
    getNextCodingPuzzle,
    getSymbolMap,
    getReverseSymbolMap
} from '@/data/codingPuzzles';
import { cn } from '@/lib/utils';

interface CodingDecodingPuzzleProps {
    puzzle: CodingPuzzle;
    onComplete?: (score: number, time: number) => void;
    onNextPuzzle?: () => void;
    onBackToMenu?: () => void;
}

interface Tile {
    id: string;
    value: string;
    originalIndex: number;
    color?: string;
    isSymbol?: boolean;
}

// Tile component for draggable letters
const LetterTile = ({
    tile,
    isActive,
    isHighlighted,
    onClick,
    size = 'normal'
}: {
    tile: Tile;
    isActive?: boolean;
    isHighlighted?: boolean;
    onClick?: () => void;
    size?: 'small' | 'normal' | 'large';
}) => {
    const sizeClasses = {
        small: 'w-10 h-10 text-lg',
        normal: 'w-14 h-14 text-2xl',
        large: 'w-16 h-16 text-3xl'
    };

    return (
        <motion.div
            layout
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                sizeClasses[size],
                'relative flex items-center justify-center rounded-xl font-bold cursor-pointer select-none',
                'transition-all duration-200 shadow-lg',
                tile.isSymbol
                    ? 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-2 border-purple-400/50 text-purple-300'
                    : 'bg-gradient-to-br from-secondary to-secondary/80 border-2 border-border/50 text-foreground',
                isActive && 'ring-2 ring-accent ring-offset-2 ring-offset-background',
                isHighlighted && 'bg-gradient-to-br from-accent/30 to-cyan-500/30 border-accent/50'
            )}
            style={tile.color ? { borderColor: tile.color, boxShadow: `0 0 20px ${tile.color}30` } : {}}
        >
            <span className={tile.isSymbol ? 'text-2xl' : ''}>{tile.value}</span>
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-muted text-[10px] flex items-center justify-center text-muted-foreground">
                {tile.originalIndex + 1}
            </span>
        </motion.div>
    );
};

// Answer option card
const AnswerCard = ({
    option,
    isSelected,
    isRevealed,
    onClick,
    disabled
}: {
    option: AnswerOption;
    isSelected: boolean;
    isRevealed: boolean;
    onClick: () => void;
    disabled: boolean;
}) => {
    const getCardStyle = () => {
        if (!isRevealed) {
            return isSelected
                ? 'border-accent bg-accent/20'
                : 'border-border/50 bg-secondary/30 hover:border-accent/50 hover:bg-secondary/50';
        }
        if (option.isCorrect) {
            return 'border-green-500 bg-green-500/20';
        }
        if (isSelected && !option.isCorrect) {
            return 'border-red-500 bg-red-500/20';
        }
        return 'border-border/30 bg-secondary/20 opacity-50';
    };

    return (
        <motion.button
            whileHover={!disabled ? { scale: 1.02 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            onClick={onClick}
            disabled={disabled}
            className={cn(
                'w-full p-4 rounded-xl border-2 transition-all duration-200 text-left',
                getCardStyle(),
                disabled && 'cursor-not-allowed'
            )}
        >
            <div className="flex items-center gap-3">
                <div className="flex gap-1">
                    {option.value.split('').map((char, idx) => (
                        <span
                            key={idx}
                            className={cn(
                                'w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm',
                                'bg-secondary/50 border border-border/50'
                            )}
                        >
                            {char}
                        </span>
                    ))}
                </div>
                {isRevealed && (
                    <div className="ml-auto">
                        {option.isCorrect ? (
                            <Check className="w-6 h-6 text-green-400" />
                        ) : isSelected ? (
                            <X className="w-6 h-6 text-red-400" />
                        ) : null}
                    </div>
                )}
            </div>
            {isRevealed && !option.isCorrect && option.explanation && (
                <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-xs text-muted-foreground mt-2 pl-1"
                >
                    {option.explanation}
                </motion.p>
            )}
        </motion.button>
    );
};

export default function CodingDecodingPuzzle({
    puzzle,
    onComplete,
    onNextPuzzle,
    onBackToMenu
}: CodingDecodingPuzzleProps) {
    // Game state
    const [gamePhase, setGamePhase] = useState<'intro' | 'explore' | 'challenge' | 'result'>('intro');
    const [currentExampleIndex, setCurrentExampleIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    // Tile manipulation state
    const [inputTiles, setInputTiles] = useState<Tile[]>([]);
    const [workspaceTiles, setWorkspaceTiles] = useState<Tile[]>([]);
    const [selectedTileId, setSelectedTileId] = useState<string | null>(null);

    // Timer
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Hints
    const [showHint, setShowHint] = useState(false);
    const [currentHintIndex, setCurrentHintIndex] = useState(0);
    const [hintsUsed, setHintsUsed] = useState(0);

    // Animation state
    const [isAnimating, setIsAnimating] = useState(false);
    const [animationStep, setAnimationStep] = useState(0);

    // Score
    const [score, setScore] = useState(0);

    // Symbol reference visibility
    const [showSymbolRef, setShowSymbolRef] = useState(false);

    // Initialize tiles from puzzle
    const createTilesFromString = useCallback((str: string, colorCues?: Record<string, string>): Tile[] => {
        const symbolMap = getSymbolMap();
        return str.split('').map((char, index) => ({
            id: `tile-${index}-${Date.now()}`,
            value: char,
            originalIndex: index,
            color: colorCues?.[char.toUpperCase()],
            isSymbol: Object.values(symbolMap).includes(char)
        }));
    }, []);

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

    // Start exploring examples
    const startExploring = () => {
        setGamePhase('explore');
        setIsTimerRunning(true);
        loadExample(0);
    };

    // Load example
    const loadExample = (index: number) => {
        const example = puzzle.examples[index];
        if (example) {
            setInputTiles(createTilesFromString(example.input, puzzle.colorCues));
            setWorkspaceTiles([]);
            setCurrentExampleIndex(index);
        }
    };

    // Move to challenge phase
    const startChallenge = () => {
        setGamePhase('challenge');
        setInputTiles(createTilesFromString(puzzle.challenge.input, puzzle.colorCues));
        setWorkspaceTiles([]);
        setSelectedAnswer(null);
    };

    // Handle tile click
    const handleTileClick = (tile: Tile, source: 'input' | 'workspace') => {
        if (selectedTileId === tile.id) {
            setSelectedTileId(null);
        } else {
            setSelectedTileId(tile.id);
        }
    };

    // Move tile to workspace
    const moveToWorkspace = () => {
        if (!selectedTileId) return;
        const tile = inputTiles.find(t => t.id === selectedTileId);
        if (tile) {
            setInputTiles(prev => prev.filter(t => t.id !== selectedTileId));
            setWorkspaceTiles(prev => [...prev, tile]);
            setSelectedTileId(null);
        }
    };

    // Move tile back to input
    const moveToInput = () => {
        if (!selectedTileId) return;
        const tile = workspaceTiles.find(t => t.id === selectedTileId);
        if (tile) {
            setWorkspaceTiles(prev => prev.filter(t => t.id !== selectedTileId));
            setInputTiles(prev => {
                const newTiles = [...prev, tile];
                return newTiles.sort((a, b) => a.originalIndex - b.originalIndex);
            });
            setSelectedTileId(null);
        }
    };

    // Shuffle workspace tiles
    const shuffleWorkspace = () => {
        setWorkspaceTiles(prev => {
            const shuffled = [...prev];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        });
    };

    // Reset tiles
    const resetTiles = () => {
        if (gamePhase === 'explore') {
            loadExample(currentExampleIndex);
        } else {
            setInputTiles(createTilesFromString(puzzle.challenge.input, puzzle.colorCues));
            setWorkspaceTiles([]);
        }
        setSelectedTileId(null);
    };

    // Submit answer
    const submitAnswer = () => {
        if (!selectedAnswer) return;
        setIsTimerRunning(false);
        setIsAnswerRevealed(true);

        const correctOption = puzzle.answerOptions.find(o => o.isCorrect);
        const correct = selectedAnswer === correctOption?.id;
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

        // Start animation after delay
        setTimeout(() => {
            playEncodingAnimation();
        }, 1500);
    };

    // Play encoding animation
    const playEncodingAnimation = async () => {
        setIsAnimating(true);
        setAnimationStep(0);

        for (let i = 0; i < puzzle.encodingRules.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            setAnimationStep(i + 1);
        }

        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsAnimating(false);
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
        setCurrentExampleIndex(0);
        setSelectedAnswer(null);
        setIsAnswerRevealed(false);
        setIsCorrect(false);
        setInputTiles([]);
        setWorkspaceTiles([]);
        setSelectedTileId(null);
        setTimeElapsed(0);
        setIsTimerRunning(false);
        setShowHint(false);
        setCurrentHintIndex(0);
        setHintsUsed(0);
        setScore(0);
        setIsAnimating(false);
        setAnimationStep(0);
    };

    // Format time
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Get symbol map for reference
    const symbolMap = getSymbolMap();
    const hasSymbols = puzzle.encodingRules.some(r => r.type === 'symbol-replace');

    return (
        <div className="min-h-screen pt-20 pb-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30">
                                <Lock className="w-6 h-6 text-amber-400" />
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
                        {puzzle.hints && puzzle.hints.length > 0 && gamePhase !== 'result' && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={useHint}
                                disabled={currentHintIndex >= puzzle.hints.length || gamePhase === 'intro'}
                                className="gap-2"
                            >
                                <Lightbulb className="w-4 h-4" />
                                Hint ({puzzle.hints.length - currentHintIndex})
                            </Button>
                        )}

                        {/* Symbol Reference */}
                        {hasSymbols && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowSymbolRef(!showSymbolRef)}
                                className="gap-2"
                            >
                                <BookOpen className="w-4 h-4" />
                                Symbols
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

                {/* Symbol Reference Panel */}
                <AnimatePresence>
                    {showSymbolRef && hasSymbols && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-4 overflow-hidden"
                        >
                            <Card className="p-4 bg-purple-500/10 border-purple-500/30">
                                <h4 className="font-medium text-purple-400 mb-3 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" />
                                    Symbol Reference
                                </h4>
                                <div className="grid grid-cols-13 gap-2">
                                    {Object.entries(symbolMap).slice(0, 26).map(([letter, symbol]) => (
                                        <div key={letter} className="flex flex-col items-center gap-1">
                                            <span className="text-xs text-muted-foreground">{letter}</span>
                                            <span className="text-lg">{symbol}</span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="grid lg:grid-cols-[1fr_350px] gap-6">
                    {/* Main Content Area */}
                    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                        {/* Intro Phase */}
                        {gamePhase === 'intro' && (
                            <div className="text-center py-12">
                                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                                    <Lock className="w-12 h-12 text-amber-400" />
                                </div>
                                <h2 className="font-display text-2xl font-bold mb-4">Ready to Crack the Code?</h2>
                                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                                    Study the examples, discover the encoding pattern, then apply your knowledge to decode the challenge!
                                </p>
                                <div className="flex flex-col gap-4 items-center">
                                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <Eye className="w-4 h-4 text-accent" />
                                            <span>{puzzle.examples.length} Examples</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Layers className="w-4 h-4 text-primary" />
                                            <span>{puzzle.encodingRules.length} Rule{puzzle.encodingRules.length > 1 ? 's' : ''}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Zap className="w-4 h-4 text-yellow-400" />
                                            <span>{puzzle.difficulty}</span>
                                        </div>
                                    </div>
                                    <Button onClick={startExploring} className="btn-game gap-2">
                                        <Play className="w-5 h-5" />
                                        Start Exploring
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Explore Phase */}
                        {gamePhase === 'explore' && (
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-display text-lg font-semibold flex items-center gap-2">
                                        <Eye className="w-5 h-5 text-accent" />
                                        Example {currentExampleIndex + 1} of {puzzle.examples.length}
                                    </h3>
                                    <div className="flex gap-2">
                                        {puzzle.examples.map((_, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => loadExample(idx)}
                                                className={cn(
                                                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all',
                                                    idx === currentExampleIndex
                                                        ? 'bg-accent text-accent-foreground'
                                                        : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
                                                )}
                                            >
                                                {idx + 1}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Input → Output Display */}
                                <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                                    <div className="flex-1">
                                        <p className="text-sm text-muted-foreground mb-2 text-center">Input</p>
                                        <div className="flex justify-center gap-2 p-4 rounded-xl bg-secondary/30 border border-border/50">
                                            {puzzle.examples[currentExampleIndex].input.split('').map((char, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border-2 border-blue-400/50 flex items-center justify-center text-xl font-bold"
                                                >
                                                    {char}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    <ArrowRight className="w-8 h-8 text-accent hidden md:block" />
                                    <div className="md:hidden">⬇️</div>

                                    <div className="flex-1">
                                        <p className="text-sm text-muted-foreground mb-2 text-center">Output</p>
                                        <div className="flex justify-center gap-2 p-4 rounded-xl bg-secondary/30 border border-border/50">
                                            {puzzle.examples[currentExampleIndex].output.split('').map((char, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ delay: 0.5 + idx * 0.1 }}
                                                    className={cn(
                                                        'w-12 h-12 rounded-lg border-2 flex items-center justify-center text-xl font-bold',
                                                        Object.values(symbolMap).includes(char)
                                                            ? 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-purple-400/50'
                                                            : 'bg-gradient-to-br from-green-500/30 to-emerald-500/30 border-green-400/50'
                                                    )}
                                                >
                                                    {char}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Hint for example */}
                                {puzzle.examples[currentExampleIndex].hint && (
                                    <div className="text-center mb-6">
                                        <p className="text-sm text-muted-foreground italic">
                                            💡 {puzzle.examples[currentExampleIndex].hint}
                                        </p>
                                    </div>
                                )}

                                {/* Interactive Workspace */}
                                <div className="border-t border-border/50 pt-6">
                                    <h4 className="text-sm font-medium text-muted-foreground mb-4 text-center">
                                        🧪 Experiment with the tiles - drag, rearrange, and discover the pattern!
                                    </h4>

                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div className="p-4 rounded-xl bg-secondary/20 border border-dashed border-border/50 min-h-[80px]">
                                            <p className="text-xs text-muted-foreground mb-2">Input Tiles</p>
                                            <div className="flex flex-wrap gap-2">
                                                <AnimatePresence>
                                                    {inputTiles.map(tile => (
                                                        <LetterTile
                                                            key={tile.id}
                                                            tile={tile}
                                                            isActive={selectedTileId === tile.id}
                                                            onClick={() => handleTileClick(tile, 'input')}
                                                            size="small"
                                                        />
                                                    ))}
                                                </AnimatePresence>
                                            </div>
                                        </div>

                                        <div className="p-4 rounded-xl bg-accent/10 border border-dashed border-accent/30 min-h-[80px]">
                                            <p className="text-xs text-muted-foreground mb-2">Workspace</p>
                                            <div className="flex flex-wrap gap-2">
                                                <AnimatePresence>
                                                    {workspaceTiles.map(tile => (
                                                        <LetterTile
                                                            key={tile.id}
                                                            tile={tile}
                                                            isActive={selectedTileId === tile.id}
                                                            onClick={() => handleTileClick(tile, 'workspace')}
                                                            size="small"
                                                        />
                                                    ))}
                                                </AnimatePresence>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-center gap-3">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={moveToWorkspace}
                                            disabled={!selectedTileId || !inputTiles.find(t => t.id === selectedTileId)}
                                        >
                                            Move to Workspace →
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={moveToInput}
                                            disabled={!selectedTileId || !workspaceTiles.find(t => t.id === selectedTileId)}
                                        >
                                            ← Move Back
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={shuffleWorkspace} disabled={workspaceTiles.length < 2}>
                                            <Shuffle className="w-4 h-4 mr-1" />
                                            Shuffle
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={resetTiles}>
                                            <RotateCcw className="w-4 h-4 mr-1" />
                                            Reset
                                        </Button>
                                    </div>
                                </div>

                                {/* Continue to Challenge */}
                                <div className="flex justify-center mt-8">
                                    <Button onClick={startChallenge} className="btn-game gap-2">
                                        <Unlock className="w-5 h-5" />
                                        Ready for the Challenge!
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Challenge Phase */}
                        {gamePhase === 'challenge' && !isAnimating && (
                            <div>
                                <div className="flex items-center justify-center gap-3 mb-6">
                                    <Sparkles className="w-6 h-6 text-primary" />
                                    <h3 className="font-display text-xl font-semibold">Decode the Challenge</h3>
                                </div>

                                {/* Challenge Input */}
                                <div className="text-center mb-8">
                                    <p className="text-sm text-muted-foreground mb-4">
                                        Apply the pattern you discovered to decode:
                                    </p>
                                    <div className="flex justify-center gap-3 p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30">
                                        {puzzle.challenge.input.split('').map((char, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ scale: 0, rotateY: 180 }}
                                                animate={{ scale: 1, rotateY: 0 }}
                                                transition={{ delay: idx * 0.15, type: 'spring' }}
                                                className={cn(
                                                    'w-14 h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold shadow-lg',
                                                    Object.values(symbolMap).includes(char)
                                                        ? 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-purple-400/50'
                                                        : 'bg-gradient-to-br from-primary/20 to-accent/20 border-primary/50'
                                                )}
                                            >
                                                {char}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Answer Options */}
                                <div className="mb-6">
                                    <p className="text-sm text-muted-foreground mb-4 text-center">Select the correct decoded word:</p>
                                    <div className="grid grid-cols-2 gap-3">
                                        {puzzle.answerOptions.map(option => (
                                            <AnswerCard
                                                key={option.id}
                                                option={option}
                                                isSelected={selectedAnswer === option.id}
                                                isRevealed={isAnswerRevealed}
                                                onClick={() => !isAnswerRevealed && setSelectedAnswer(option.id)}
                                                disabled={isAnswerRevealed}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Submit Button */}
                                {!isAnswerRevealed && (
                                    <div className="flex justify-center">
                                        <Button
                                            onClick={submitAnswer}
                                            className="btn-game gap-2"
                                            disabled={!selectedAnswer}
                                        >
                                            <Check className="w-5 h-5" />
                                            Submit Answer
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Animation Phase */}
                        {isAnimating && (
                            <div className="py-8">
                                <div className="text-center mb-8">
                                    <h3 className="font-display text-xl font-semibold mb-2">
                                        {isCorrect ? '✨ Correct! Here\'s how it works:' : '📚 Let\'s see the encoding process:'}
                                    </h3>
                                </div>

                                {/* Step-by-step animation */}
                                <div className="space-y-6">
                                    {puzzle.encodingRules.map((rule, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{
                                                opacity: animationStep > idx ? 1 : 0.3,
                                                x: 0
                                            }}
                                            transition={{ delay: idx * 0.5 }}
                                            className={cn(
                                                'p-4 rounded-xl border transition-all',
                                                animationStep > idx
                                                    ? 'bg-accent/20 border-accent/50'
                                                    : 'bg-secondary/20 border-border/30'
                                            )}
                                        >
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className={cn(
                                                    'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm',
                                                    animationStep > idx ? 'bg-accent text-accent-foreground' : 'bg-secondary text-muted-foreground'
                                                )}>
                                                    {idx + 1}
                                                </div>
                                                <h4 className="font-medium">{rule.description}</h4>
                                            </div>
                                            <p className="text-sm text-muted-foreground ml-11">{rule.stepExplanation}</p>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="flex justify-center mt-8">
                                    <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                                </div>
                            </div>
                        )}
                    </Card>

                    {/* Side Panel */}
                    <div className="space-y-4">
                        {/* Encoding Rules */}
                        <Card className="p-5 bg-card/50 backdrop-blur-sm border-border/50">
                            <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                                <Layers className="w-5 h-5 text-primary" />
                                Encoding Rules
                            </h3>

                            <div className="space-y-3">
                                {puzzle.encodingRules.map((rule, idx) => (
                                    <div
                                        key={idx}
                                        className={cn(
                                            'p-3 rounded-xl border transition-all',
                                            gamePhase === 'intro'
                                                ? 'bg-secondary/30 border-border/50'
                                                : 'bg-accent/10 border-accent/30'
                                        )}
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">
                                                {idx + 1}
                                            </span>
                                            <span className="text-sm font-medium capitalize">
                                                {rule.type.replace('-', ' ')}
                                            </span>
                                        </div>
                                        {gamePhase !== 'intro' && (
                                            <p className="text-xs text-muted-foreground ml-8">{rule.description}</p>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {puzzle.encodingRules.length > 1 && (
                                <p className="text-xs text-muted-foreground mt-4 text-center">
                                    ⚠️ Multiple rules are applied in sequence
                                </p>
                            )}
                        </Card>

                        {/* Examples Quick Reference */}
                        {gamePhase !== 'intro' && (
                            <Card className="p-5 bg-card/50 backdrop-blur-sm border-border/50">
                                <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                                    <BookOpen className="w-5 h-5 text-accent" />
                                    Examples Reference
                                </h3>

                                <div className="space-y-3">
                                    {puzzle.examples.map((example, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30"
                                        >
                                            <span className="font-mono text-sm text-blue-400">{example.input}</span>
                                            <ArrowRight className="w-4 h-4 text-muted-foreground" />
                                            <span className="font-mono text-sm text-green-400">{example.output}</span>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}

                        {/* False Patterns Warning */}
                        {puzzle.falsePatterns && puzzle.falsePatterns.length > 0 && gamePhase === 'challenge' && (
                            <Card className="p-4 bg-orange-500/10 border-orange-500/30">
                                <h4 className="font-medium text-orange-400 mb-2 flex items-center gap-2">
                                    <Zap className="w-4 h-4" />
                                    Watch Out!
                                </h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    {puzzle.falsePatterns.map((pattern, idx) => (
                                        <li key={idx}>• {pattern}</li>
                                    ))}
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
                                        {isCorrect ? 'Code Cracked!' : 'Not Quite Right'}
                                    </h2>

                                    <p className="text-muted-foreground mb-6">
                                        {isCorrect
                                            ? 'You successfully decoded the message!'
                                            : `The correct answer was: ${puzzle.challenge.correctOutput}`}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Input</p>
                                            <p className="font-mono font-bold">{puzzle.challenge.input}</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-secondary/50">
                                            <p className="text-xs text-muted-foreground mb-1">Answer</p>
                                            <p className="font-mono font-bold text-green-400">{puzzle.challenge.correctOutput}</p>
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
                                        {getNextCodingPuzzle(puzzle.id) && (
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
