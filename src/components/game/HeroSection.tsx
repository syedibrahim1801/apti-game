import { Brain, Puzzle, Target, Zap, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      
      {/* Floating shapes */}
      <div className="absolute top-20 right-20 w-16 h-16 border-2 border-accent/30 rounded-xl rotate-12 animate-float" />
      <div className="absolute bottom-32 left-16 w-12 h-12 border-2 border-primary/40 rounded-lg -rotate-6 animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-accent/20 rounded-full animate-float" style={{ animationDelay: "0.5s" }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Train Your Mind, Not Just Your Memory
            </span>
          </div>
          
          {/* Main heading */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <span className="text-foreground">Solve Puzzles.</span>
            <br />
            <span className="text-gradient-gold">Think Sharper.</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Interactive cognitive challenges that transform logical reasoning into 
            hands-on gameplay. No MCQs—just pure problem-solving through drag, drop, 
            and strategic thinking.
          </p>
          
          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/play" className="btn-game group flex items-center gap-2">
              Start Training
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/puzzles" className="btn-game-secondary flex items-center gap-2">
              <Puzzle className="w-5 h-5" />
              Explore Puzzles
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            {[
              { icon: Brain, label: "Puzzle Types", value: "6+" },
              { icon: Target, label: "Skill Levels", value: "Adaptive" },
              { icon: Puzzle, label: "Challenges", value: "1000+" },
              { icon: Zap, label: "Avg. Session", value: "15 min" },
            ].map((stat, index) => (
              <div key={index} className="game-card text-center py-6">
                <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
