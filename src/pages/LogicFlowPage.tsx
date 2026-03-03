import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Header from "@/components/game/Header";
import LogicFlowPuzzle from "@/components/puzzle/LogicFlowPuzzle";
import { logicFlowPuzzles, getNextLogicFlowPuzzle } from "@/data/logicFlowPuzzles";
import { recordPuzzleAttempt } from "@/lib/progressTracker";

const LogicFlowPage = () => {
    const navigate = useNavigate();
    const [currentPuzzle, setCurrentPuzzle] = useState(() => logicFlowPuzzles[0]);
    const [key, setKey] = useState(0);

    const handleComplete = useCallback((score: number, time: number, hintsUsed: number = 0) => {
        // Record the attempt
        const newAchievements = recordPuzzleAttempt({
            puzzleId: currentPuzzle.id,
            puzzleType: 'logic',
            difficulty: currentPuzzle.difficulty,
            score,
            timeSpent: time,
            completed: true,
            hintsUsed,
        });

        // Show toast for new achievements
        if (newAchievements.length > 0) {
            newAchievements.forEach(achievementId => {
                toast.success("🏆 Achievement Unlocked!", {
                    description: `You've earned a new achievement!`,
                });
            });
        }
    }, [currentPuzzle]);

    const handleNextPuzzle = useCallback(() => {
        const nextPuzzle = getNextLogicFlowPuzzle(currentPuzzle.id);
        if (nextPuzzle) {
            setCurrentPuzzle(nextPuzzle);
            setKey((k) => k + 1);
        }
    }, [currentPuzzle.id]);

    const handleBackToMenu = useCallback(() => {
        navigate('/puzzles');
    }, [navigate]);

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <LogicFlowPuzzle
                key={key}
                puzzle={currentPuzzle}
                onComplete={handleComplete}
                onNextPuzzle={handleNextPuzzle}
                onBackToMenu={handleBackToMenu}
            />
        </div>
    );
};

export default LogicFlowPage;
