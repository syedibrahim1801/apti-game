# Logic Puzzle & Aptitude Game Platform

A comprehensive learning platform combining interactive logic puzzles with structured aptitude training.

## 🎮 Features

### Logic Puzzles (Original)
- 6 puzzle types: Seating Arrangement, Blood Relations, Direction Sense, Coding & Decoding, Logic Flow, Deduction
- Drag-and-drop gameplay
- Real-time constraint validation
- Timer and scoring system
- Progress tracking

### Aptitude Training (New)
- **33 Topics** across Quantitative Aptitude (16) and Logical Reasoning (17)
- **60 Questions per topic** divided into 3 stages:
  - 🟢 Basic (20 questions)
  - 🟡 Intermediate (20 questions)
  - 🔴 Advanced (20 questions)
- **20 Company Rounds** (TCS, Zoho, Amazon, Google, etc.)
- **Gamification**: Power-ups, badges, streaks, scoring
- **Learning Content**: Concepts, formulas, shortcut methods, rules

## 🏗️ Architecture

### Tech Stack
- React 18 + TypeScript
- Vite (build tool)
- React Router (navigation)
- TanStack Query (state management)
- Radix UI + Tailwind CSS (UI)
- Framer Motion (animations)
- DND Kit (drag-and-drop)

### Project Structure
```
src/
├── components/
│   ├── game/          # Marketing components
│   ├── puzzle/        # Logic puzzle components
│   ├── topic/         # Aptitude learning components
│   └── ui/            # Shadcn UI primitives
├── data/
│   ├── topics/        # Aptitude topic content
│   ├── companies.ts   # Company definitions
│   └── gamification.ts # Power-ups, badges
├── pages/
│   ├── Index.tsx      # Landing page
│   ├── Topics.tsx     # Topic catalog
│   ├── TopicLearning.tsx  # Learning page
│   ├── TopicPlay.tsx  # Question gameplay
│   └── [puzzle pages]
├── types/
│   └── topic.ts       # Type definitions
└── lib/               # Utilities
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test
```

## 📚 Documentation

See [APTITUDE_ARCHITECTURE.md](./APTITUDE_ARCHITECTURE.md) for detailed architecture documentation.

## 🎯 Implementation Status

### ✅ Completed
- Core type system and data structures
- UI components for learning flow
- Topic browsing and navigation
- Question gameplay with timer
- Scoring and streak system
- Power-ups and badges system
- 2 sample topics (Data Interpretation, Seating Arrangement)
- 20 company definitions

### 🚧 In Progress
- Creating remaining 31 topic content files
- Company round gameplay page
- Progress persistence
- Badge unlock animations

## 🎨 Key Features

### Learning Flow
```
Mission Intro → Concept → Rules → Formulas → Methods → Stage Selection → Questions → Results
```

### Scoring System
- +10 points per correct answer
- Streak bonuses (3/5/10 in a row)
- Time-based scoring
- Power-up system

### Power-ups
- 💡 Hint - Eliminate 2 wrong options
- ⏭️ Skip - Skip without penalty
- ⚡ Double Score - 2x points
- ⏰ Extra Time - Add 30 seconds

### Badges
- 🌟 Aptitude Beginner
- 🧭 Logic Explorer
- ⚔️ Placement Warrior
- 🏆 Company Crusher
- And more...

## 📝 Adding New Topics

1. Create topic file in `src/data/topics/[topicName].ts`
2. Define 60 questions (20 per difficulty)
3. Add learning content (concept, formulas, methods)
4. Import and add to `src/data/topics/index.ts`

See existing topics for template.

## 🤝 Contributing

Contributions welcome! Focus areas:
- Creating topic content (questions + learning material)
- UI/UX improvements
- Performance optimization
- Mobile responsiveness

## 📄 License

MIT
