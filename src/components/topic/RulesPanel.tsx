import { motion } from 'framer-motion';
import { Clock, Star, X, Flame, Brain } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface RulesPanelProps {
  rules: string[];
}

const RulesPanel = ({ rules }: RulesPanelProps) => {
  const getIcon = (rule: string) => {
    if (rule.includes('Timer')) return <Clock className="w-5 h-5" />;
    if (rule.includes('points')) return <Star className="w-5 h-5" />;
    if (rule.includes('Wrong')) return <X className="w-5 h-5" />;
    if (rule.includes('Streak')) return <Flame className="w-5 h-5" />;
    if (rule.includes('Unlock')) return <Brain className="w-5 h-5" />;
    return <Star className="w-5 h-5" />;
  };

  return (
    <Card className="glass p-6 mb-6">
      <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        📜 Game Rules
      </h3>
      <div className="space-y-3">
        {rules.map((rule, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="text-primary mt-0.5">
              {getIcon(rule)}
            </div>
            <p className="text-foreground">{rule}</p>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

export default RulesPanel;
