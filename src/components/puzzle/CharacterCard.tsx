import { User } from "lucide-react";
import { Character } from "./SeatingPuzzle";

interface CharacterCardProps {
  character: Character;
  isPlaced?: boolean;
  isDragging?: boolean;
  compact?: boolean;
}

const avatarColors = {
  male: "from-blue-500 to-blue-600",
  female: "from-pink-500 to-pink-600",
};

const CharacterCard = ({
  character,
  isPlaced = false,
  isDragging = false,
  compact = false,
}: CharacterCardProps) => {
  if (compact) {
    return (
      <div
        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
          isDragging
            ? "puzzle-piece-dragging"
            : isPlaced
            ? "puzzle-piece-placed"
            : "puzzle-piece"
        }`}
      >
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${
            avatarColors[character.gender]
          } flex items-center justify-center`}
        >
          <span className="text-sm font-bold text-white">
            {character.name.charAt(0)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-3 rounded-xl transition-all duration-200 ${
        isDragging
          ? "puzzle-piece-dragging scale-110"
          : isPlaced
          ? "opacity-40 cursor-not-allowed"
          : "puzzle-piece cursor-grab hover:scale-105"
      }`}
    >
      <div
        className={`w-12 h-12 rounded-full bg-gradient-to-br ${
          avatarColors[character.gender]
        } flex items-center justify-center mx-auto mb-2 shadow-lg`}
      >
        <span className="text-lg font-bold text-white">
          {character.name.charAt(0)}
        </span>
      </div>
      <p className="text-xs font-medium text-foreground text-center truncate">
        {character.name}
      </p>
    </div>
  );
};

export default CharacterCard;
