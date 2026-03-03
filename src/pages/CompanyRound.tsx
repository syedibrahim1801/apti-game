import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, Clock, Target, Zap, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import QuestionCard from '@/components/topic/QuestionCard';
import { getCompanyRound } from '@/data/companyRounds';
import { getCompanyById } from '@/data/companies';
import { streakBonuses } from '@/data/gamification';

const CompanyRound = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  
  const companyRound = getCompanyRound(companyId || '');
  const company = getCompanyById(companyId || '');
  
  const [showIntro, setShowIntro] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [startTime, setStartTime] = useState<number>(0);
  const [totalTimeLeft, setTotalTimeLeft] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [doubleScoreActive, setDoubleScoreActive] = useState(false);

  const [powerUps, setPowerUps] = useState([
    { id: 'hint', count: 2 },
    { id: 'skip', count: 1 },
    { id: 'double-score', count: 1 }
  ]);

  useEffect(() => {
    if (companyRound && !showIntro && startTime === 0) {
      setStartTime(Date.now());
      setTotalTimeLeft(companyRound.timeLimit);
    }
  }, [showIntro, companyRound, startTime]);

  useEffect(() => {
    if (!showIntro && !completed && totalTimeLeft > 0) {
      const timer = setInterval(() => {
        setTotalTimeLeft(prev => {
          if (prev <= 1) {
            setCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showIntro, completed, totalTimeLeft]);

  if (!companyRound || !company) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="glass p-8 text-center">
          <p className="text-foreground mb-4">Company round not found or not yet available</p>
          <Button onClick={() => navigate('/topics')}>
            Back to Topics
          </Button>
        </Card>
      </div>
    );
  }

  if (companyRound.questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="glass p-8 text-center max-w-md">
          <div className="text-6xl mb-4">{company.logo}</div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">
            {company.name} Round
          </h2>
          <p className="text-muted-foreground mb-6">
            This company round is coming soon! We're preparing questions based on {company.name}'s actual placement patterns.
          </p>
          <Button onClick={() => navigate('/topics')}>
            Back to Topics
          </Button>
        </Card>
      </div>
    );
  }

  const questions = companyRound.questions;
  const currentQuestion = questions[currentQuestionIndex];

  const handleStartRound = () => {
    setShowIntro(false);
  };

  const handleAnswer = (selectedOption: number) => {
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setMaxStreak(Math.max(maxStreak, newStreak));

      let points = 10;
      if (doubleScoreActive) {
        points *= 2;
        setDoubleScoreActive(false);
      }

      if (streakBonuses[newStreak as keyof typeof streakBonuses]) {
        points += streakBonuses[newStreak as keyof typeof streakBonuses];
      }

      setScore(score + points);
    } else {
      setStreak(0);
    }

    setEliminatedOptions([]);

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
        const wrongOptions = currentQuestion.options
          .map((_, index) => index)
          .filter(index => index !== currentQuestion.correctAnswer);
        const toEliminate = wrongOptions.slice(0, 2);
        setEliminatedOptions(toEliminate);
        break;
      
      case 'skip':
        handleAnswer(-1);
        break;
      
      case 'double-score':
        setDoubleScoreActive(true);
        break;
    }

    setPowerUps(powerUps.map(p => 
      p.id === powerUpId ? { ...p, count: p.count - 1 } : p
    ));
  };

  // Intro Screen
  if (showIntro) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="glass p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-8xl mb-6"
            >
              {company.logo}
            </motion.div>

            <h1 className="font-display text-4xl font-bold text-foreground mb-4">
              Welcome to {company.name} Round! 🎯
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              {company.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="glass-card p-4 rounded-xl">
                <Target className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">20</p>
                <p className="text-sm text-muted-foreground">Questions</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Clock className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">
                  {Math.floor(companyRound.timeLimit / 60)} min
                </p>
                <p className="text-sm text-muted-foreground">Time Limit</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Trophy className="w-8 h-8 text-success mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{companyRound.passingScore}%</p>
                <p className="text-sm text-muted-foreground">To Pass</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Zap className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">
                  {company.difficulty.toUpperCase()}
                </p>
                <p className="text-sm text-muted-foreground">Difficulty</p>
              </div>
            </div>

            <div className="bg-secondary/30 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                📜 Rules
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>⏱️ Complete all 20 questions within the time limit</li>
                <li>⭐ +10 points per correct answer</li>
                <li>🔥 Streak bonuses for consecutive correct answers</li>
                <li>💡 Limited power-ups available</li>
                <li>🎯 Score {companyRound.passingScore}% or more to clear this round</li>
              </ul>
            </div>

            <Button
              size="lg"
              onClick={handleStartRound}
              className="px-12 py-6 text-lg font-semibold"
            >
              Start Round 🚀
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Results Screen
  if (completed) {
    const totalTime = companyRound.timeLimit - totalTimeLeft;
    const correctAnswers = answers.filter(a => a).length;
    const percentage = Math.round((correctAnswers / questions.length) * 100);
    const passed = percentage >= companyRound.passingScore;

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full"
        >
          <Card className="glass p-8 text-center">
            <div className="text-8xl mb-6">
              {passed ? '🎉' : '💪'}
            </div>
            
            <h1 className="font-display text-4xl font-bold text-foreground mb-2">
              {passed ? `${company.name} Round Cleared!` : 'Keep Practicing!'}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8">
              {passed 
                ? `Congratulations! You've qualified for ${company.name}` 
                : `You need ${companyRound.passingScore}% to pass. Try again!`}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="glass-card p-4 rounded-xl">
                <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{score}</p>
                <p className="text-sm text-muted-foreground">Points</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Target className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className={`text-2xl font-bold ${passed ? 'text-success' : 'text-destructive'}`}>
                  {percentage}%
                </p>
                <p className="text-sm text-muted-foreground">Accuracy</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Clock className="w-8 h-8 text-success mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">
                  {Math.floor(totalTime / 60)}:{(totalTime % 60).toString().padStart(2, '0')}
                </p>
                <p className="text-sm text-muted-foreground">Time Taken</p>
              </div>
              <div className="glass-card p-4 rounded-xl">
                <Zap className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{maxStreak}</p>
                <p className="text-sm text-muted-foreground">Max Streak</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => navigate('/topics')}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Topics
              </Button>
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
              {passed && (
                <Button
                  variant="default"
                  onClick={() => navigate('/topics')}
                  className="bg-success hover:bg-success/90"
                >
                  Next Company →
                </Button>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Gameplay Screen
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
  const timePercentage = (totalTimeLeft / companyRound.timeLimit) * 100;

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            onClick={() => {
              if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
                navigate('/topics');
              }
            }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Exit
          </Button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50">
              <Building2 className="w-4 h-4 text-primary" />
              <span className="font-semibold text-foreground">{company.name}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50">
              <Trophy className="w-4 h-4 text-accent" />
              <span className="font-bold text-foreground">{score}</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <div className="flex items-center gap-2">
              <Clock className={`w-4 h-4 ${totalTimeLeft <= 60 ? 'text-destructive' : 'text-accent'}`} />
              <span className={`font-mono font-bold ${totalTimeLeft <= 60 ? 'text-destructive' : 'text-foreground'}`}>
                {Math.floor(totalTimeLeft / 60)}:{(totalTimeLeft % 60).toString().padStart(2, '0')}
              </span>
            </div>
          </div>
          <Progress value={progressPercentage} className="mb-2" />
          <Progress value={timePercentage} className="h-1" />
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

export default CompanyRound;
