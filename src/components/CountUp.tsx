import { useEffect, useRef, useState } from 'react'

/**
 * Animates the leading number of a figure like "12K+" or "98%" from 0 when it
 * scrolls into view, keeping any prefix/suffix as written.
 */
export function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? Number(match[2]) : 0
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !match || reduce || typeof IntersectionObserver === 'undefined') {
      setN(target)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        setN(target * (1 - Math.pow(1 - t, 4)))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration])

  if (!match) return <span>{value}</span>
  return (
    <span ref={ref}>
      {match[1]}
      {Math.round(n)}
      {match[3]}
    </span>
  )
}
