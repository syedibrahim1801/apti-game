import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface PuzzleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  to: string;
  color: "primary" | "accent" | "success";
  available?: boolean;
}

const difficultyColors = {
  Beginner: "bg-success/20 text-success border-success/30",
  Intermediate: "bg-warning/20 text-warning border-warning/30",
  Advanced: "bg-destructive/20 text-destructive border-destructive/30",
};

const iconColors = {
  primary: "text-primary",
  accent: "text-accent",
  success: "text-success",
};

const PuzzleCard = ({
  title,
  description,
  icon: Icon,
  difficulty,
  to,
  color,
  available = true,
}: PuzzleCardProps) => {
  const content = (
    <>
      {/* Glow effect */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-${color === "primary" ? "primary" : color === "accent" ? "accent" : "success"}/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl bg-secondary/50 ${iconColors[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyColors[difficulty]}`}>
            {difficulty}
          </span>
        </div>
        
        {/* Content */}
        <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
        
        {/* Footer */}
        <div className="mt-6 flex items-center justify-between">
          <span className="text-sm text-accent font-medium group-hover:underline">
            {available ? "Play Now" : "Coming Soon"}
          </span>
          {!available && (
            <span className="text-xs text-muted-foreground/60 px-2 py-1 rounded bg-muted/30">
              Locked
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (!available) {
    return (
      <div className="game-card group cursor-not-allowed opacity-60">
        {content}
      </div>
    );
  }

  return (
    <Link to={to} className="game-card group block">
      {content}
    </Link>
  );
};

export default PuzzleCard;
