import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div>
      <header className="border-b border-edge pb-6 mb-8">
        <h1 className="font-display text-4xl leading-tight">
          Welcome to Kissena Baked Goods
        </h1>
        <p className="mt-2 text-lg text-ink-soft">
          Financial statements
        </p>
      </header>
    </div>
  )
}