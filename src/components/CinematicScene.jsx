import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion'

/**
 * A scroll-driven "shot". The section is tall; inside it a sticky 100dvh stage plays the scene
 * as the visitor scrolls. `children(progress)` receives a 0→1 MotionValue.
 * Every scene after the first overlaps the previous one by one screen so the fade-through-black
 * between shots has no dead scrolling.
 */
export default function CinematicScene({ id, label, height = 300, first = false, children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const opacity = useTransform(scrollYProgress, [0, 0.07, 0.93, 1], [first ? 1 : 0, 1, 1, 0])
  return (
    <section
      id={id}
      ref={ref}
      aria-label={label}
      data-scene
      style={{ height: `${height}dvh` }}
      className={`relative ${first ? '' : '-mt-[100dvh]'}`}
    >
      <motion.div style={{ opacity }} className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-black">
        {children(scrollYProgress)}
      </motion.div>
    </section>
  )
}

/**
 * Full-bleed illustration with a blurred backdrop (so portrait art fills landscape screens),
 * a slow camera move (scale / pan) around a chosen focal point, and optional children
 * (sparkles etc.) that move with the picture.
 */
export function SceneImage({
  src, p, scale = [1, 1.1], x = [0, 0], y = [0, 0], origin = '50% 50%', pos = '50% 50%',
  opacity = 1, bright = [1, 1], eager = false, children,
}) {
  const s = useTransform(p, [0, 1], scale)
  const tx = useTransform(p, [0, 1], [`${x[0]}%`, `${x[1]}%`])
  const ty = useTransform(p, [0, 1], [`${y[0]}%`, `${y[1]}%`])
  const br = useTransform(p, [0, 1], bright)
  const filter = useMotionTemplate`brightness(${br})`
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <img
        src={src} alt="" aria-hidden decoding="async" loading={eager ? 'eager' : 'lazy'}
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-80 blur-2xl brightness-[.72] saturate-125"
      />
      <div className="absolute inset-0 flex justify-center">
        <div className="relative h-full aspect-[9/16] shrink-0 overflow-hidden md:[mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]">
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ scale: s, x: tx, y: ty, transformOrigin: origin, filter }}
          >
            <img
              src={src} alt="" decoding="async" loading={eager ? 'eager' : 'lazy'}
              className="h-full w-full object-cover" style={{ objectPosition: pos }}
            />
            {children}
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

const VARIANTS = {
  title:
    'absolute inset-x-0 bottom-0 text-center font-serif italic font-medium text-[1.8rem] leading-[1.22] sm:text-4xl md:text-5xl text-ivory text-glow',
  narration:
    'absolute inset-x-0 bottom-0 text-center font-serif font-light text-[1.4rem] leading-snug sm:text-3xl md:text-4xl tracking-[0.015em] text-cream text-glow',
  big: 'absolute inset-x-0 bottom-0 text-center font-script text-[4.2rem] leading-none sm:text-8xl gold-text pb-2',
  kicker:
    'absolute inset-x-0 text-center font-display text-[0.7rem] sm:text-sm tracking-[0.55em] text-champagne-light text-glow',
}

/** Text that blooms in from a soft blur, holds, then dissolves — all driven by scroll progress. */
export function Reveal({ p, at, variant = 'title', hold = false, className = '', children }) {
  const [a, b] = at
  const f = Math.min(0.07, (b - a) / 3)
  const input = hold ? [a, a + f] : [a, a + f, b - f, b]
  const opacity = useTransform(p, input, hold ? [0, 1] : [0, 1, 1, 0])
  const y = useTransform(p, input, hold ? [26, 0] : [26, 0, 0, -18])
  const blur = useTransform(p, input, hold ? [12, 0] : [12, 0, 0, 10])
  const filter = useMotionTemplate`blur(${blur}px)`
  return (
    <motion.div style={{ opacity, y, filter }} className={`${VARIANTS[variant]} ${className}`}>
      {children}
    </motion.div>
  )
}

/** Bottom-anchored caption zone with a gentle gradient so text always reads. */
export function Caption({ children }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55dvh] bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[11dvh] mx-auto h-[26dvh] max-w-3xl px-7">{children}</div>
    </>
  )
}

export function Sparkle({ left, top, size = 38, delay = 0 }) {
  return (
    <motion.span
      aria-hidden
      className="absolute"
      style={{ left, top, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
      animate={{ scale: [0.4, 1.2, 0.4], opacity: [0.2, 1, 0.2], rotate: [0, 90, 180] }}
      transition={{ duration: 2.4, repeat: Infinity, delay, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 24 24" className="drop-shadow-[0_0_8px_rgba(255,236,170,.95)]">
        <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10Z" fill="#fff3c4" />
      </svg>
    </motion.span>
  )
}

export const Vignette = () => <div className="vignette pointer-events-none absolute inset-0" />
