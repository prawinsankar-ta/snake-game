# Snake Game

A modern implementation of the classic Snake game built with Next.js, TypeScript, and HTML5 Canvas.

![Snake Game Screenshot](game.png)

## Features

- **Classic Gameplay**: Control the snake to eat food and grow longer
- **Progressive Difficulty**: Speed increases with each level
- **Modern UI**: Clean, responsive design with smooth animations
- **Keyboard Controls**: Arrow keys or WASD for movement
- **Score Tracking**: Real-time score and high score persistence
- **Visual Effects**: Glowing effects and smooth animations

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **Rendering**: HTML5 Canvas API
- **State Management**: React hooks (useState, useEffect, useCallback)

## Game Architecture

### Core Components

- **SnakeGame Component** (`components/snake-game.tsx`): Main game logic and rendering
- **Home Page** (`app/page.tsx`): Game container and layout
- **UI Components**: Reusable components from Radix UI

### Game Systems

1. **State Management**: Centralized game state using React hooks
2. **Rendering Engine**: Canvas-based rendering with visual effects
3. **Input System**: Keyboard event handling for game controls
4. **Physics Engine**: Collision detection and movement logic
5. **Scoring System**: Level progression and high score tracking

### Game Flow

```
Start Game → Move Snake → Check Collisions → Update Score → Increase Speed → Repeat
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd snake-game-creation

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to play the game.

## Game Controls

- **Arrow Keys** or **WASD**: Move the snake
- **Start Game**: Click the start button or press any movement key
- **Restart**: Click "Play Again" after game over

## Game Rules

1. Control the snake to eat the glowing food
2. Each food eaten increases your score by `10 × current level`
3. The snake grows longer with each food consumed
4. Speed increases every 100 points (new level)
5. Game ends if the snake hits walls or itself
6. Try to beat your high score!

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   └── page.tsx            # Home page with game container
├── components/
│   ├── snake-game.tsx      # Main game component
│   ├── theme-provider.tsx  # Theme context provider
│   └── ui/                 # Reusable UI components
├── hooks/
│   ├── use-mobile.ts       # Mobile detection hook
│   └── use-toast.ts        # Toast notification system
└── lib/
    └── utils.ts            # Utility functions
```

## Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Development

The game uses modern React patterns:

- **Functional Components** with hooks
- **TypeScript** for type safety
- **Canvas API** for high-performance rendering
- **Tailwind CSS** for responsive styling
- **Radix UI** for accessible components

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
