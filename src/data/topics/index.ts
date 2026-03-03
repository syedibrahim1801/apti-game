import { TopicContent } from '@/types/topic';
import { dataInterpretationTopic } from './dataInterpretation';
import { seatingArrangementTopic } from './seatingArrangement';

// Import all 33 topics (we'll create them progressively)
// Currently implemented: 2/33

export const allTopics: TopicContent[] = [
  dataInterpretationTopic,
  seatingArrangementTopic,
  // Add remaining 31 topics here
  // TODO: Create topic files for:
  // Quantitative: Area & Volume, SI & CI, Time Speed Distance, Time & Work,
  //               Ratio & Proportion, Profit & Loss, Percentages, Averages,
  //               HCF & LCM, Simplification, Mixture & Allegation, Mensuration,
  //               Trigonometry, Algebra, Geometry
  // Logical: Syllogism, Blood Relations, Puzzles, Mathematical Operations,
  //          Argument & Assumption, Coding-Decoding, Data Sufficiency,
  //          Order & Ranking, Alphanumeric Series, Directions,
  //          Paper/Mirror/Water Image, Odd One Out, Analogy,
  //          Alphabet Series, Venn Diagram, Clock & Calendar
];

export const quantitativeTopics = allTopics.filter(t => t.category === 'quantitative');
export const logicalTopics = allTopics.filter(t => t.category === 'logical');

export const getTopicById = (id: string) => allTopics.find(t => t.id === id);
export const getTopicsByCategory = (category: 'quantitative' | 'logical') => 
  allTopics.filter(t => t.category === category);
