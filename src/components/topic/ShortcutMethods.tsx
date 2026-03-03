import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Zap } from 'lucide-react';
import { ShortcutMethod } from '@/types/topic';

interface ShortcutMethodsProps {
  methods: ShortcutMethod[];
}

const ShortcutMethods = ({ methods }: ShortcutMethodsProps) => {
  return (
    <Card className="glass p-6 mb-6">
      <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        <Zap className="w-5 h-5 text-accent" />
        Shortcut Methods
      </h3>
      <div className="space-y-4">
        {methods.map((method, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            className="p-4 rounded-xl bg-gradient-to-r from-accent/10 to-success/10 border border-accent/20"
          >
            <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
              <span className="text-accent">⚡</span>
              {method.title}
            </h4>
            <p className="text-sm text-muted-foreground mb-2">
              {method.description}
            </p>
            {method.example && (
              <div className="text-xs bg-secondary/50 p-2 rounded text-foreground">
                💡 {method.example}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

export default ShortcutMethods;
