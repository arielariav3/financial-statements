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
      <p className="mt-6 text-lg text-ink-soft max-w-2xl">
  Kissena Baked Goods is a bakery in Astoria, Queens, New York.
  It sells a wholesale line and accepts custom cake orders, including weddings.
</p>
<p className="mt-6 text-lg text-ink-soft max-w-2xl">
  Kissena Baked Goods Inc. incorporated in New York State in late 20X4
  and opened in January 20X5. It has three ovens, four delivery vans,
  and 14 staff members.
</p>
    </div>
  )
}