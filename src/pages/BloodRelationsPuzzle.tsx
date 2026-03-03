import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/game/Header";
import BloodRelationsPuzzle from "@/components/puzzle/BloodRelationsPuzzle";
import { bloodRelationsPuzzles, BloodRelationsPuzzle as PuzzleData } from "@/data/bloodRelationsPuzzles";

const BloodRelationsPuzzlePage = () => {
  const navigate = useNavigate();
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentPuzzle, setCurrentPuzzle] = useState<PuzzleData>(bloodRelationsPuzzles[0]);

  useEffect(() => {
    setCurrentPuzzle(bloodRelationsPuzzles[currentPuzzleIndex]);
  }, [currentPuzzleIndex]);

  const handleComplete = (score: number, accuracy: number) => {
    console.log(`Puzzle completed! Score: ${score}, Accuracy: ${accuracy}`);
  };

  const handleNextPuzzle = () => {
    if (currentPuzzleIndex < bloodRelationsPuzzles.length - 1) {
      setCurrentPuzzleIndex(i => i + 1);
    } else {
      // Cycle back to first puzzle
      setCurrentPuzzleIndex(0);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Back Button */}
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/puzzles")}
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Puzzles
            </Button>
          </div>

          {/* Puzzle Type Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-warning flex items-center justify-center">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Blood Relations
              </h1>
              <p className="text-sm text-muted-foreground">
                Trace family connections through visual reasoning
              </p>
            </div>
            
            {/* Difficulty Badge */}
            <div className="ml-auto">
              <span className={`
                px-3 py-1 rounded-full text-xs font-medium
                ${currentPuzzle.difficulty === "easy" ? "bg-success/20 text-success" : ""}
                ${currentPuzzle.difficulty === "medium" ? "bg-warning/20 text-warning" : ""}
                ${currentPuzzle.difficulty === "hard" ? "bg-destructive/20 text-destructive" : ""}
              `}>
                {currentPuzzle.difficulty.charAt(0).toUpperCase() + currentPuzzle.difficulty.slice(1)}
              </span>
            </div>
          </div>

          {/* Puzzle Component */}
          <BloodRelationsPuzzle
            key={currentPuzzle.id}
            puzzle={currentPuzzle}
            onComplete={handleComplete}
            onNextPuzzle={handleNextPuzzle}
          />
        </div>
      </main>
    </div>
  );
};

export default BloodRelationsPuzzlePage;
