import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Scroll-linked hero: the content drifts up, scales down and fades as the
 * page scrolls, while the background glow moves at half speed (parallax).
 */
export function ParallaxHero({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, 900)
      const p = y / 900
      if (content.current) {
        content.current.style.transform = `translateY(${y * 0.18}px) scale(${1 - p * 0.06})`
        content.current.style.opacity = String(Math.max(0, 1 - p * 1.25))
      }
      if (glow.current) glow.current.style.transform = `translate(-50%, ${y * 0.45}px)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="bg-gradient-hero relative overflow-hidden">
      <div
        ref={glow}
        aria-hidden="true"
        className="bg-primary-glow/15 pointer-events-none absolute -top-48 left-1/2 size-[48rem] -translate-x-1/2 rounded-full blur-3xl will-change-transform"
      />
      <div
        ref={content}
        className="relative container mx-auto px-4 pt-24 pb-20 text-center will-change-transform sm:px-6 sm:pt-32 sm:pb-28"
      >
        {children}
      </div>
    </section>
  )
}
