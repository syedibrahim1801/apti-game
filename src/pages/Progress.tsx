import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Brain,
  Target,
  Zap,
  TrendingUp,
  Clock,
  Trophy,
  Flame,
  Medal,
  Star,
  Lock,
  Unlock,
  ChevronRight,
  RotateCcw,
  Calendar,
  Gamepad2,
  Award,
  PieChart,
  Activity,
} from "lucide-react";
import Header from "@/components/game/Header";
import Footer from "@/components/game/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  getProgressStats,
  resetProgress,
  formatTime,
  formatDate,
  ProgressStats,
  Achievement,
} from "@/lib/progressTracker";
import { cn } from "@/lib/utils";

// Skill icons mapping
const skillIcons: Record<string, any> = {
  spatialReasoning: Target,
  patternRecognition: PieChart,
  logicalDeduction: Brain,
  decisionSpeed: Zap,
  attentionToDetail: Activity,
};

const skillLabels: Record<string, string> = {
  spatialReasoning: "Spatial Reasoning",
  patternRecognition: "Pattern Recognition",
  logicalDeduction: "Logical Deduction",
  decisionSpeed: "Decision Speed",
  attentionToDetail: "Attention to Detail",
};

const puzzleTypeLabels: Record<string, string> = {
  direction: "Direction Sense",
  coding: "Coding & Decoding",
  logic: "Logic Flow",
  deduction: "Deduction Puzzles",
  seating: "Seating Arrangement",
  relations: "Blood Relations",
};

const puzzleTypeIcons: Record<string, string> = {
  direction: "🧭",
  coding: "🔐",
  logic: "📊",
  deduction: "🔍",
  seating: "💺",
  relations: "👨‍👩‍👧‍👦",
};

