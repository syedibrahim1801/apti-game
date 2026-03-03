import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen } from 'lucide-react';
import Header from '@/components/game/Header';
import Footer from '@/components/game/Footer';
import MissionIntro from '@/components/topic/MissionIntro';
import FormulaCards from '@/components/topic/FormulaCards';
import ShortcutMethods from '@/components/topic/ShortcutMethods';
import RulesPanel from '@/components/topic/RulesPanel';
import StageSelector from '@/components/topic/StageSelector';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getTopicById } from '@/data/topics';

const TopicLearning = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [showIntro, setShowIntro] = useState(true);
  const [showLearning, setShowLearning] = useState(false);

  const topic = getTopicById(topicId || '');

  if (!topic) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Topic not found</p>
      </div>
    );
  }

  // Mock progress data - in real app, fetch from localStorage/API
  const stagesProgress = [
    { level: 'basic' as const, unlocked: true, completed: false },
    { level: 'intermediate' as const, unlocked: false, completed: false },
    { level: 'advanced' as const, unlocked: false, completed: false }
  ];

  const handleStartMission = () => {
    setShowIntro(false);
    setShowLearning(true);
  };

  const handleSelectStage = (level: string) => {
    navigate(`/topic/${topicId}/play/${level}`);
  };

  if (showIntro) {
    return (
      <MissionIntro
        topicTitle={topic.title}
        gameTheme={topic.gameTheme}
        onStart={handleStartMission}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Back button */}
          <Button
            variant="ghost"
            onClick={() => navigate('/topics')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Topics
          </Button>

          {/* Topic header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="text-6xl mb-4">{topic.icon}</div>
            <h1 className="font-display text-4xl font-bold text-foreground mb-2">
              {topic.title}
            </h1>
            <p className="text-xl text-gradient-accent mb-4">{topic.gameTheme}</p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {topic.concept}
            </p>
          </motion.div>

          {/* Learning content */}
          {showLearning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="max-w-5xl mx-auto mb-12">
                <RulesPanel rules={topic.rules} />
                <FormulaCards formulas={topic.formulas} />
                <ShortcutMethods methods={topic.methods} />
              </div>

              {/* Stage selection */}
              <div className="max-w-6xl mx-auto">
                <h2 className="font-display text-3xl font-bold text-center text-foreground mb-8">
                  Choose Your Stage
                </h2>
                <StageSelector
                  stages={stagesProgress}
                  onSelectStage={handleSelectStage}
                />
              </div>
            </motion.div>
          )}

          {!showLearning && (
            <div className="text-center">
              <Button
                size="lg"
                onClick={() => setShowLearning(true)}
                className="px-12 py-6 text-lg"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Start Learning
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TopicLearning;
