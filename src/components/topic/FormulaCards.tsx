import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Formula } from '@/types/topic';

interface FormulaCardsProps {
  formulas: Formula[];
}

const FormulaCards = ({ formulas }: FormulaCardsProps) => {
  return (
    <Card className="glass p-6 mb-6">
      <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
        📐 Quick Formulas
      </h3>
      <div className="grid md:grid-cols-2 gap-4">
        {formulas.map((formula, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20"
          >
            <h4 className="font-semibold text-foreground mb-2">{formula.name}</h4>
            <div className="font-mono text-sm bg-secondary/50 p-2 rounded mb-2 text-primary">
              {formula.formula}
            </div>
            {formula.example && (
              <p className="text-xs text-muted-foreground">
                Example: {formula.example}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

export default FormulaCards;
