import { useEffect, useState } from 'react'
import { ChevronsDown } from 'lucide-react'

// Viewport-heights per second. 0.2 ≈ the whole film in about 2¼ minutes.
const SPEED = 0.75

/** Plays the film hands-free. Any touch, wheel, key press or click elsewhere pauses it. */
export default function AutoScroll() {
  const [on, setOn] = useState(true)

  useEffect(() => {
    if (!on) return
    let raf = 0, last = performance.now(), pos = window.scrollY
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      const max = document.documentElement.scrollHeight - window.innerHeight
      pos = Math.min(max, pos + window.innerHeight * SPEED * dt)
      window.scrollTo({ top: pos, behavior: 'instant' })
      if (pos >= max - 1) { setOn(false); return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const stop = () => setOn(false)
    const onPointer = (e) => { if (!e.target.closest?.('[data-autoscroll]')) stop() }
    const onKey = (e) => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) stop() }
    const onHide = () => document.hidden && stop()
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('pointerdown', onPointer, { passive: true })
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [on])

  return (
    <button
      data-autoscroll
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      aria-label={on ? 'Pause auto-scroll' : 'Start auto-scroll'}
      title={on ? 'Auto-scroll on — tap to pause' : 'Auto-scroll off — tap to play the film'}
      className={`grid h-10 w-10 place-items-center rounded-full border backdrop-blur-md transition hover:border-champagne ${
        on ? 'border-champagne bg-champagne/30 text-ivory' : 'border-champagne/40 bg-black/40 text-champagne-light'
      }`}
    >
      <ChevronsDown className={`h-4 w-4 ${on ? 'animate-bounce' : ''}`} />
    </button>
  )
}
