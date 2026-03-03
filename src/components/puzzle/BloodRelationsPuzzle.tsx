import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, RotateCcw, Trophy, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BloodRelationsPuzzle as PuzzleData, QuestionPair } from "@/data/bloodRelationsPuzzles";
import FamilyTreeCanvas from "./FamilyTreeCanvas";
import RelationshipSelector from "./RelationshipSelector";
import FamilyMemberCard from "./FamilyMemberCard";

interface BloodRelationsPuzzleProps {
  puzzle: PuzzleData;
  onComplete?: (score: number, accuracy: number) => void;
  onNextPuzzle?: () => void;
}

const BloodRelationsPuzzle = ({
  puzzle,
  onComplete,
  onNextPuzzle,
}: BloodRelationsPuzzleProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [animatedPath, setAnimatedPath] = useState<string[] | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isPuzzleComplete, setIsPuzzleComplete] = useState(false);
  const [totalTime, setTotalTime] = useState(0);

  const currentQuestion = puzzle.questionPairs[currentQuestionIndex];
  const person1 = puzzle.members.find(m => m.id === currentQuestion.person1Id);
  const person2 = puzzle.members.find(m => m.id === currentQuestion.person2Id);

  // Timer
  useEffect(() => {
    if (isPuzzleComplete) return;
    
    const timer = setInterval(() => {
      setTotalTime(t => t + 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [isPuzzleComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    setIsSubmitted(true);
    
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setCorrectAnswers(c => c + 1);
    }
    
    // Show path animation after a brief delay
    setTimeout(() => {
      setShowExplanation(true);
      // Generate path for animation
      const path = generatePath(currentQuestion);
      setAnimatedPath(path);
    }, 500);
  };

  const generatePath = (question: QuestionPair): string[] => {
    // Simple path generation - in a real implementation, this would trace the actual path
    const path: string[] = [];
    const explanation = question.pathExplanation;
    
    // Extract path from explanation (simplified)
    // Format: "Name1 → (relation) → Name2 → ..."
    const parts = explanation.split("→").map(p => p.trim());
    
    for (let i = 0; i < parts.length - 1; i += 2) {
      const fromName = parts[i].replace(/[()]/g, "").trim();
      const relation = parts[i + 1]?.replace(/[()]/g, "").trim() || "";
      const toName = parts[i + 2]?.replace(/[()]/g, "").split(".")[0].trim() || "";
      
      const fromMember = puzzle.members.find(m => m.name === fromName);
      const toMember = puzzle.members.find(m => m.name === toName);
      
      if (fromMember && toMember) {
        path.push(`${fromMember.id}-${relation}-${toMember.id}`);
      }
    }
    
    return path;
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < puzzle.questionPairs.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
      setShowExplanation(false);
      setAnimatedPath(null);
    } else {
      // Puzzle complete
      setIsPuzzleComplete(true);
      const accuracy = (correctAnswers + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0)) / puzzle.questionPairs.length;
      const score = Math.round(accuracy * 100 * (1 - hintsUsed * 0.1));
      onComplete?.(score, accuracy);
    }
  };

  const handleUseHint = () => {
    if (hintsUsed >= 2) return;
    setHintsUsed(h => h + 1);
    
    // Remove one incorrect option (simplified hint)
    const incorrectOptions = currentQuestion.options.filter(o => o !== currentQuestion.correctAnswer);
    const optionToRemove = incorrectOptions[Math.floor(Math.random() * incorrectOptions.length)];
    
    // For now, just select the correct answer as a hint
    // In a real implementation, we'd grey out the incorrect option
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setShowExplanation(false);
    setAnimatedPath(null);
    setHintsUsed(0);
    setCorrectAnswers(0);
    setIsPuzzleComplete(false);
    setTotalTime(0);
  };

  if (isPuzzleComplete) {
    const finalCorrect = correctAnswers + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0);
    const accuracy = finalCorrect / puzzle.questionPairs.length;
    const score = Math.round(accuracy * 100 * Math.max(0.5, 1 - hintsUsed * 0.1));
    const stars = accuracy >= 0.9 ? 3 : accuracy >= 0.7 ? 2 : accuracy >= 0.5 ? 1 : 0;
    
    return (
      <div className="min-h-[600px] flex flex-col items-center justify-center p-8 animate-fade-in">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-warning flex items-center justify-center mx-auto mb-6 glow-primary">
            <Trophy className="w-10 h-10 text-primary-foreground" />
          </div>
          
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">
            Puzzle Complete!
          </h2>
          <p className="text-muted-foreground mb-6">
            {puzzle.title}
          </p>
          
          {/* Stars */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className={cn(
                  "text-4xl transition-all duration-300",
                  i <= stars ? "opacity-100 scale-100" : "opacity-30 scale-75"
                )}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                ⭐
              </div>
            ))}
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-secondary/50 rounded-xl p-4">
              <div className="text-2xl font-bold text-primary">{score}</div>
              <div className="text-xs text-muted-foreground">Score</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4">
              <div className="text-2xl font-bold text-accent">{Math.round(accuracy * 100)}%</div>
              <div className="text-xs text-muted-foreground">Accuracy</div>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4">
              <div className="text-2xl font-bold text-foreground">{formatTime(totalTime)}</div>
              <div className="text-xs text-muted-foreground">Time</div>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={handleRestart}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Retry
            </Button>
            {onNextPuzzle && (
              <Button onClick={onNextPuzzle}>
                Next Puzzle
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            {puzzle.title}
          </h2>
          <p className="text-sm text-muted-foreground">{puzzle.description}</p>
        </div>
        
        <div className="flex items-center gap-4 text-sm">
          <div className="bg-secondary/50 px-3 py-1.5 rounded-lg">
            <span className="text-muted-foreground">Question </span>
            <span className="text-foreground font-semibold">
              {currentQuestionIndex + 1}/{puzzle.questionPairs.length}
            </span>
          </div>
          <div className="bg-secondary/50 px-3 py-1.5 rounded-lg font-mono text-foreground">
            {formatTime(totalTime)}
          </div>
        </div>
      </div>

      {/* Family Tree Canvas */}
      <FamilyTreeCanvas
        members={puzzle.members}
        relations={puzzle.relations}
        highlightedPair={[currentQuestion.person1Id, currentQuestion.person2Id]}
        animatedPath={animatedPath}
      />

      {/* Question Section */}
      <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
        {/* Question */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            What is the relationship?
          </p>
          
          <div className="flex items-center justify-center gap-4 mb-2">
            {person1 && (
              <div className="flex flex-col items-center">
                <FamilyMemberCard member={person1} isHighlighted highlightColor="primary" size="lg" />
              </div>
            )}
            
            <div className="flex flex-col items-center">
              <ArrowRight className="w-8 h-8 text-muted-foreground" />
              <span className="text-xs text-muted-foreground mt-1">is the ___ of</span>
            </div>
            
            {person2 && (
              <div className="flex flex-col items-center">
                <FamilyMemberCard member={person2} isHighlighted highlightColor="accent" size="lg" />
              </div>
            )}
          </div>
          
          <p className="text-lg font-medium text-foreground mt-4">
            <span className="text-primary">{person1?.name}</span>
            {" is the _____ of "}
            <span className="text-accent">{person2?.name}</span>
          </p>
        </div>

        {/* Answer Options */}
        <RelationshipSelector
          options={currentQuestion.options}
          selectedAnswer={selectedAnswer}
          correctAnswer={isSubmitted ? currentQuestion.correctAnswer : null}
          isSubmitted={isSubmitted}
          onSelect={setSelectedAnswer}
        />

        {/* Explanation */}
        {showExplanation && (
          <div className="bg-success/10 border border-success/30 rounded-xl p-4 animate-fade-in">
            <h4 className="font-semibold text-success mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              Path Explanation
            </h4>
            <p className="text-sm text-foreground/90">
              {currentQuestion.pathExplanation}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={handleUseHint}
            disabled={hintsUsed >= 2 || isSubmitted}
            className="gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            Hint ({2 - hintsUsed} left)
          </Button>
          
          {!isSubmitted ? (
            <Button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              className="gap-2"
            >
              Submit Answer
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button onClick={handleNextQuestion} className="gap-2">
              {currentQuestionIndex < puzzle.questionPairs.length - 1 ? (
                <>
                  Next Question
                  <ChevronRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  See Results
                  <Trophy className="w-4 h-4" />
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BloodRelationsPuzzle;
