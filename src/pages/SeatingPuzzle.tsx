import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/game/Header";
import SeatingPuzzle from "@/components/puzzle/SeatingPuzzle";
import { seatingPuzzles, getRandomPuzzle } from "@/data/puzzles";

const SeatingPuzzlePage = () => {
  const navigate = useNavigate();
  const [currentPuzzle, setCurrentPuzzle] = useState(() => seatingPuzzles[0]);
  const [key, setKey] = useState(0);

  const handleComplete = useCallback((score: number, time: number) => {
    console.log(`Puzzle completed! Score: ${score}, Time: ${time}s`);
  }, []);

  const handleNewPuzzle = () => {
    const newPuzzle = getRandomPuzzle();
    setCurrentPuzzle(newPuzzle);
    setKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SeatingPuzzle
        key={key}
        puzzle={currentPuzzle}
        onComplete={handleComplete}
      />
    </div>
  );
};

export default SeatingPuzzlePage;
