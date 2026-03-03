import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Brain, Building2 } from 'lucide-react';
import Header from '@/components/game/Header';
import Footer from '@/components/game/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { quantitativeTopics, logicalTopics } from '@/data/topics';
import { companies } from '@/data/companies';

const Topics = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('quantitative');

  const TopicCard = ({ topic }: { topic: any }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="glass p-6 h-full flex flex-col hover:shadow-lg transition-shadow cursor-pointer"
        onClick={() => navigate(`/topic/${topic.id}`)}>
        <div className="text-4xl mb-4">{topic.icon}</div>
        <h3 className="font-display text-xl font-bold text-foreground mb-2">
          {topic.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 flex-grow">
          {topic.gameTheme}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{topic.totalQuestions} questions</span>
          <span>~{topic.estimatedTime} min</span>
        </div>
      </Card>
    </motion.div>
  );

  const CompanyCard = ({ company }: { company: any }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="glass p-6 h-full flex flex-col hover:shadow-lg transition-shadow cursor-pointer"
        onClick={() => navigate(`/company/${company.id}`)}>
        <div className="text-4xl mb-4">{company.logo}</div>
        <h3 className="font-display text-xl font-bold text-foreground mb-2">
          {company.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 flex-grow">
          {company.description}
        </p>
        <div className="flex items-center justify-between">
          <span className={`text-xs px-2 py-1 rounded ${
            company.difficulty === 'easy' ? 'bg-green-500/20 text-green-500' :
            company.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
            'bg-red-500/20 text-red-500'
          }`}>
            {company.difficulty.toUpperCase()}
          </span>
          <span className="text-xs text-muted-foreground">20 questions</span>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Master <span className="text-gradient-accent">Aptitude</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              33 topics • 60 questions each • Company-based rounds • Gamified learning
            </p>
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-7xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="quantitative" className="gap-2">
                <BookOpen className="w-4 h-4" />
                Quantitative (16)
              </TabsTrigger>
              <TabsTrigger value="logical" className="gap-2">
                <Brain className="w-4 h-4" />
                Logical (17)
              </TabsTrigger>
              <TabsTrigger value="companies" className="gap-2">
                <Building2 className="w-4 h-4" />
                Companies (20)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="quantitative">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {quantitativeTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
              {quantitativeTopics.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">More topics coming soon...</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="logical">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {logicalTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
              {logicalTopics.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">More topics coming soon...</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="companies">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {companies.map((company) => (
                  <CompanyCard key={company.id} company={company} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Topics;
