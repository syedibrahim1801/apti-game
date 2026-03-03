import { Check, X, HelpCircle } from "lucide-react";
import { Constraint } from "./SeatingPuzzle";

interface ConstraintListProps {
  constraints: (Constraint & { satisfied: boolean })[];
  showHint: boolean;
}

const ConstraintList = ({ constraints, showHint }: ConstraintListProps) => {
  return (
    <div className="glass rounded-2xl p-6">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Constraints
      </h3>
      <div className="space-y-3">
        {constraints.map((constraint) => (
          <div
            key={constraint.id}
            className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-300 ${
              constraint.satisfied
                ? "bg-success/10 border border-success/30"
                : "bg-secondary/30 border border-border/30"
            }`}
          >
            <div
              className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                constraint.satisfied
                  ? "bg-success text-success-foreground"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {constraint.satisfied ? (
                <Check className="w-4 h-4" />
              ) : (
                <X className="w-4 h-4" />
              )}
            </div>
            <div className="flex-1">
              <p
                className={`text-sm ${
                  constraint.satisfied
                    ? "text-success"
                    : "text-foreground"
                }`}
              >
                {constraint.text}
              </p>
              {showHint && !constraint.satisfied && (
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <HelpCircle className="w-3 h-3" />
                  Think about {constraint.type} relationships
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Progress indicator */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Progress</span>
          <span className="text-foreground font-medium">
            {constraints.filter((c) => c.satisfied).length}/{constraints.length}
          </span>
        </div>
        <div className="h-2 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-success to-accent transition-all duration-500"
            style={{
              width: `${
                (constraints.filter((c) => c.satisfied).length /
                  constraints.length) *
                100
              }%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ConstraintList;
