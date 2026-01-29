import { SnakeGame } from "@/components/snake-game"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      <div className="flex flex-col items-center gap-8 w-full max-w-lg">
        <header className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground mb-2">
            <span className="text-primary">Snake</span> Game
          </h1>
          <p className="text-muted-foreground">
            A classic arcade experience with a modern twist
          </p>
        </header>

        <SnakeGame />

        <footer className="text-center text-xs text-muted-foreground/60">
          <p>Eat food to grow longer and score points</p>
          <p>Speed increases as you level up</p>
        </footer>
      </div>
    </main>
  )
}
