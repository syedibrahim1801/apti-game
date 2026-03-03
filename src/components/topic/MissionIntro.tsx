import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Target, Trophy, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MissionIntroProps {
  topicTitle: string;
  gameTheme: string;
  onStart: () => void;
}

const MissionIntro = ({ topicTitle, gameTheme, onStart }: MissionIntroProps) => {
  const [show, setShow] = useState(true);

  const handleStart = () => {
    setShow(false);
    setTimeout(onStart, 500);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="glass rounded-3xl p-8 max-w-2xl mx-4 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-block mb-6"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Rocket className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl font-bold text-foreground mb-4"
            >
              Welcome Player! 🚀
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <h2 className="text-2xl font-semibold text-gradient-accent mb-2">
                {topicTitle}
              </h2>
              <p className="text-xl text-muted-foreground">
                {gameTheme}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-4 mb-8"
            >
              <div className="glass-card p-4 rounded-xl">
                <Target className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Clear this round</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Unlock rewards</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Zap className="w-8 h-8 text-success mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Next challenge</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                onClick={handleStart}
                size="lg"
                className="px-12 py-6 text-lg font-semibold"
              >
                Start Mission 🎯
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MissionIntro;
