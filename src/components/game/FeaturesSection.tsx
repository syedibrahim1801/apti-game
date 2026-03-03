import {
  MousePointerClick,
  BarChart3,
  RefreshCw,
  Shield,
  Timer,
  Sparkles,
  Trophy,
  Brain
} from "lucide-react";

const features = [
  {
    icon: MousePointerClick,
    title: "Interactive Gameplay",
    description: "Forget static quizzes. Drag, drop, connect, and manipulate elements to solve puzzles. Our hands-on approach builds stronger neural connections.",
  },
  {
    icon: Trophy,
    title: "Progress Tracking",
    description: "Your growth visualized. Earn achievements, maintain daily streaks, and watch your skill mastery evolve with detailed analytics.",
  },
  {
    icon: Brain,
    title: "Cognitive Profiling",
    description: "We analyze your performance across 5 key dimensions: Spatial Reasoning, Pattern Recognition, Deduction, Speed, and Attention to Detail.",
  },
  {
    icon: RefreshCw,
    title: "Visual Replay",
    description: "Review your solution path step-by-step. Identify where your logic diverged to learn from mistakes.",
  },
  {
    icon: Shield,
    title: "Anti-Guessing System",
    description: "Our puzzles detect random guessing. Success requires genuine reasoning and logical proofs.",
  },
  {
    icon: Sparkles,
    title: "Adaptive Challenges",
    description: "From beginner basics to expert-level paradoxes, the difficulty scales with your mastery.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/5 via-background to-background opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/50 text-xs font-medium text-muted-foreground mb-6">
            <Sparkles className="w-3 h-3 text-accent" />
            <span>Built for Growth</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Why <span className="text-gradient-gold">MindForge</span>?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Most brain games are just memory tests in disguise. We've built a platform
            where legitimate <span className="text-foreground font-medium">logical reasoning</span> is the only way to win.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-8 rounded-3xl bg-card border border-border/50 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity inset-0 rounded-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="p-3 rounded-2xl bg-secondary w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-accent" />
                </div>

                <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
