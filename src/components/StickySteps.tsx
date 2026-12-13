import { useEffect, useRef, useState, type ComponentType } from 'react'
import { cn } from '@/lib/utils'

export type StickyStep = {
  icon: ComponentType<{ className?: string }>
  title: string
  body: string
}

/**
 * Scroll-driven storytelling: a large numeral and icon stay pinned on the left
 * while the steps scroll past on the right; the pinned panel follows the step
 * nearest the middle of the viewport.
 */
export function StickySteps({ steps }: { steps: StickyStep[] }) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute('data-i')))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [steps.length])

  const Icon = steps[active].icon

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="hidden lg:block">
        <div className="sticky top-40 flex aspect-square max-h-[28rem] flex-col items-center justify-center rounded-[2.5rem] bg-card ring-1 ring-foreground/[0.06]">
          <span
            key={active}
            className="animate-fade-up text-foreground text-[10rem] leading-none font-semibold tracking-tighter tabular-nums"
          >
            {active + 1}
          </span>
          <Icon className="text-primary mt-4 size-10" />
        </div>
      </div>

      <ol className="space-y-6 lg:space-y-0">
        {steps.map((step, i) => (
          <li
            key={step.title}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            className={cn(
              'transition-smooth rounded-3xl bg-card p-8 ring-1 ring-foreground/[0.06] lg:flex lg:min-h-[60vh] lg:flex-col lg:justify-center lg:bg-transparent lg:ring-0',
              i === active ? 'lg:opacity-100' : 'lg:opacity-30',
            )}
          >
            <span className="text-primary mb-3 text-sm font-semibold lg:hidden">
              {i + 1}
            </span>
            <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {step.title}
            </h3>
            <p className="text-muted-foreground mt-4 text-lg">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
