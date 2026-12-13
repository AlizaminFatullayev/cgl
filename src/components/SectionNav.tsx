import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export type SectionNavItem = { id: string; label: string }

/**
 * Apple-style sticky local nav: a frosted pill bar that sticks under the main
 * header, highlights the section in view and smooth-scrolls to anchors.
 */
export function SectionNav({ items }: { items: SectionNavItem[] }) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => !!e)
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  return (
    <div className="sticky top-[65px] z-40 flex justify-center px-4 py-3">
      <nav className="bg-background/70 border-border/60 flex max-w-full gap-1 overflow-x-auto rounded-full border p-1 shadow-soft backdrop-saturate-180 backdrop-blur-2xl">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cn(
              'transition-smooth rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap',
              active === item.id
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
