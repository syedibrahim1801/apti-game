import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Trophy, Zap, Target, Brain, Users, Building2 } from "lucide-react";
import Header from "@/components/game/Header";
import Footer from "@/components/game/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-success/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
            >
              Solve Puzzles.{" "}
              <span className="text-gradient-accent block sm:inline">Think Sharper.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Interactive cognitive challenges that transform logical reasoning into hands-on gameplay. 
              No MCQs—just pure problem-solving through drag, drop, and strategic thinking.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="lg"
                onClick={() => navigate('/topics')}
                className="px-8 py-6 text-lg font-semibold bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                Start Training
                <Zap className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/puzzles')}
                className="px-8 py-6 text-lg font-semibold"
              >
                Explore Puzzles
                <Brain className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto"
            >
              {[
                { icon: Brain, value: "6+", label: "Puzzle Types" },
                { icon: Target, value: "Adaptive", label: "Skill Levels" },
                { icon: Users, value: "1000+", label: "Challenges" },
                { icon: Zap, value: "15 min", label: "Avg. Session" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="glass-card p-6 rounded-2xl text-center"
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Aptitude Training Section */}
      <section className="py-24 bg-gradient-to-b from-background via-secondary/10 to-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Master <span className="text-gradient-accent">Aptitude</span> Skills
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive training with 33 topics, 1980 questions, and real company placement rounds
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: BookOpen, title: "33 Topics", desc: "Quantitative & Logical Reasoning", color: "text-primary", gradient: "from-primary/20 to-primary/5" },
              { icon: Target, title: "60 Questions", desc: "Per topic across 3 difficulty stages", color: "text-accent", gradient: "from-accent/20 to-accent/5" },
              { icon: Building2, title: "20 Companies", desc: "Real placement test patterns", color: "text-success", gradient: "from-success/20 to-success/5" },
              { icon: Trophy, title: "Power-ups", desc: "Hints, skips & score multipliers", color: "text-orange-500", gradient: "from-orange-500/20 to-orange-500/5" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`glass p-6 text-center h-full hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${feature.gradient}`}>
                  <div className="mb-4">
                    <feature.icon className={`w-12 h-12 ${feature.color} mx-auto`} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button
              size="lg"
              onClick={() => navigate('/topics')}
              className="px-12 py-6 text-lg font-semibold"
            >
              Explore Topics 🚀
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Puzzle Types Section */}
      <section className="py-24 bg-secondary/5">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Interactive <span className="text-gradient-primary">Puzzle</span> Library
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              6 unique puzzle types designed to challenge different cognitive skills
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {[
              { title: "Seating Arrangement", desc: "Drag characters to correct seats based on clues", emoji: "🪑", color: "accent" },
              { title: "Blood Relations", desc: "Trace family connections and relationships", emoji: "👨‍👩‍👧", color: "primary" },
              { title: "Direction Sense", desc: "Navigate grid-based maps with movement clues", emoji: "🧭", color: "success" },
              { title: "Coding & Decoding", desc: "Crack encoding patterns with letter tiles", emoji: "🔐", color: "accent" },
              { title: "Logic Flow", desc: "Step through pseudo-code visually", emoji: "💻", color: "primary" },
              { title: "Deduction Puzzles", desc: "Pin, group, and eliminate clues", emoji: "💡", color: "success" }
            ].map((puzzle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass p-6 h-full hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => navigate('/puzzles')}>
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{puzzle.emoji}</div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {puzzle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{puzzle.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/puzzles')}
              className="px-12 py-6 text-lg font-semibold"
            >
              View All Puzzles
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
