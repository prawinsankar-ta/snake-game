"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"

const GRID_SIZE = 20
const CELL_SIZE = 20
const INITIAL_SPEED = 150
const SPEED_INCREMENT = 10
const MIN_SPEED = 50

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"
type Position = { x: number; y: number }

interface GameState {
  snake: Position[]
  food: Position
  direction: Direction
  nextDirection: Direction
  score: number
  level: number
  isGameOver: boolean
  isPlaying: boolean
  highScore: number
}

const getInitialState = (highScore = 0): GameState => ({
  snake: [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ],
  food: { x: 15, y: 10 },
  direction: "RIGHT",
  nextDirection: "RIGHT",
  score: 0,
  level: 1,
  isGameOver: false,
  isPlaying: false,
  highScore,
})

const generateFood = (snake: Position[]): Position => {
  let newFood: Position
  do {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y))
  return newFood
}

export function SnakeGame() {
  const [gameState, setGameState] = useState<GameState>(() => getInitialState())
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameLoopRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const getSpeed = useCallback((level: number) => {
    return Math.max(MIN_SPEED, INITIAL_SPEED - (level - 1) * SPEED_INCREMENT)
  }, [])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = "oklch(0.13 0.02 260)"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid lines
    ctx.strokeStyle = "oklch(0.2 0.02 260)"
    ctx.lineWidth = 0.5
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath()
      ctx.moveTo(i * CELL_SIZE, 0)
      ctx.lineTo(i * CELL_SIZE, canvas.height)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i * CELL_SIZE)
      ctx.lineTo(canvas.width, i * CELL_SIZE)
      ctx.stroke()
    }

    // Draw food with glow effect
    const foodX = gameState.food.x * CELL_SIZE + CELL_SIZE / 2
    const foodY = gameState.food.y * CELL_SIZE + CELL_SIZE / 2

    // Glow
    const gradient = ctx.createRadialGradient(foodX, foodY, 0, foodX, foodY, CELL_SIZE)
    gradient.addColorStop(0, "oklch(0.7 0.22 25 / 0.8)")
    gradient.addColorStop(0.5, "oklch(0.65 0.2 25 / 0.4)")
    gradient.addColorStop(1, "oklch(0.65 0.2 25 / 0)")
    ctx.fillStyle = gradient
    ctx.fillRect(
      gameState.food.x * CELL_SIZE - CELL_SIZE / 2,
      gameState.food.y * CELL_SIZE - CELL_SIZE / 2,
      CELL_SIZE * 2,
      CELL_SIZE * 2
    )

    // Food body
    ctx.fillStyle = "oklch(0.65 0.2 25)"
    ctx.beginPath()
    ctx.arc(foodX, foodY, CELL_SIZE / 2 - 2, 0, Math.PI * 2)
    ctx.fill()

    // Draw snake
    gameState.snake.forEach((segment, index) => {
      const x = segment.x * CELL_SIZE
      const y = segment.y * CELL_SIZE
      const isHead = index === 0

      // Snake glow for head
      if (isHead) {
        const headGradient = ctx.createRadialGradient(
          x + CELL_SIZE / 2,
          y + CELL_SIZE / 2,
          0,
          x + CELL_SIZE / 2,
          y + CELL_SIZE / 2,
          CELL_SIZE
        )
        headGradient.addColorStop(0, "oklch(0.8 0.2 145 / 0.6)")
        headGradient.addColorStop(1, "oklch(0.75 0.18 145 / 0)")
        ctx.fillStyle = headGradient
        ctx.fillRect(x - CELL_SIZE / 2, y - CELL_SIZE / 2, CELL_SIZE * 2, CELL_SIZE * 2)
      }

      // Calculate opacity for tail fade effect
      const opacity = 1 - (index / gameState.snake.length) * 0.5
      
      // Snake body
      ctx.fillStyle = isHead 
        ? "oklch(0.8 0.2 145)" 
        : `oklch(0.65 0.18 145 / ${opacity})`
      
      const radius = isHead ? 4 : 3
      ctx.beginPath()
      ctx.roundRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2, radius)
      ctx.fill()

      // Eyes for head
      if (isHead) {
        ctx.fillStyle = "oklch(0.13 0.02 260)"
        const eyeSize = 3
        const eyeOffset = 5

        let eye1X = x + eyeOffset
        let eye1Y = y + eyeOffset
        let eye2X = x + CELL_SIZE - eyeOffset - eyeSize
        let eye2Y = y + eyeOffset

        if (gameState.direction === "LEFT" || gameState.direction === "RIGHT") {
          eye1Y = y + eyeOffset
          eye2Y = y + CELL_SIZE - eyeOffset - eyeSize
          if (gameState.direction === "LEFT") {
            eye1X = x + eyeOffset
            eye2X = x + eyeOffset
          } else {
            eye1X = x + CELL_SIZE - eyeOffset - eyeSize
            eye2X = x + CELL_SIZE - eyeOffset - eyeSize
          }
        } else {
          eye1X = x + eyeOffset
          eye2X = x + CELL_SIZE - eyeOffset - eyeSize
          if (gameState.direction === "UP") {
            eye1Y = y + eyeOffset
            eye2Y = y + eyeOffset
          } else {
            eye1Y = y + CELL_SIZE - eyeOffset - eyeSize
            eye2Y = y + CELL_SIZE - eyeOffset - eyeSize
          }
        }

        ctx.beginPath()
        ctx.arc(eye1X + eyeSize / 2, eye1Y + eyeSize / 2, eyeSize / 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(eye2X + eyeSize / 2, eye2Y + eyeSize / 2, eyeSize / 2, 0, Math.PI * 2)
        ctx.fill()
      }
    })
  }, [gameState])

  const moveSnake = useCallback(() => {
    setGameState((prev) => {
      if (!prev.isPlaying || prev.isGameOver) return prev

      const newDirection = prev.nextDirection
      const head = prev.snake[0]
      let newHead: Position

      switch (newDirection) {
        case "UP":
          newHead = { x: head.x, y: head.y - 1 }
          break
        case "DOWN":
          newHead = { x: head.x, y: head.y + 1 }
          break
        case "LEFT":
          newHead = { x: head.x - 1, y: head.y }
          break
        case "RIGHT":
          newHead = { x: head.x + 1, y: head.y }
          break
      }

      // Check wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        return {
          ...prev,
          isGameOver: true,
          isPlaying: false,
          highScore: Math.max(prev.highScore, prev.score),
        }
      }

      // Check self collision
      if (prev.snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        return {
          ...prev,
          isGameOver: true,
          isPlaying: false,
          highScore: Math.max(prev.highScore, prev.score),
        }
      }

      const newSnake = [newHead, ...prev.snake]
      let newFood = prev.food
      let newScore = prev.score
      let newLevel = prev.level

      // Check food collision
      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newFood = generateFood(newSnake)
        newScore = prev.score + 10 * prev.level
        newLevel = Math.floor(newScore / 100) + 1
      } else {
        newSnake.pop()
      }

      return {
        ...prev,
        snake: newSnake,
        food: newFood,
        direction: newDirection,
        score: newScore,
        level: newLevel,
      }
    })
  }, [])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameState.isGameOver) return

      const keyDirectionMap: Record<string, Direction> = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT",
        w: "UP",
        s: "DOWN",
        a: "LEFT",
        d: "RIGHT",
        W: "UP",
        S: "DOWN",
        A: "LEFT",
        D: "RIGHT",
      }

      const newDirection = keyDirectionMap[e.key]
      if (!newDirection) return

      e.preventDefault()

      const opposites: Record<Direction, Direction> = {
        UP: "DOWN",
        DOWN: "UP",
        LEFT: "RIGHT",
        RIGHT: "LEFT",
      }

      setGameState((prev) => {
        if (opposites[newDirection] === prev.direction) return prev
        if (!prev.isPlaying) {
          return { ...prev, isPlaying: true, nextDirection: newDirection }
        }
        return { ...prev, nextDirection: newDirection }
      })
    },
    [gameState.isGameOver]
  )

  const startGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, isPlaying: true }))
  }, [])

  const restartGame = useCallback(() => {
    setGameState((prev) => getInitialState(prev.highScore))
  }, [])

  // Handle keyboard input
  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  // Game loop
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isGameOver) {
      const speed = getSpeed(gameState.level)
      gameLoopRef.current = setTimeout(() => {
        moveSnake()
      }, speed)
    }

    return () => {
      if (gameLoopRef.current) {
        clearTimeout(gameLoopRef.current)
      }
    }
  }, [gameState.isPlaying, gameState.isGameOver, gameState.snake, moveSnake, getSpeed, gameState.level])

  // Draw game
  useEffect(() => {
    draw()
  }, [draw])

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Score display */}
      <div className="flex items-center justify-between w-full max-w-md px-4">
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Score</span>
          <span className="text-2xl font-mono font-bold text-primary tabular-nums">{gameState.score}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Level</span>
          <span className="text-2xl font-mono font-bold text-accent tabular-nums">{gameState.level}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">High Score</span>
          <span className="text-2xl font-mono font-bold text-foreground/80 tabular-nums">{gameState.highScore}</span>
        </div>
      </div>

      {/* Game canvas */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="rounded-lg border-2 border-border shadow-[0_0_30px_oklch(0.75_0.18_145_/_0.15)]"
        />

        {/* Start screen overlay */}
        {!gameState.isPlaying && !gameState.isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 backdrop-blur-sm rounded-lg">
            <h2 className="text-3xl font-bold mb-2 text-primary">Snake</h2>
            <p className="text-muted-foreground mb-6 text-center px-4">
              Use arrow keys or WASD to control the snake
            </p>
            <Button onClick={startGame} size="lg" className="font-semibold">
              Start Game
            </Button>
          </div>
        )}

        {/* Game over overlay */}
        {gameState.isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 backdrop-blur-sm rounded-lg animate-in fade-in duration-300">
            <h2 className="text-3xl font-bold mb-2 text-destructive">Game Over</h2>
            <div className="flex flex-col items-center gap-1 mb-6">
              <p className="text-lg text-foreground">
                Final Score: <span className="font-bold text-primary">{gameState.score}</span>
              </p>
              <p className="text-sm text-muted-foreground">
                Level Reached: <span className="font-semibold text-accent">{gameState.level}</span>
              </p>
              {gameState.score === gameState.highScore && gameState.score > 0 && (
                <p className="text-sm font-semibold text-primary mt-2 animate-pulse">
                  New High Score!
                </p>
              )}
            </div>
            <Button onClick={restartGame} size="lg" className="font-semibold">
              Play Again
            </Button>
          </div>
        )}
      </div>

      {/* Controls hint */}
      <div className="flex items-center gap-6 text-muted-foreground text-sm">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">↑</kbd>
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">↓</kbd>
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">←</kbd>
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">→</kbd>
          </div>
          <span>or</span>
          <div className="flex gap-1">
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">W</kbd>
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">A</kbd>
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">S</kbd>
            <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">D</kbd>
          </div>
        </div>
      </div>

      {/* Speed indicator */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Speed:</span>
        <div className="flex gap-1">
          {Array.from({ length: Math.min(gameState.level, 10) }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary"
              style={{
                opacity: 0.3 + (i / 10) * 0.7,
              }}
            />
          ))}
          {Array.from({ length: Math.max(0, 10 - gameState.level) }).map((_, i) => (
            <div key={i + gameState.level} className="w-2 h-2 rounded-full bg-muted" />
          ))}
        </div>
      </div>
    </div>
  )
}
