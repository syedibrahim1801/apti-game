import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, Star, Clock, Target } from 'lucide-react';
import QuestionCard from '@/components/topic/QuestionCard';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getTopicById } from '@/data/topics';
import { DifficultyLevel } from '@/types/topic';
import { streakBonuses } from '@/data/gamification';

const TopicPlay = () => {
  const { topicId, level } = useParams();
  const navigate = useNavigate();
  
  const topic = getTopicById(topicId || '');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [startTime] = useState(Date.now());
  const [completed, setCompleted] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [doubleScoreActive, setDoubleScoreActive] = useState(false);

  // Mock power-ups - in real app, fetch from user inventory
  const [powerUps, setPowerUps] = useState([
    { id: 'hint', count: 3 },
    { id: 'skip', count: 2 },
    { id: 'double-score', count: 1 }
  ]);

  if (!topic || !level) {
    return <div>Topic not found</div>;
  }

  const stage = topic.stages[level as DifficultyLevel];
  const questions = stage.questions;
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswer = (selectedOption: number) => {
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setMaxStreak(Math.max(maxStreak, newStreak));

      // Calculate points
      let points = 10;
      if (doubleScoreActive) {
        points *= 2;
        setDoubleScoreActive(false);
      }

      // Streak bonus
      if (streakBonuses[newStreak as keyof typeof streakBonuses]) {
        points += streakBonuses[newStreak as keyof typeof streakBonuses];
      }

      setScore(score + points);
    } else {
      setStreak(0);
    }

    // Reset eliminated options
    setEliminatedOptions([]);

    // Move to next question or complete
    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => setCurrentQuestionIndex(currentQuestionIndex + 1), 1000);
    } else {
      setTimeout(() => setCompleted(true), 1000);
    }
  };

  const handleUsePowerUp = (powerUpId: string) => {
    const powerUp = powerUps.find(p => p.id === powerUpId);
    if (!powerUp || powerUp.count === 0) return;

    switch (powerUpId) {
      case 'hint':
        // Eliminate 2 wrong options
        const wrongOptions = currentQuestion.options
          .map((_, index) => index)
          .filter(index => index !== currentQuestion.correctAnswer);
        const toEliminate = wrongOptions.slice(0, 2);
        setEliminatedOptions(toEliminate);
        break;
      
      case 'skip':
        handleAnswer(-1); // Skip without penalty
        break;
      
      case 'double-score':
        setDoubleScoreActive(true);
        break;
    }

    // Decrease power-up count
    setPowerUps(powerUps.map(p => 
      p.id === powerUpId ? { ...p, count: p.count - 1 } : p
    ));
  };

  if (completed) {
    const totalTime = Math.floor((Date.now() - startTime) / 1000);
    const correctAnswers = answers.filter(a => a).length;
    const percentage = Math.round((correctAnswers / questions.length) * 100);
    const passed = percentage >= stage.requiredScore;

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="glass p-8 text-center">
            <div className="text-6xl mb-6">
              {passed ? '🎉' : '💪'}
            </div>
            
            <h1 className="font-display text-4xl font-bold text-foreground mb-4">
              {passed ? 'Stage Complete!' : 'Keep Practicing!'}
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="glass-card p-4 rounded-xl">
                <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{score}</p>
                <p className="text-sm text-muted-foreground">Points</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Target className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{percentage}%</p>
                <p className="text-sm text-muted-foreground">Accuracy</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Clock className="w-8 h-8 text-success mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{Math.floor(totalTime / 60)}:{(totalTime % 60).toString().padStart(2, '0')}</p>
                <p className="text-sm text-muted-foreground">Time</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Star className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{maxStreak}</p>
                <p className="text-sm text-muted-foreground">Max Streak</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => navigate(`/topic/${topicId}`)}
              >
                Back to Topic
              </Button>
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
              {passed && (
                <Button
                  variant="default"
                  onClick={() => {
                    const nextLevel = level === 'basic' ? 'intermediate' : 'advanced';
                    navigate(`/topic/${topicId}/play/${nextLevel}`);
                  }}
                >
                  Next Stage →
                </Button>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate(`/topic/${topicId}`)}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Exit
          </Button>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-accent" />
              <span className="font-bold text-foreground">{score}</span>
            </div>
            <div className="text-sm text-muted-foreground capitalize">
              {level} Stage
            </div>
          </div>
        </div>

        {/* Question */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          onUsePowerUp={handleUsePowerUp}
          availablePowerUps={powerUps}
          streak={streak}
          eliminatedOptions={eliminatedOptions}
        />
      </div>
    </div>
  );
};

export default TopicPlay;
