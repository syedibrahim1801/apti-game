import { cn } from "@/lib/utils";
import { FamilyMember, avatarStyles } from "@/data/bloodRelationsPuzzles";

interface FamilyMemberCardProps {
  member: FamilyMember;
  isHighlighted?: boolean;
  isSelected?: boolean;
  highlightColor?: "primary" | "accent";
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

const FamilyMemberCard = ({
  member,
  isHighlighted = false,
  isSelected = false,
  highlightColor = "primary",
  showLabel = true,
  size = "md",
  onClick,
}: FamilyMemberCardProps) => {
  const avatar = avatarStyles[member.avatar as keyof typeof avatarStyles] || avatarStyles.father;
  
  const sizeClasses = {
    sm: "w-14 h-14",
    md: "w-20 h-20",
    lg: "w-24 h-24",
  };
  
  const iconSizes = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-4xl",
  };
  
  const nameSizes = {
    sm: "text-[10px]",
    md: "text-xs",
    lg: "text-sm",
  };

  return (
    <div 
      className={cn(
        "flex flex-col items-center gap-1 transition-all duration-300",
        onClick && "cursor-pointer"
      )}
      onClick={onClick}
    >
      <div
        className={cn(
          "rounded-full flex items-center justify-center transition-all duration-300 relative",
          sizeClasses[size],
          `bg-gradient-to-br ${avatar.bg}`,
          "shadow-lg border-2",
          isHighlighted && highlightColor === "primary" && "border-primary ring-4 ring-primary/30 scale-110",
          isHighlighted && highlightColor === "accent" && "border-accent ring-4 ring-accent/30 scale-110",
          isSelected && "border-success ring-4 ring-success/30",
          !isHighlighted && !isSelected && "border-border/50",
          onClick && "hover:scale-105 hover:border-accent/50"
        )}
      >
        <span className={cn("select-none", iconSizes[size])}>{avatar.icon}</span>
        
        {/* Pulse animation for highlighted cards */}
        {isHighlighted && (
          <div 
            className={cn(
              "absolute inset-0 rounded-full animate-ping opacity-30",
              highlightColor === "primary" ? "bg-primary" : "bg-accent"
            )}
            style={{ animationDuration: "1.5s" }}
          />
        )}
      </div>
      
      {showLabel && (
        <span 
          className={cn(
            "font-medium text-center transition-colors duration-300 max-w-[80px] truncate",
            nameSizes[size],
            isHighlighted ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {member.name}
        </span>
      )}
    </div>
  );
};

export default FamilyMemberCard;
