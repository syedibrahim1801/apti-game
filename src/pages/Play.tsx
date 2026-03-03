import { Link } from "react-router-dom";
import { Play, ChevronRight, Target, Zap, Brain } from "lucide-react";
import Header from "@/components/game/Header";
import Footer from "@/components/game/Footer";

const quickPlayOptions = [
  {
    title: "Seating Arrangement",
    description: "Start with a classic arrangement puzzle",
    to: "/puzzle/seating",
    icon: Target,
    available: true,
  },
  {
    title: "Random Challenge",
    description: "Get a random puzzle from any category",
    to: "/puzzle/seating",
    icon: Zap,
    available: true,
  },
  {
    title: "Daily Challenge",
    description: "Complete today's unique challenge",
    to: "/puzzle/seating",
    icon: Brain,
    available: true,
  },
];

const PlayPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Ready to <span className="text-gradient-gold">Train</span>?
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose a quick play option or select a specific puzzle from the library.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            {quickPlayOptions.map((option, index) => (
              <Link
                key={option.title}
                to={option.to}
                className="game-card group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <option.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {option.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {option.description}
                </p>
                <div className="flex items-center text-accent text-sm font-medium group-hover:gap-2 transition-all">
                  <Play className="w-4 h-4 mr-1" />
                  Play Now
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/puzzles"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              Or browse all puzzle types
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PlayPage;
