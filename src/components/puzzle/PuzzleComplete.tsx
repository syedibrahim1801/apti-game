import { Star, Clock, X, Check, Trophy, ArrowRight, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Constraint } from "./SeatingPuzzle";

interface PuzzleCompleteProps {
  score: number;
  time: number;
  invalidMoves: number;
  constraints: (Constraint & { satisfied: boolean })[];
}

const PuzzleComplete = ({
  score,
  time,
  invalidMoves,
  constraints,
}: PuzzleCompleteProps) => {
  const stars = score >= 900 ? 3 : score >= 600 ? 2 : 1;
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Trophy animation */}
        <div className="relative mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-primary/20 flex items-center justify-center animate-scale-in glow-primary">
            <Trophy className="w-12 h-12 text-primary" />
          </div>
          <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full bg-primary/10 animate-ping" />
        </div>

        <h1 className="font-display text-4xl font-bold text-foreground mb-2 animate-fade-in-up">
          Puzzle Complete!
        </h1>
        <p className="text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          You solved the seating arrangement correctly
        </p>

        {/* Stars */}
        <div className="flex justify-center gap-2 mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          {[1, 2, 3].map((i) => (
            <Star
              key={i}
              className={`w-10 h-10 transition-all duration-300 ${
                i <= stars
                  ? "text-primary fill-primary scale-100"
                  : "text-border scale-75"
              }`}
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            />
          ))}
        </div>

        {/* Score */}
        <div className="text-6xl font-display font-bold text-gradient-gold mb-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          {score}
        </div>

        {/* Stats */}
        <div className="glass rounded-2xl p-6 mb-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">
                {minutes}:{seconds.toString().padStart(2, "0")}
              </div>
              <div className="text-xs text-muted-foreground">Time</div>
            </div>
            <div className="text-center">
              <X className="w-6 h-6 text-destructive mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">
                {invalidMoves}
              </div>
              <div className="text-xs text-muted-foreground">Invalid Moves</div>
            </div>
            <div className="text-center">
              <Check className="w-6 h-6 text-success mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">
                {constraints.length}
              </div>
              <div className="text-xs text-muted-foreground">Constraints</div>
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="glass rounded-2xl p-6 mb-8 text-left animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <h3 className="font-display font-semibold text-foreground mb-4">
            Score Breakdown
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Base Score</span>
              <span className="text-foreground">1,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time Bonus</span>
              <span className="text-success">+{Math.max(0, 500 - time * 2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Invalid Move Penalty</span>
              <span className="text-destructive">-{invalidMoves * 50}</span>
            </div>
            <div className="pt-2 border-t border-border flex justify-between font-semibold">
              <span className="text-foreground">Total</span>
              <span className="text-primary">{score}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <Link
            to="/puzzle/seating"
            className="flex-1 btn-game-secondary flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </Link>
          <Link
            to="/puzzles"
            className="flex-1 btn-game flex items-center justify-center gap-2"
          >
            Next Puzzle
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PuzzleComplete;
