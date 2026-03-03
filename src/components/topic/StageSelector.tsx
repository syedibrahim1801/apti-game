import { motion } from 'framer-motion';
import { Lock, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DifficultyLevel } from '@/types/topic';

interface StageSelectorProps {
  stages: {
    level: DifficultyLevel;
    unlocked: boolean;
    completed: boolean;
    score?: number;
  }[];
  onSelectStage: (level: DifficultyLevel) => void;
}

const StageSelector = ({ stages, onSelectStage }: StageSelectorProps) => {
  const getStageColor = (level: DifficultyLevel) => {
    switch (level) {
      case 'basic': return 'from-green-500 to-green-600';
      case 'intermediate': return 'from-yellow-500 to-orange-500';
      case 'advanced': return 'from-red-500 to-pink-600';
    }
  };

  const getStageEmoji = (level: DifficultyLevel) => {
    switch (level) {
      case 'basic': return '🟢';
      case 'intermediate': return '🟡';
      case 'advanced': return '🔴';
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-8">
      {stages.map((stage, index) => (
        <motion.div
          key={stage.level}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className={`glass p-6 relative overflow-hidden ${!stage.unlocked ? 'opacity-60' : ''}`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${getStageColor(stage.level)} opacity-10`} />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{getStageEmoji(stage.level)}</span>
                {stage.completed && (
                  <CheckCircle className="w-6 h-6 text-success" />
                )}
                {!stage.unlocked && (
                  <Lock className="w-6 h-6 text-muted-foreground" />
                )}
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-2 capitalize">
                Stage {index + 1}: {stage.level}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4">
                20 Questions • {stage.level === 'basic' ? '45-60s' : stage.level === 'intermediate' ? '60-90s' : '90-120s'} per question
              </p>

              {stage.score !== undefined && (
                <div className="mb-4 p-2 rounded bg-secondary/50">
                  <p className="text-sm text-foreground">
                    Best Score: <span className="font-bold text-primary">{stage.score}%</span>
                  </p>
                </div>
              )}

              <Button
                onClick={() => onSelectStage(stage.level)}
                disabled={!stage.unlocked}
                className="w-full"
                variant={stage.completed ? 'outline' : 'default'}
              >
                {stage.completed ? 'Play Again' : stage.unlocked ? 'Start Stage' : 'Locked'}
              </Button>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default StageSelector;
