import { Company } from '@/types/topic';

export const companies: Company[] = [
  {
    id: 'zoho',
    name: 'Zoho',
    logo: '🔷',
    description: 'Master Zoho\'s aptitude round with mixed logical and quantitative questions',
    difficulty: 'hard'
  },
  {
    id: 'tcs',
    name: 'TCS',
    logo: '💼',
    description: 'Clear TCS NQT with focus on fundamentals and speed',
    difficulty: 'medium'
  },
  {
    id: 'infosys',
    name: 'Infosys',
    logo: '🏢',
    description: 'Crack Infosys with strong logical reasoning skills',
    difficulty: 'medium'
  },
  {
    id: 'wipro',
    name: 'Wipro',
    logo: '⚡',
    description: 'Excel in Wipro\'s balanced aptitude test',
    difficulty: 'medium'
  },
  {
    id: 'accenture',
    name: 'Accenture',
    logo: '🎯',
    description: 'Ace Accenture with quick problem-solving',
    difficulty: 'easy'
  },
  {
    id: 'cognizant',
    name: 'Cognizant',
    logo: '🧠',
    description: 'Conquer Cognizant\'s comprehensive test',
    difficulty: 'medium'
  },
  {
    id: 'capgemini',
    name: 'Capgemini',
    logo: '💎',
    description: 'Master Capgemini\'s analytical challenges',
    difficulty: 'medium'
  },
  {
    id: 'hcl',
    name: 'HCL',
    logo: '🔧',
    description: 'Clear HCL with technical aptitude',
    difficulty: 'easy'
  },
  {
    id: 'ibm',
    name: 'IBM',
    logo: '🖥️',
    description: 'Excel in IBM\'s advanced reasoning test',
    difficulty: 'hard'
  },
  {
    id: 'deloitte',
    name: 'Deloitte',
    logo: '📈',
    description: 'Ace Deloitte\'s consulting-focused aptitude',
    difficulty: 'hard'
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: '📦',
    description: 'Crack Amazon\'s problem-solving round',
    difficulty: 'hard'
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    logo: '🪟',
    description: 'Master Microsoft\'s logical challenges',
    difficulty: 'hard'
  },
  {
    id: 'google',
    name: 'Google',
    logo: '🔍',
    description: 'Conquer Google\'s analytical aptitude',
    difficulty: 'hard'
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    logo: '🛍️',
    description: 'Excel in Flipkart\'s e-commerce aptitude',
    difficulty: 'medium'
  },
  {
    id: 'oracle',
    name: 'Oracle',
    logo: '🗄️',
    description: 'Clear Oracle\'s technical reasoning',
    difficulty: 'hard'
  },
  {
    id: 'freshworks',
    name: 'Freshworks',
    logo: '🌱',
    description: 'Ace Freshworks\' startup-style test',
    difficulty: 'medium'
  },
  {
    id: 'tech-mahindra',
    name: 'Tech Mahindra',
    logo: '🚗',
    description: 'Master Tech Mahindra\'s comprehensive round',
    difficulty: 'medium'
  },
  {
    id: 'mindtree',
    name: 'Mindtree',
    logo: '🌳',
    description: 'Clear Mindtree with balanced skills',
    difficulty: 'medium'
  },
  {
    id: 'lt',
    name: 'L&T',
    logo: '🏗️',
    description: 'Excel in L&T\'s engineering aptitude',
    difficulty: 'medium'
  },
  {
    id: 'paypal',
    name: 'PayPal',
    logo: '💳',
    description: 'Crack PayPal\'s fintech aptitude',
    difficulty: 'hard'
  }
];

export const getCompanyById = (id: string) => companies.find(c => c.id === id);