// Achievement Card Component
const AchievementCard = ({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) => {
  const isUnlocked = !!achievement.unlockedAt;
  const progressPercent = achievement.target
    ? Math.min(100, ((achievement.progress || 0) / achievement.target) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "relative p-4 rounded-xl border transition-all",
        isUnlocked
          ? "bg-gradient-to-br from-accent/10 to-primary/10 border-accent/30"
          : "bg-secondary/30 border-border/50 opacity-70"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center text-2xl",
            isUnlocked ? "bg-accent/20" : "bg-secondary/50 grayscale"
          )}
        >
          {achievement.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-foreground truncate">
              {achievement.name}
            </h4>
            {isUnlocked && (
              <Unlock className="w-4 h-4 text-green-400 flex-shrink-0" />
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            {achievement.description}
          </p>
          {!isUnlocked && achievement.target && (
            <div className="space-y-1">
              <Progress value={progressPercent} className="h-1.5" />
              <p className="text-[10px] text-muted-foreground">
                {achievement.progress || 0} / {achievement.target}
              </p>
            </div>
          )}
          {isUnlocked && achievement.unlockedAt && (
            <p className="text-[10px] text-accent">
              Unlocked {formatDate(achievement.unlockedAt)}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Recent Activity Item
const ActivityItem = ({
  attempt,
  index,
}: {
  attempt: any;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center gap-4 p-3 rounded-xl bg-secondary/30 border border-border/50"
    >
      <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-xl">
        {puzzleTypeIcons[attempt.puzzleType] || "🧩"}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm truncate">
            {puzzleTypeLabels[attempt.puzzleType] || attempt.puzzleType}
          </span>
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] capitalize",
              attempt.difficulty === "easy" && "border-green-500/50 text-green-400",
              attempt.difficulty === "medium" && "border-yellow-500/50 text-yellow-400",
              attempt.difficulty === "hard" && "border-red-500/50 text-red-400"
            )}
          >
            {attempt.difficulty}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          {formatDate(attempt.timestamp)}
        </p>
      </div>
      <div className="text-right">
        <p className="font-bold text-accent">{attempt.score}</p>
        <p className="text-xs text-muted-foreground">{formatTime(attempt.timeSpent)}</p>
      </div>
    </motion.div>
  );
};

const ProgressPage = () => {
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showResetDialog, setShowResetDialog] = useState(false);

  // Load stats
  useEffect(() => {
    setStats(getProgressStats());
  }, []);

  // Handle reset
  const handleReset = () => {
    resetProgress();
    setStats(getProgressStats());
    setShowResetDialog(false);
  };

  if (!stats) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  // Calculate derived stats
  const unlockedAchievements = stats.achievements.filter((a) => a.unlockedAt);
  const lockedAchievements = stats.achievements.filter((a) => !a.unlockedAt);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4"
            >
              Your <span className="text-gradient-accent">Progress</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Track your cognitive growth and see how your skills evolve over time.
            </motion.p>
          </div>

          {/* Main Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="game-card text-center py-6"
            >
              <Target className="w-8 h-8 text-accent mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">
                {stats.uniquePuzzlesSolved}
              </div>
              <div className="text-sm text-muted-foreground">Puzzles Solved</div>
              <div className="text-xs text-accent mt-1">
                {stats.completionRate}% complete
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="game-card text-center py-6"
            >
              <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">
                {formatTime(stats.totalTimeSpent)}
              </div>
              <div className="text-sm text-muted-foreground">Total Time</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="game-card text-center py-6"
            >
              <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">
                {stats.averageScore || "--"}
              </div>
              <div className="text-sm text-muted-foreground">Avg. Score</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
              className="game-card text-center py-6"
            >
              <Flame className="w-8 h-8 text-orange-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">
                {stats.currentStreak}
                <span className="text-lg text-muted-foreground">/{stats.longestStreak}</span>
              </div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </motion.div>
          </div>

          {/* Tabs Section */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="overview" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="skills" className="gap-2">
                <Brain className="w-4 h-4" />
                <span className="hidden sm:inline">Skills</span>
              </TabsTrigger>
              <TabsTrigger value="achievements" className="gap-2">
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Achievements</span>
              </TabsTrigger>
              <TabsTrigger value="history" className="gap-2">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">History</span>
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Puzzles by Type */}
                <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <Gamepad2 className="w-5 h-5 text-accent" />
                    <h3 className="font-display text-lg font-semibold">Puzzles by Type</h3>
                  </div>
                  <div className="space-y-4">
                    {Object.entries(puzzleTypeLabels).map(([key, label]) => {
                      const count = stats.puzzlesByType[key] || 0;
                      const maxCount = key === 'coding' || key === 'logic' ? 15 : key === 'direction' ? 13 : 12;
                      const percent = (count / maxCount) * 100;
                      return (
                        <div key={key}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="flex items-center gap-2">
                              <span>{puzzleTypeIcons[key]}</span>
                              <span className="text-foreground">{label}</span>
                            </span>
                            <span className="text-muted-foreground">{count}/{maxCount}</span>
                          </div>
                          <Progress value={percent} className="h-2" />
                        </div>
                      );
                    })}
                  </div>
                </Card>

                {/* Puzzles by Difficulty */}
                <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                  <div className="flex items-center gap-3 mb-4">
                    <Medal className="w-5 h-5 text-primary" />
                    <h3 className="font-display text-lg font-semibold">By Difficulty</h3>
                  </div>
                  <div className="space-y-6">
                    {["easy", "medium", "hard"].map((diff) => {
                      const count = stats.puzzlesByDifficulty[diff] || 0;
                      const colors = {
                        easy: "from-green-500 to-green-600",
                        medium: "from-yellow-500 to-orange-500",
                        hard: "from-red-500 to-rose-600",
                      };
                      return (
                        <div key={diff} className="text-center">
                          <div
                            className={cn(
                              "w-20 h-20 mx-auto rounded-full bg-gradient-to-br flex items-center justify-center mb-2",
                              colors[diff as keyof typeof colors]
                            )}
                          >
                            <span className="text-2xl font-bold text-white">{count}</span>
                          </div>
                          <p className="text-sm capitalize text-foreground">{diff}</p>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>

              {/* Quick Skills Preview */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Brain className="w-5 h-5 text-accent" />
                    <h3 className="font-display text-lg font-semibold">Cognitive Skills</h3>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setActiveTab("skills")}>
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {Object.entries(stats.skills).map(([key, value]) => {
                    const Icon = skillIcons[key] || Brain;
                    return (
                      <div key={key} className="text-center">
                        <div className="relative w-16 h-16 mx-auto mb-2">
                          <svg className="w-full h-full -rotate-90">
                            <circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                              className="text-secondary"
                            />
                            <circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                              strokeDasharray={`${(value / 100) * 176} 176`}
                              className="text-accent transition-all duration-1000"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-accent" />
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">{skillLabels[key]}</p>
                        <p className="text-sm font-bold text-foreground">{value}%</p>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </TabsContent>

            {/* Skills Tab */}
            <TabsContent value="skills">
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                <div className="flex items-center gap-3 mb-6">
                  <Brain className="w-6 h-6 text-primary" />
                  <h2 className="font-display text-xl font-semibold">Cognitive Skills</h2>
                </div>

                <div className="space-y-6">
                  {Object.entries(stats.skills).map(([key, value], index) => {
                    const Icon = skillIcons[key] || Brain;
                    const descriptions: Record<string, string> = {
                      spatialReasoning: "Navigate and visualize movement in space",
                      patternRecognition: "Identify and decode hidden patterns",
                      logicalDeduction: "Draw conclusions through systematic reasoning",
                      decisionSpeed: "Make accurate decisions quickly",
                      attentionToDetail: "Notice subtle clues without assistance",
                    };
                    return (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 rounded-xl bg-secondary/30 border border-border/50"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-accent" />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <h4 className="font-medium text-foreground">{skillLabels[key]}</h4>
                              <span className="text-lg font-bold text-accent">{value}%</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {descriptions[key]}
                            </p>
                            <div className="h-3 rounded-full bg-secondary overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-accent to-primary"
                                initial={{ width: 0 }}
                                animate={{ width: `${value}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {stats.uniquePuzzlesSolved === 0 && (
                  <p className="text-center text-muted-foreground text-sm mt-8">
                    Complete puzzles to unlock your skill profile!
                  </p>
                )}
              </Card>
            </TabsContent>

            {/* Achievements Tab */}
            <TabsContent value="achievements">
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-6 h-6 text-yellow-500" />
                    <h2 className="font-display text-xl font-semibold">Achievements</h2>
                  </div>
                  <Badge variant="outline" className="text-accent border-accent/50">
                    {unlockedAchievements.length} / {stats.achievements.length} Unlocked
                  </Badge>
                </div>

                {/* Unlocked Achievements */}
                {unlockedAchievements.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                      <Unlock className="w-4 h-4" /> Unlocked
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {unlockedAchievements.map((achievement, index) => (
                        <AchievementCard
                          key={achievement.id}
                          achievement={achievement}
                          index={index}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Locked Achievements */}
                {lockedAchievements.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
                      <Lock className="w-4 h-4" /> Locked
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {lockedAchievements.map((achievement, index) => (
                        <AchievementCard
                          key={achievement.id}
                          achievement={achievement}
                          index={index}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history">
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-accent" />
                    <h2 className="font-display text-xl font-semibold">Recent Activity</h2>
                  </div>
                  <Dialog open={showResetDialog} onOpenChange={setShowResetDialog}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="text-destructive">
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Reset All Progress?</DialogTitle>
                        <DialogDescription>
                          This will permanently delete all your puzzle history, achievements,
                          and skill progress. This action cannot be undone.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button variant="destructive" onClick={handleReset}>
                          Reset Everything
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                {stats.recentAttempts.length > 0 ? (
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-3">
                      {stats.recentAttempts.map((attempt, index) => (
                        <ActivityItem key={index} attempt={attempt} index={index} />
                      ))}
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="text-center py-12">
                    <Gamepad2 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">No puzzle history yet</p>
                    <p className="text-sm text-muted-foreground/70 mt-1">
                      Complete some puzzles to see your activity here!
                    </p>
                  </div>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProgressPage;
