// Blood Relations Puzzle Data Types and Scenarios

export interface FamilyMember {
  id: string;
  name: string;
  gender: "male" | "female";
  avatar: string;
  generation: number; // 0 = oldest, higher = younger
  position: number; // horizontal position in generation
}

export interface FamilyRelation {
  from: string; // member id
  to: string; // member id
  type: "spouse" | "parent" | "child" | "sibling";
}

export interface BloodRelationsPuzzle {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  members: FamilyMember[];
  relations: FamilyRelation[];
  questionPairs: QuestionPair[];
}

export interface QuestionPair {
  id: string;
  person1Id: string;
  person2Id: string;
  correctAnswer: string;
  options: string[];
  pathExplanation: string;
}

// Avatar definitions with distinct visuals per role
export const avatarStyles = {
  grandfather: { bg: "from-slate-600 to-slate-700", icon: "👴" },
  grandmother: { bg: "from-purple-600 to-purple-700", icon: "👵" },
  father: { bg: "from-blue-600 to-blue-700", icon: "👨" },
  mother: { bg: "from-pink-600 to-pink-700", icon: "👩" },
  uncle: { bg: "from-teal-600 to-teal-700", icon: "👨" },
  aunt: { bg: "from-rose-600 to-rose-700", icon: "👩" },
  son: { bg: "from-cyan-600 to-cyan-700", icon: "👦" },
  daughter: { bg: "from-fuchsia-600 to-fuchsia-700", icon: "👧" },
  cousin_male: { bg: "from-emerald-600 to-emerald-700", icon: "👦" },
  cousin_female: { bg: "from-amber-600 to-amber-700", icon: "👧" },
};

// Relationship options for the player to choose from
export const relationshipOptions = [
  "Father",
  "Mother", 
  "Son",
  "Daughter",
  "Brother",
  "Sister",
  "Grandfather",
  "Grandmother",
  "Grandson",
  "Granddaughter",
  "Uncle",
  "Aunt",
  "Nephew",
  "Niece",
  "Cousin",
  "Father-in-law",
  "Mother-in-law",
  "Son-in-law",
  "Daughter-in-law",
  "Brother-in-law",
  "Sister-in-law",
  "Husband",
  "Wife",
];

// Helper function to find relationship path between two members
export const findRelationshipPath = (
  members: FamilyMember[],
  relations: FamilyRelation[],
  fromId: string,
  toId: string
): string[] => {
  const path: string[] = [];
  const visited = new Set<string>();
  
  const dfs = (currentId: string, target: string, currentPath: string[]): string[] | null => {
    if (currentId === target) return currentPath;
    if (visited.has(currentId)) return null;
    
    visited.add(currentId);
    
    for (const relation of relations) {
      let nextId: string | null = null;
      let pathSegment = "";
      
      if (relation.from === currentId) {
        nextId = relation.to;
        pathSegment = relation.type;
      } else if (relation.to === currentId && relation.type === "spouse") {
        nextId = relation.from;
        pathSegment = "spouse";
      } else if (relation.to === currentId && relation.type === "parent") {
        nextId = relation.from;
        pathSegment = "child";
      } else if (relation.to === currentId && relation.type === "child") {
        nextId = relation.from;
        pathSegment = "parent";
      } else if ((relation.from === currentId || relation.to === currentId) && relation.type === "sibling") {
        nextId = relation.from === currentId ? relation.to : relation.from;
        pathSegment = "sibling";
      }
      
      if (nextId) {
        const result = dfs(nextId, target, [...currentPath, `${currentId}-${pathSegment}-${nextId}`]);
        if (result) return result;
      }
    }
    
    return null;
  };
  
  return dfs(fromId, toId, []) || [];
};

