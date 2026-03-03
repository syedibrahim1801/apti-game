import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, Lightbulb, SkipForward } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Question } from '@/types/topic';
import { Progress } from '@/components/ui/progress';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (selectedOption: number) => void;
  onUsePowerUp: (powerUpId: string) => void;
  availablePowerUps: { id: string; count: number }[];
  streak: number;
  eliminatedOptions?: number[];
}

const QuestionCard = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onUsePowerUp,
  availablePowerUps,
  streak,
  eliminatedOptions = []
}: QuestionCardProps) => {
  const [timeLeft, setTimeLeft] = useState(question.timeLimit);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    setTimeLeft(question.timeLimit);
    setSelectedOption(null);
  }, [question]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onAnswer(-1); // Time's up
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onAnswer]);

  const handleOptionClick = (index: number) => {
    if (selectedOption === null && !eliminatedOptions.includes(index)) {
      setSelectedOption(index);
      setTimeout(() => onAnswer(index), 500);
    }
  };

  const progressPercentage = (timeLeft / question.timeLimit) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </span>
          {streak > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500"
            >
              <Zap className="w-4 h-4 text-white" />
              <span className="text-white font-bold">{streak} 🔥</span>
            </motion.div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Clock className={`w-5 h-5 ${timeLeft <= 10 ? 'text-destructive' : 'text-accent'}`} />
          <span className={`font-mono text-lg font-bold ${timeLeft <= 10 ? 'text-destructive' : 'text-foreground'}`}>
            {timeLeft}s
          </span>
        </div>
      </div>

      <Progress value={progressPercentage} className="mb-6" />

      {/* Question */}
      <Card className="glass p-8 mb-6">
        <p className="text-lg text-foreground leading-relaxed">
          {question.question}
        </p>
      </Card>

      {/* Options */}
      <div className="grid gap-4 mb-6">
        {question.options.map((option, index) => {
          const isEliminated = eliminatedOptions.includes(index);
          const isSelected = selectedOption === index;
          
          return (
            <motion.button
              key={index}
              whileHover={!isEliminated && selectedOption === null ? { scale: 1.02 } : {}}
              whileTap={!isEliminated && selectedOption === null ? { scale: 0.98 } : {}}
              onClick={() => handleOptionClick(index)}
              disabled={isEliminated || selectedOption !== null}
              className={`
                p-4 rounded-xl text-left transition-all duration-300
                ${isEliminated ? 'opacity-30 cursor-not-allowed bg-secondary/20' : ''}
                ${isSelected ? 'bg-primary text-primary-foreground ring-2 ring-primary' : 'glass hover:bg-secondary/50'}
                ${selectedOption === null && !isEliminated ? 'cursor-pointer' : ''}
              `}
            >
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center font-semibold">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className={isEliminated ? 'line-through' : ''}>{option}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Power-ups */}
      <div className="flex gap-3 justify-center">
        {availablePowerUps.map(powerUp => (
          <Button
            key={powerUp.id}
            variant="outline"
            size="sm"
            onClick={() => onUsePowerUp(powerUp.id)}
            disabled={powerUp.count === 0 || selectedOption !== null}
            className="gap-2"
          >
            {powerUp.id === 'hint' && <Lightbulb className="w-4 h-4" />}
            {powerUp.id === 'skip' && <SkipForward className="w-4 h-4" />}
            {powerUp.id === 'double-score' && <Zap className="w-4 h-4" />}
            <span className="capitalize">{powerUp.id}</span>
            <span className="text-xs">({powerUp.count})</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
