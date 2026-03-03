import { Users, GitBranch, Compass, Lock, Code, Lightbulb } from "lucide-react";
import Header from "@/components/game/Header";
import Footer from "@/components/game/Footer";
import PuzzleCard from "@/components/game/PuzzleCard";

const puzzleTypes = [
  {
    title: "Seating Arrangement",
    description: "Drag characters to their correct seats based on clues about positions, neighbors, and orientations.",
    icon: Users,
    difficulty: "Beginner" as const,
    to: "/puzzle/seating",
    color: "accent" as const,
    available: true,
  },
  {
    title: "Blood Relations",
    description: "Trace family connections by identifying relationships between highlighted members.",
    icon: GitBranch,
    difficulty: "Intermediate" as const,
    to: "/puzzle/relations",
    color: "primary" as const,
    available: true,
  },
  {
    title: "Direction Sense",
    description: "Navigate grid-based maps by interpreting movement clues.",
    icon: Compass,
    difficulty: "Beginner" as const,
    to: "/puzzle/direction",
    color: "success" as const,
    available: true,
  },
  {
    title: "Coding & Decoding",
    description: "Manipulate letter tiles and symbols to crack encoding patterns.",
    icon: Lock,
    difficulty: "Intermediate" as const,
    to: "/puzzle/coding",
    color: "accent" as const,
    available: true,
  },
  {
    title: "Logic Flow",
    description: "Step through pseudo-code and flow diagrams visually.",
    icon: Code,
    difficulty: "Advanced" as const,
    to: "/puzzle/logic",
    color: "primary" as const,
    available: true,
  },
  {
    title: "Deduction Puzzles",
    description: "Pin, group, and eliminate clues to solve complex scenarios.",
    icon: Lightbulb,
    difficulty: "Advanced" as const,
    to: "/puzzle/deduction",
    color: "success" as const,
    available: true,
  },
];

const PuzzlesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Puzzle <span className="text-gradient-accent">Library</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose a puzzle type to start training. Each category targets different cognitive skills.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
      </main>

      <Footer />
    </div>
  );
};

export default PuzzlesPage;