// Puzzle scenarios
export const bloodRelationsPuzzles: BloodRelationsPuzzle[] = [
  {
    id: "family-basic-1",
    title: "The Kumar Family",
    description: "A three-generation family gathering. Identify the relationships!",
    difficulty: "easy",
    members: [
      { id: "gf", name: "Ramesh", gender: "male", avatar: "grandfather", generation: 0, position: 0 },
      { id: "gm", name: "Sita", gender: "female", avatar: "grandmother", generation: 0, position: 1 },
      { id: "f", name: "Arjun", gender: "male", avatar: "father", generation: 1, position: 0 },
      { id: "m", name: "Priya", gender: "female", avatar: "mother", generation: 1, position: 1 },
      { id: "u", name: "Vikram", gender: "male", avatar: "uncle", generation: 1, position: 2 },
      { id: "s1", name: "Rohan", gender: "male", avatar: "son", generation: 2, position: 0 },
      { id: "d1", name: "Anita", gender: "female", avatar: "daughter", generation: 2, position: 1 },
    ],
    relations: [
      { from: "gf", to: "gm", type: "spouse" },
      { from: "gf", to: "f", type: "parent" },
      { from: "gm", to: "f", type: "parent" },
      { from: "gf", to: "u", type: "parent" },
      { from: "gm", to: "u", type: "parent" },
      { from: "f", to: "m", type: "spouse" },
      { from: "f", to: "s1", type: "parent" },
      { from: "m", to: "s1", type: "parent" },
      { from: "f", to: "d1", type: "parent" },
      { from: "m", to: "d1", type: "parent" },
      { from: "f", to: "u", type: "sibling" },
      { from: "s1", to: "d1", type: "sibling" },
    ],
    questionPairs: [
      {
        id: "q1",
        person1Id: "gf",
        person2Id: "s1",
        correctAnswer: "Grandson",
        options: ["Son", "Grandson", "Nephew", "Brother"],
        pathExplanation: "Ramesh → (father of) → Arjun → (father of) → Rohan. Rohan is Ramesh's grandson.",
      },
      {
        id: "q2",
        person1Id: "u",
        person2Id: "d1",
        correctAnswer: "Niece",
        options: ["Daughter", "Niece", "Sister", "Cousin"],
        pathExplanation: "Vikram → (brother of) → Arjun → (father of) → Anita. Anita is Vikram's niece.",
      },
      {
        id: "q3",
        person1Id: "s1",
        person2Id: "gm",
        correctAnswer: "Grandmother",
        options: ["Mother", "Grandmother", "Aunt", "Sister"],
        pathExplanation: "Rohan → (son of) → Arjun → (son of) → Sita. Sita is Rohan's grandmother.",
      },
    ],
  },
  {
    id: "family-medium-1",
    title: "The Extended Sharma Family",
    description: "A large family with cousins. Trace the connections carefully!",
    difficulty: "medium",
    members: [
      { id: "gf", name: "Suresh", gender: "male", avatar: "grandfather", generation: 0, position: 0 },
      { id: "gm", name: "Kamla", gender: "female", avatar: "grandmother", generation: 0, position: 1 },
      { id: "f1", name: "Rajesh", gender: "male", avatar: "father", generation: 1, position: 0 },
      { id: "m1", name: "Meera", gender: "female", avatar: "mother", generation: 1, position: 1 },
      { id: "f2", name: "Dinesh", gender: "male", avatar: "uncle", generation: 1, position: 2 },
      { id: "m2", name: "Lata", gender: "female", avatar: "aunt", generation: 1, position: 3 },
      { id: "c1", name: "Amit", gender: "male", avatar: "son", generation: 2, position: 0 },
      { id: "c2", name: "Riya", gender: "female", avatar: "daughter", generation: 2, position: 1 },
      { id: "c3", name: "Karan", gender: "male", avatar: "cousin_male", generation: 2, position: 2 },
      { id: "c4", name: "Nisha", gender: "female", avatar: "cousin_female", generation: 2, position: 3 },
    ],
    relations: [
      { from: "gf", to: "gm", type: "spouse" },
      { from: "gf", to: "f1", type: "parent" },
      { from: "gm", to: "f1", type: "parent" },
      { from: "gf", to: "f2", type: "parent" },
      { from: "gm", to: "f2", type: "parent" },
      { from: "f1", to: "f2", type: "sibling" },
      { from: "f1", to: "m1", type: "spouse" },
      { from: "f2", to: "m2", type: "spouse" },
      { from: "f1", to: "c1", type: "parent" },
      { from: "m1", to: "c1", type: "parent" },
      { from: "f1", to: "c2", type: "parent" },
      { from: "m1", to: "c2", type: "parent" },
      { from: "f2", to: "c3", type: "parent" },
      { from: "m2", to: "c3", type: "parent" },
      { from: "f2", to: "c4", type: "parent" },
      { from: "m2", to: "c4", type: "parent" },
      { from: "c1", to: "c2", type: "sibling" },
      { from: "c3", to: "c4", type: "sibling" },
    ],
    questionPairs: [
      {
        id: "q1",
        person1Id: "c1",
        person2Id: "c3",
        correctAnswer: "Cousin",
        options: ["Brother", "Cousin", "Uncle", "Nephew"],
        pathExplanation: "Amit → (son of) → Rajesh → (brother of) → Dinesh → (father of) → Karan. Karan is Amit's cousin.",
      },
      {
        id: "q2",
        person1Id: "m2",
        person2Id: "c1",
        correctAnswer: "Nephew",
        options: ["Son", "Nephew", "Cousin", "Brother-in-law"],
        pathExplanation: "Lata → (wife of) → Dinesh → (brother of) → Rajesh → (father of) → Amit. Amit is Lata's nephew.",
      },
      {
        id: "q3",
        person1Id: "c4",
        person2Id: "gf",
        correctAnswer: "Grandfather",
        options: ["Father", "Uncle", "Grandfather", "Brother"],
        pathExplanation: "Nisha → (daughter of) → Dinesh → (son of) → Suresh. Suresh is Nisha's grandfather.",
      },
      {
        id: "q4",
        person1Id: "f1",
        person2Id: "c3",
        correctAnswer: "Nephew",
        options: ["Son", "Nephew", "Cousin", "Grandson"],
        pathExplanation: "Rajesh → (brother of) → Dinesh → (father of) → Karan. Karan is Rajesh's nephew.",
      },
    ],
  },
  {
    id: "family-hard-1",
    title: "The Complex Gupta Network",
    description: "Multiple marriages and extended relations. Think carefully!",
    difficulty: "hard",
    members: [
      { id: "gf1", name: "Mohan", gender: "male", avatar: "grandfather", generation: 0, position: 0 },
      { id: "gm1", name: "Radha", gender: "female", avatar: "grandmother", generation: 0, position: 1 },
      { id: "gf2", name: "Shyam", gender: "male", avatar: "grandfather", generation: 0, position: 2 },
      { id: "gm2", name: "Gita", gender: "female", avatar: "grandmother", generation: 0, position: 3 },
      { id: "f", name: "Arun", gender: "male", avatar: "father", generation: 1, position: 0 },
      { id: "m", name: "Sunita", gender: "female", avatar: "mother", generation: 1, position: 1 },
      { id: "u1", name: "Brijesh", gender: "male", avatar: "uncle", generation: 1, position: 2 },
      { id: "a1", name: "Kavita", gender: "female", avatar: "aunt", generation: 1, position: 3 },
      { id: "s1", name: "Dev", gender: "male", avatar: "son", generation: 2, position: 0 },
      { id: "d1", name: "Pooja", gender: "female", avatar: "daughter", generation: 2, position: 1 },
      { id: "n1", name: "Raj", gender: "male", avatar: "cousin_male", generation: 2, position: 2 },
    ],
    relations: [
      { from: "gf1", to: "gm1", type: "spouse" },
      { from: "gf2", to: "gm2", type: "spouse" },
      { from: "gf1", to: "f", type: "parent" },
      { from: "gm1", to: "f", type: "parent" },
      { from: "gf2", to: "m", type: "parent" },
      { from: "gm2", to: "m", type: "parent" },
      { from: "gf1", to: "u1", type: "parent" },
      { from: "gm1", to: "u1", type: "parent" },
      { from: "f", to: "u1", type: "sibling" },
      { from: "f", to: "m", type: "spouse" },
      { from: "u1", to: "a1", type: "spouse" },
      { from: "f", to: "s1", type: "parent" },
      { from: "m", to: "s1", type: "parent" },
      { from: "f", to: "d1", type: "parent" },
      { from: "m", to: "d1", type: "parent" },
      { from: "u1", to: "n1", type: "parent" },
      { from: "a1", to: "n1", type: "parent" },
      { from: "s1", to: "d1", type: "sibling" },
    ],
    questionPairs: [
      {
        id: "q1",
        person1Id: "gf1",
        person2Id: "m",
        correctAnswer: "Daughter-in-law",
        options: ["Daughter", "Daughter-in-law", "Niece", "Granddaughter"],
        pathExplanation: "Mohan → (father of) → Arun → (husband of) → Sunita. Sunita is Mohan's daughter-in-law.",
      },
      {
        id: "q2",
        person1Id: "d1",
        person2Id: "gm2",
        correctAnswer: "Grandmother",
        options: ["Mother", "Aunt", "Grandmother", "Mother-in-law"],
        pathExplanation: "Pooja → (daughter of) → Sunita → (daughter of) → Gita. Gita is Pooja's maternal grandmother.",
      },
      {
        id: "q3",
        person1Id: "n1",
        person2Id: "s1",
        correctAnswer: "Cousin",
        options: ["Brother", "Cousin", "Nephew", "Uncle"],
        pathExplanation: "Raj → (son of) → Brijesh → (brother of) → Arun → (father of) → Dev. Dev is Raj's cousin.",
      },
      {
        id: "q4",
        person1Id: "a1",
        person2Id: "d1",
        correctAnswer: "Niece",
        options: ["Daughter", "Niece", "Cousin", "Sister-in-law"],
        pathExplanation: "Kavita → (wife of) → Brijesh → (brother of) → Arun → (father of) → Pooja. Pooja is Kavita's niece.",
      },
      {
        id: "q5",
        person1Id: "gm1",
        person2Id: "n1",
        correctAnswer: "Grandson",
        options: ["Son", "Grandson", "Nephew", "Great-grandson"],
        pathExplanation: "Radha → (mother of) → Brijesh → (father of) → Raj. Raj is Radha's grandson.",
      },
    ],
  },
];

export const getPuzzleById = (id: string): BloodRelationsPuzzle | undefined => {
  return bloodRelationsPuzzles.find((p) => p.id === id);
};

export const getRandomPuzzle = (): BloodRelationsPuzzle => {
  return bloodRelationsPuzzles[Math.floor(Math.random() * bloodRelationsPuzzles.length)];
};

export const getPuzzlesByDifficulty = (difficulty: "easy" | "medium" | "hard"): BloodRelationsPuzzle[] => {
  return bloodRelationsPuzzles.filter((p) => p.difficulty === difficulty);
};
