import { useEffect, useState } from 'react'
import { ChevronsDown } from 'lucide-react'

// Viewport-heights per second. Tap the speed button to cycle. At 0.5 the whole film plays in about 1 minute.
const SPEEDS = [0.35, 0.5, 0.75]
const LABELS = ['1×', '1.5×', '2×']

/** Plays the film hands-free. Any touch, wheel, key press or click elsewhere pauses it. */
export default function AutoScroll() {
  const [on, setOn] = useState(true)
  const [lvl, setLvl] = useState(1)

  useEffect(() => {
    if (!on) return
    let raf = 0, last = performance.now(), pos = window.scrollY
    const root = document.documentElement
    root.style.scrollBehavior = 'auto' // the page's smooth-scroll would fight our per-frame steps
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      const max = document.documentElement.scrollHeight - window.innerHeight
      pos = Math.min(max, pos + window.innerHeight * SPEEDS[lvl] * dt)
      window.scrollTo({ top: pos, behavior: 'instant' })
      if (max > 200 && pos >= max - 1) { setOn(false); return }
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
      root.style.scrollBehavior = ''
      window.removeEventListener('wheel', stop)
      window.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [on, lvl])

  return (
    <>
    <button
      data-autoscroll
      onClick={() => { setLvl((l) => (l + 1) % SPEEDS.length); setOn(true) }}
      aria-label="Change auto-scroll speed"
      title="Change speed"
      className="grid h-10 min-w-10 place-items-center rounded-full border border-champagne/40 bg-black/40 px-2 font-display text-[0.65rem] text-champagne-light backdrop-blur-md transition hover:border-champagne"
    >
      {LABELS[lvl]}
    </button>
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
    </>
  )
}