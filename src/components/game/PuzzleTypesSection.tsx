import { Users, GitBranch, Compass, Lock, Code, Lightbulb } from "lucide-react";
import PuzzleCard from "./PuzzleCard";

const puzzleTypes = [
  {
    title: "Seating Arrangement",
    description: "Drag characters to their correct seats based on clues about positions, neighbors, and orientations. Circular, linear, and complex layouts await.",
    icon: Users,
    difficulty: "Beginner" as const,
    to: "/puzzle/seating",
    color: "accent" as const,
    available: true,
  },
  {
    title: "Blood Relations",
    description: "Build family trees by connecting character cards with relationship lines. Discover hidden connections through logical deduction.",
    icon: GitBranch,
    difficulty: "Intermediate" as const,
    to: "/puzzle/relations",
    color: "primary" as const,
    available: true,
  },
  {
    title: "Direction Sense",
    description: "Navigate grid-based maps by interpreting movement clues. Trace paths, track orientation, and find your destination.",
    icon: Compass,
    difficulty: "Beginner" as const,
    to: "/puzzle/direction",
    color: "success" as const,
    available: true,
  },
  {
    title: "Coding & Decoding",
    description: "Manipulate letter tiles and symbols to crack encoding patterns. Multiple plausible paths test your pattern recognition.",
    icon: Lock,
    difficulty: "Intermediate" as const,
    to: "/puzzle/coding",
    color: "accent" as const,
    available: true,
  },
  {
    title: "Logic Flow",
    description: "Step through pseudo-code and flow diagrams visually. Predict outputs by observing state changes without writing syntax.",
    icon: Code,
    difficulty: "Advanced" as const,
    to: "/puzzle/logic",
    color: "primary" as const,
    available: true,
  },
  {
    title: "Deduction Puzzles",
    description: "Pin, group, and eliminate clues to solve complex scenarios. Filter information and identify what matters.",
    icon: Lightbulb,
    difficulty: "Advanced" as const,
    to: "/puzzle/deduction",
    color: "success" as const,
    available: true,
  },
];

const PuzzleTypesSection = () => {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Choose Your <span className="text-gradient-accent">Challenge</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each puzzle type targets specific cognitive skills. Master them all to become
            a well-rounded problem solver.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {puzzleTypes.map((puzzle, index) => (
            <div
              key={puzzle.title}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PuzzleCard {...puzzle} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PuzzleTypesSection;
