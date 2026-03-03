import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

interface RelationshipSelectorProps {
  options: string[];
  selectedAnswer: string | null;
  correctAnswer: string | null;
  isSubmitted: boolean;
  onSelect: (answer: string) => void;
  disabled?: boolean;
}

const RelationshipSelector = ({
  options,
  selectedAnswer,
  correctAnswer,
  isSubmitted,
  onSelect,
  disabled = false,
}: RelationshipSelectorProps) => {
  const getButtonState = (option: string) => {
    if (!isSubmitted) {
      return selectedAnswer === option ? "selected" : "default";
    }
    
    if (option === correctAnswer) {
      return "correct";
    }
    
    if (option === selectedAnswer && option !== correctAnswer) {
      return "incorrect";
    }
    
    return "dimmed";
  };

  const buttonStyles = {
    default: "bg-secondary hover:bg-secondary/80 border-border text-foreground hover:border-accent/50",
    selected: "bg-accent/20 border-accent text-accent-foreground ring-2 ring-accent/30",
    correct: "bg-success/20 border-success text-success ring-2 ring-success/30",
    incorrect: "bg-destructive/20 border-destructive text-destructive ring-2 ring-destructive/30",
    dimmed: "bg-secondary/50 border-border/50 text-muted-foreground opacity-50",
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((option) => {
        const state = getButtonState(option);
        
        return (
          <button
            key={option}
            onClick={() => !disabled && !isSubmitted && onSelect(option)}
            disabled={disabled || isSubmitted}
            className={cn(
              "relative px-4 py-3 rounded-xl border-2 font-medium transition-all duration-300",
              "flex items-center justify-center gap-2",
              buttonStyles[state],
              !disabled && !isSubmitted && "hover:scale-[1.02] active:scale-[0.98]",
              disabled && "cursor-not-allowed"
            )}
          >
            {option}
            
            {/* Result icons */}
            {isSubmitted && state === "correct" && (
              <Check className="w-5 h-5 text-success animate-scale-in" />
            )}
            {isSubmitted && state === "incorrect" && (
              <X className="w-5 h-5 text-destructive animate-scale-in" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default RelationshipSelector;
