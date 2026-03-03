import { useState, useCallback, useEffect } from "react";
import { DndContext, DragEndEvent, DragStartEvent, useDraggable, useDroppable, DragOverlay } from "@dnd-kit/core";
import { Check, X, RotateCcw, Lightbulb, Clock, Star } from "lucide-react";
import CharacterCard from "./CharacterCard";
import ConstraintList from "./ConstraintList";
import PuzzleComplete from "./PuzzleComplete";

export interface Character {
  id: string;
  name: string;
  avatar: string;
  gender: "male" | "female";
}

export interface Constraint {
  id: string;
  text: string;
  type: "position" | "adjacent" | "not_adjacent" | "facing" | "relative";
  validate: (placements: Record<string, string>) => boolean;
}

export interface SeatingPuzzleData {
  id: string;
  title: string;
  description: string;
  layoutType: "circular" | "linear" | "rectangular";
  seats: string[];
  characters: Character[];
  constraints: Constraint[];
  timeLimit?: number;
}

interface SeatingPuzzleProps {
  puzzle: SeatingPuzzleData;
  onComplete: (score: number, time: number) => void;
}

const SeatingPuzzle = ({ puzzle, onComplete }: SeatingPuzzleProps) => {
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [activeId, setActiveId] = useState<string | null>(null);
  const [invalidMoves, setInvalidMoves] = useState(0);
  const [startTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Timer
  useEffect(() => {
    if (completed) return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, completed]);

  // Get unplaced characters
  const unplacedCharacters = puzzle.characters.filter(
    (char) => !Object.values(placements).includes(char.id)
  );

  // Get character in a seat
  const getCharacterInSeat = (seatId: string): Character | undefined => {
    const charId = placements[seatId];
    return puzzle.characters.find((c) => c.id === charId);
  };

  // Validate all constraints
  const constraintResults = puzzle.constraints.map((constraint) => ({
    ...constraint,
    satisfied: constraint.validate(placements),
  }));

  const allSatisfied = constraintResults.every((c) => c.satisfied);
  const allPlaced = Object.keys(placements).length === puzzle.characters.length;

  // Check completion
  useEffect(() => {
    if (allSatisfied && allPlaced && !completed) {
      setCompleted(true);
      const baseScore = 1000;
      const timeBonus = Math.max(0, 500 - elapsed * 2);
      const invalidPenalty = invalidMoves * 50;
      const finalScore = Math.max(0, baseScore + timeBonus - invalidPenalty);
      onComplete(finalScore, elapsed);
    }
  }, [allSatisfied, allPlaced, completed, elapsed, invalidMoves, onComplete]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    
    if (!over) return;
    
    const charId = active.id as string;
    const seatId = over.id as string;
    
    // Check if seat is already occupied
    if (placements[seatId] && placements[seatId] !== charId) {
      // Swap or reject
      const existingCharId = placements[seatId];
      const previousSeat = Object.entries(placements).find(([_, v]) => v === charId)?.[0];
      
      setPlacements((prev) => {
        const next = { ...prev };
        next[seatId] = charId;
        if (previousSeat) {
          next[previousSeat] = existingCharId;
        } else {
          delete next[seatId];
          next[seatId] = charId;
        }
        return next;
      });
    } else {
      // Remove from previous seat if any
      setPlacements((prev) => {
        const next = { ...prev };
        // Remove from previous position
        Object.keys(next).forEach((key) => {
          if (next[key] === charId) delete next[key];
        });
        next[seatId] = charId;
        return next;
      });
    }

    // Check for immediate constraint violations
    const newPlacements = { ...placements, [seatId]: charId };
    const anyViolation = puzzle.constraints.some((c) => !c.validate(newPlacements));
    if (anyViolation && Object.keys(newPlacements).length > 1) {
      setInvalidMoves((p) => p + 1);
    }
  };

  const handleReset = () => {
    setPlacements({});
    setInvalidMoves(0);
  };

  const activeCharacter = activeId
    ? puzzle.characters.find((c) => c.id === activeId)
    : null;

  if (completed) {
    const baseScore = 1000;
    const timeBonus = Math.max(0, 500 - elapsed * 2);
    const invalidPenalty = invalidMoves * 50;
    const finalScore = Math.max(0, baseScore + timeBonus - invalidPenalty);
    
    return (
      <PuzzleComplete
        score={finalScore}
        time={elapsed}
        invalidMoves={invalidMoves}
        constraints={constraintResults}
      />
    );
  }

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
              {puzzle.title}
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {puzzle.description}
            </p>
          </div>

          {/* Stats bar */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50">
              <Clock className="w-4 h-4 text-accent" />
              <span className="font-mono text-foreground">
                {Math.floor(elapsed / 60)}:{(elapsed % 60).toString().padStart(2, "0")}
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50">
              <X className="w-4 h-4 text-destructive" />
              <span className="text-foreground">{invalidMoves} invalid</span>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Reset</span>
            </button>
            <button
              onClick={() => setShowHint(!showHint)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                showHint ? "bg-primary/20 text-primary" : "bg-secondary/50 hover:bg-secondary text-muted-foreground"
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>Hint</span>
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Characters to place */}
            <div className="lg:col-span-1">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Characters
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {puzzle.characters.map((character) => {
                    const isPlaced = Object.values(placements).includes(character.id);
                    return (
                      <DraggableCharacter
                        key={character.id}
                        character={character}
                        isPlaced={isPlaced}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Seating area */}
            <div className="lg:col-span-1">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
                  Seating Arrangement
                </h3>
                <SeatingLayout
                  type={puzzle.layoutType}
                  seats={puzzle.seats}
                  placements={placements}
                  characters={puzzle.characters}
                />
              </div>
            </div>

            {/* Constraints */}
            <div className="lg:col-span-1">
              <ConstraintList
                constraints={constraintResults}
                showHint={showHint}
              />
            </div>
          </div>
        </div>
      </div>

      <DragOverlay>
        {activeCharacter && (
          <CharacterCard character={activeCharacter} isDragging />
        )}
      </DragOverlay>
    </DndContext>
  );
};

// Draggable character wrapper
const DraggableCharacter = ({
  character,
  isPlaced,
}: {
  character: Character;
  isPlaced: boolean;
}) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: character.id,
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`${isDragging ? "opacity-50" : ""} ${isPlaced ? "opacity-40" : ""}`}
    >
      <CharacterCard character={character} isPlaced={isPlaced} />
    </div>
  );
};

// Seating layout component
const SeatingLayout = ({
  type,
  seats,
  placements,
  characters,
}: {
  type: "circular" | "linear" | "rectangular";
  seats: string[];
  placements: Record<string, string>;
  characters: Character[];
}) => {
  if (type === "circular") {
    return (
      <div className="relative w-72 h-72 mx-auto">
        {/* Center table */}
        <div className="absolute inset-16 rounded-full bg-secondary/30 border-2 border-border flex items-center justify-center">
          <span className="text-muted-foreground text-sm">Table</span>
        </div>
        
        {seats.map((seatId, index) => {
          const angle = (index / seats.length) * 2 * Math.PI - Math.PI / 2;
          const radius = 110;
          const centerX = 144;
          const centerY = 144;
          const x = Math.cos(angle) * radius + centerX - 32;
          const y = Math.sin(angle) * radius + centerY - 32;
          
          return (
            <DroppableSeat
              key={seatId}
              seatId={seatId}
              style={{ position: "absolute", left: x, top: y }}
              placements={placements}
              characters={characters}
            />
          );
        })}
      </div>
    );
  }

  if (type === "linear") {
    return (
      <div className="flex justify-center gap-3 flex-wrap">
        {seats.map((seatId) => (
          <DroppableSeat
            key={seatId}
            seatId={seatId}
            placements={placements}
            characters={characters}
          />
        ))}
      </div>
    );
  }

  // Rectangular layout
  const halfLength = Math.ceil(seats.length / 2);
  const topRow = seats.slice(0, halfLength);
  const bottomRow = seats.slice(halfLength);

  return (
    <div className="space-y-8">
      <div className="flex justify-center gap-3">
        {topRow.map((seatId) => (
          <DroppableSeat
            key={seatId}
            seatId={seatId}
            placements={placements}
            characters={characters}
          />
        ))}
      </div>
      <div className="h-12 bg-secondary/30 rounded-xl border-2 border-border flex items-center justify-center">
        <span className="text-muted-foreground text-sm">Table</span>
      </div>
      <div className="flex justify-center gap-3">
        {bottomRow.map((seatId) => (
          <DroppableSeat
            key={seatId}
            seatId={seatId}
            placements={placements}
            characters={characters}
          />
        ))}
      </div>
    </div>
  );
};

// Droppable seat
const DroppableSeat = ({
  seatId,
  style,
  placements,
  characters,
}: {
  seatId: string;
  style?: React.CSSProperties;
  placements: Record<string, string>;
  characters: Character[];
}) => {
  const { isOver, setNodeRef } = useDroppable({ id: seatId });
  const charId = placements[seatId];
  const character = characters.find((c) => c.id === charId);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`w-16 h-16 rounded-xl transition-all duration-200 flex items-center justify-center ${
        character
          ? "puzzle-piece-placed"
          : isOver
          ? "puzzle-slot-active"
          : "puzzle-slot"
      }`}
    >
      {character ? (
        <DraggableCharacter character={character} isPlaced={false} />
      ) : (
        <span className="text-xs text-muted-foreground font-medium">{seatId}</span>
      )}
    </div>
  );
};

export default SeatingPuzzle;
