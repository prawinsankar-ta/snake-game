# Snake Game - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER LAYER                           │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │   Player    │───▶│   Browser   │───▶│  Keyboard   │     │
│  │             │    │             │    │   Input     │     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
└─────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                    NEXT.JS APPLICATION                      │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                 APP ROUTER                          │   │
│  │  ┌─────────────┐    ┌─────────────────────────────┐ │   │
│  │  │ Root Layout │    │        Home Page            │ │   │
│  │  │(layout.tsx)│    │       (page.tsx)            │ │   │
│  │  │             │    │                             │ │   │
│  │  │ - Theme     │    │ - Game Container            │ │   │
│  │  │ - Providers │    │ - Header/Footer             │ │   │
│  │  └─────────────┘    └─────────────────────────────┘ │   │
│  └─────────────────────────────────────────────────────┘   │
│                                │                            │
│                                ▼                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              SNAKE GAME COMPONENT                   │   │
│  │            (components/snake-game.tsx)              │   │
│  │                                                     │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │Game State   │  │Canvas       │  │Input        │ │   │
│  │  │Management   │  │Renderer     │  │Handler      │ │   │
│  │  │             │  │             │  │             │ │   │
│  │  │- Snake pos  │  │- Draw snake │  │- Arrow keys │ │   │
│  │  │- Food pos   │  │- Draw food  │  │- WASD keys  │ │   │
│  │  │- Score      │  │- Draw grid  │  │- Game start │ │   │
│  │  │- Level      │  │- Effects    │  │- Direction  │ │   │
│  │  │- Game over  │  │- Animation  │  │  change     │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  │                                                     │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │Collision    │  │Game Loop    │  │Score        │ │   │
│  │  │Detection    │  │Manager      │  │System       │ │   │
│  │  │             │  │             │  │             │ │   │
│  │  │- Wall hits  │  │- Move snake │  │- Points     │ │   │
│  │  │- Self hits  │  │- Speed ctrl │  │- Levels     │ │   │
│  │  │- Food eaten │  │- Game state │  │- High score │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                UI COMPONENTS                        │   │
│  │                                                     │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │Radix UI     │  │Tailwind CSS │  │Theme        │ │   │
│  │  │Components   │  │Styling      │  │Provider     │ │   │
│  │  │             │  │             │  │             │ │   │
│  │  │- Button     │  │- Responsive │  │- Dark/Light │ │   │
│  │  │- Dialog     │  │- Animations │  │- Colors     │ │   │
│  │  │- Toast      │  │- Grid       │  │- Fonts      │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                   BUILD & RUNTIME                           │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│  │ TypeScript  │    │   Next.js   │    │   Node.js   │     │
│  │ Compiler    │    │   Build     │    │   Runtime   │     │
│  └─────────────┘    └─────────────┘    └─────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

1. **User Input** → Keyboard events captured by Input Handler
2. **Input Handler** → Updates game state with new direction
3. **Game Loop** → Moves snake, checks collisions, updates score
4. **Game State** → Triggers re-render of Canvas Renderer
5. **Canvas Renderer** → Draws updated game visuals
6. **UI Components** → Display score, controls, game over screen

## Key Technologies

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **HTML5 Canvas**: High-performance 2D rendering
- **React Hooks**: State management (useState, useEffect, useCallback)
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives

## Game Logic Flow

```
Game Start → Initialize State → Game Loop:
  ├── Handle Input
  ├── Move Snake
  ├── Check Collisions
  │   ├── Wall Hit → Game Over
  │   ├── Self Hit → Game Over
  │   └── Food Hit → Grow Snake, Update Score
  ├── Update Level/Speed
  ├── Render Frame
  └── Schedule Next Frame
```
