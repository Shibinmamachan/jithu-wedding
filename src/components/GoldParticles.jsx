import { useRef } from 'react'
import { useCanvasLoop } from '../hooks/useCanvasLoop'

/** Soft glowing champagne-gold motes drifting upward. */
export default function GoldParticles({ count = 60, speed = 1, className = '' }) {
  const ref = useRef(null)
  useCanvasLoop(ref, {
    deps: [count, speed],
    setup: (w, h) => {
      const n = w < 640 ? Math.round(count * 0.6) : count
      return Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 0.6 + Math.random() * 2.2,
        vy: (8 + Math.random() * 18) * speed,
        vx: (Math.random() - 0.5) * 8,
        ph: Math.random() * 6.28, tw: 0.6 + Math.random() * 1.6,
      }))
    },
    frame: (ctx, ps, w, h, dt, t) => {
      for (const p of ps) {
        p.y -= p.vy * dt
        p.x += (p.vx + Math.sin(t * 0.5 + p.ph) * 6) * dt
        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w }
        if (p.x < -12) p.x = w + 12
        if (p.x > w + 12) p.x = -12
        const a = 0.3 + 0.7 * Math.abs(Math.sin(t * p.tw + p.ph))
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6)
        g.addColorStop(0, `rgba(255,228,150,${a})`)
        g.addColorStop(0.35, `rgba(232,190,100,${a * 0.45})`)
        g.addColorStop(1, 'rgba(232,190,100,0)')
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 6, 0, 6.283); ctx.fill()
      }
    },
  })
  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
