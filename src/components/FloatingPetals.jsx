import { useRef } from 'react'
import { useCanvasLoop } from '../hooks/useCanvasLoop'

const TINTS = ['255,255,255', '253,248,240', '250,236,232', '246,240,228']

/** White rose petals tumbling and swaying down the screen. `fixed` pins it to the viewport. */
export default function FloatingPetals({ count = 24, fixed = false, speed = 1, className = '' }) {
  const ref = useRef(null)
  useCanvasLoop(ref, {
    deps: [count, speed],
    setup: (w, h) => {
      const n = w < 640 ? Math.round(count * 0.6) : count
      return Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h - h * 0.1,
        s: 5 + Math.random() * 9,
        vy: (22 + Math.random() * 34) * speed,
        sway: 18 + Math.random() * 40, ph: Math.random() * 6.28, fr: 0.4 + Math.random() * 0.8,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 2.2,
        tint: TINTS[(Math.random() * TINTS.length) | 0],
        a: 0.55 + Math.random() * 0.4,
      }))
    },
    frame: (ctx, ps, w, h, dt, t) => {
      for (const p of ps) {
        p.y += p.vy * dt
        p.rot += p.vr * dt
        const x = p.x + Math.sin(t * p.fr + p.ph) * p.sway
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w }
        const flip = Math.cos(t * p.fr * 2 + p.ph)
        ctx.save()
        ctx.translate(x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.35 + Math.abs(flip) * 0.65)
        const s = p.s
        const g = ctx.createLinearGradient(0, -s, 0, s)
        g.addColorStop(0, `rgba(${p.tint},${p.a})`)
        g.addColorStop(1, `rgba(238,222,214,${p.a * 0.85})`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.moveTo(0, -s)
        ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.75, s * 0.65, 0, s)
        ctx.bezierCurveTo(-s * 0.75, s * 0.65, -s * 0.95, -s * 0.55, 0, -s)
        ctx.fill()
        ctx.restore()
      }
    },
  })
  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none h-full w-full ${fixed ? 'fixed inset-0 z-30' : 'absolute inset-0'} ${className}`}
    />
  )
}
