import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { FamilyMember, FamilyRelation } from "@/data/bloodRelationsPuzzles";
import FamilyMemberCard from "./FamilyMemberCard";

interface FamilyTreeCanvasProps {
  members: FamilyMember[];
  relations: FamilyRelation[];
  highlightedPair: [string, string] | null;
  animatedPath: string[] | null;
  showRelationLines?: boolean;
}

interface Position {
  x: number;
  y: number;
}

const FamilyTreeCanvas = ({
  members,
  relations,
  highlightedPair,
  animatedPath,
  showRelationLines = true,
}: FamilyTreeCanvasProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<Record<string, Position>>({});
  const [pathProgress, setPathProgress] = useState(0);

  // Calculate positions based on generation and position
  useEffect(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Group members by generation
    const generations: Record<number, FamilyMember[]> = {};
    members.forEach(m => {
      if (!generations[m.generation]) generations[m.generation] = [];
      generations[m.generation].push(m);
    });
    
    const genCount = Object.keys(generations).length;
    const genHeight = height / (genCount + 1);
    
    const newPositions: Record<string, Position> = {};
    
    Object.entries(generations).forEach(([gen, genMembers]) => {
      const genNum = parseInt(gen);
      const y = genHeight * (genNum + 1);
      const memberWidth = width / (genMembers.length + 1);
      
      genMembers
        .sort((a, b) => a.position - b.position)
        .forEach((member, idx) => {
          newPositions[member.id] = {
            x: memberWidth * (idx + 1),
            y,
          };
        });
    });
    
    setPositions(newPositions);
  }, [members]);

  // Animate path when showing solution
  useEffect(() => {
    if (animatedPath && animatedPath.length > 0) {
      setPathProgress(0);
      const duration = 1500; // Total animation duration
      const steps = animatedPath.length;
      const stepDuration = duration / steps;
      
      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        setPathProgress(currentStep / steps);
        if (currentStep >= steps) {
          clearInterval(interval);
        }
      }, stepDuration);
      
      return () => clearInterval(interval);
    } else {
      setPathProgress(0);
    }
  }, [animatedPath]);

  // Get members that are part of the animated path
  const getPathMembers = (): Set<string> => {
    if (!animatedPath) return new Set();
    const pathMembers = new Set<string>();
    animatedPath.forEach(segment => {
      const [from, , to] = segment.split("-");
      pathMembers.add(from);
      pathMembers.add(to);
    });
    return pathMembers;
  };

  const pathMembers = getPathMembers();

  // Render connection lines
  const renderConnections = () => {
    if (!showRelationLines) return null;
    
    return relations.map((relation, idx) => {
      const fromPos = positions[relation.from];
      const toPos = positions[relation.to];
      
      if (!fromPos || !toPos) return null;
      
      // Check if this connection is part of the animated path
      const isInPath = animatedPath?.some(segment => {
        const parts = segment.split("-");
        return (
          (parts[0] === relation.from && parts[2] === relation.to) ||
          (parts[0] === relation.to && parts[2] === relation.from)
        );
      });
      
      // Calculate animation progress for this specific connection
      let connectionVisible = !animatedPath; // Always visible if no animation
      if (animatedPath && isInPath) {
        const pathIndex = animatedPath.findIndex(segment => {
          const parts = segment.split("-");
          return (
            (parts[0] === relation.from && parts[2] === relation.to) ||
            (parts[0] === relation.to && parts[2] === relation.from)
          );
        });
        connectionVisible = pathProgress > pathIndex / animatedPath.length;
      }
      
      const lineColor = isInPath && connectionVisible 
        ? "stroke-success" 
        : "stroke-border/40";
      
      const lineWidth = isInPath && connectionVisible ? 3 : 1.5;
      
      // Draw curved line for spouse, straight for others
      if (relation.type === "spouse") {
        return (
          <line
            key={idx}
            x1={fromPos.x}
            y1={fromPos.y}
            x2={toPos.x}
            y2={toPos.y}
            className={cn(
              lineColor,
              "transition-all duration-500"
            )}
            strokeWidth={lineWidth}
            strokeDasharray={relation.type === "spouse" ? "0" : "0"}
            opacity={animatedPath && !isInPath ? 0.2 : 1}
          />
        );
      }
      
      // Curved line for parent-child
      const midY = (fromPos.y + toPos.y) / 2;
      const path = `M ${fromPos.x} ${fromPos.y} Q ${fromPos.x} ${midY} ${(fromPos.x + toPos.x) / 2} ${midY} Q ${toPos.x} ${midY} ${toPos.x} ${toPos.y}`;
      
      return (
        <path
          key={idx}
          d={path}
          className={cn(
            lineColor,
            "fill-none transition-all duration-500"
          )}
          strokeWidth={lineWidth}
          opacity={animatedPath && !isInPath ? 0.2 : 1}
        />
      );
    });
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[400px] md:h-[500px] bg-secondary/20 rounded-2xl border border-border/50 overflow-hidden"
    >
      {/* SVG for connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {renderConnections()}
      </svg>
      
      {/* Family member cards */}
      {members.map(member => {
        const pos = positions[member.id];
        if (!pos) return null;
        
        const isHighlighted = highlightedPair?.includes(member.id) || false;
        const isInAnimatedPath = pathMembers.has(member.id);
        const highlightColor = highlightedPair?.[0] === member.id ? "primary" : "accent";
        
        return (
          <div
            key={member.id}
            className="absolute transition-all duration-500 -translate-x-1/2 -translate-y-1/2"
            style={{ 
              left: pos.x, 
              top: pos.y,
              opacity: animatedPath && !isInAnimatedPath ? 0.3 : 1,
              zIndex: isHighlighted || isInAnimatedPath ? 10 : 1,
            }}
          >
            <FamilyMemberCard
              member={member}
              isHighlighted={isHighlighted}
              isSelected={isInAnimatedPath && animatedPath !== null}
              highlightColor={highlightColor}
              size="md"
            />
          </div>
        );
      })}
      
      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex items-center gap-4 text-xs text-muted-foreground bg-background/80 backdrop-blur-sm px-3 py-2 rounded-lg">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-primary border border-border/50" />
          <span>Male</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-accent border border-border/50" />
          <span>Female</span>
        </div>
      </div>
    </div>
  );
};

export default FamilyTreeCanvas;
