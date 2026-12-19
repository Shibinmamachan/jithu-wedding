import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

const CHAPTERS = [
  ['scene-1', 'The opening'], ['scene-2', 'Two journeys'], ['scene-3', 'The beginning'],
  ['scene-4', 'Growing together'], ['scene-5', 'The promise'], ['scene-6', 'The church'],
  ['scene-7', 'Bridal entrance'], ['scene-8', 'First moment'], ['scene-9', 'The vows'],
  ['scene-10', 'The finale'], ['invitation', 'Save the date'],
]

/** Thin film-progress line + chapter dots that jump to any scene. */
export default function ChapterNav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const [active, setActive] = useState('scene-1')

  useEffect(() => {
    const onScroll = () => {
      let cur = CHAPTERS[0][0]
      for (const [id] of CHAPTERS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 8) cur = id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <>
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-champagne-deep via-champagne-light to-champagne-deep" />
      <nav aria-label="Story chapters" className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {CHAPTERS.map(([id, name]) => (
          <button
            key={id} onClick={() => go(id)} aria-label={name} title={name}
            className={`h-2.5 w-2.5 rounded-full border border-champagne transition ${active === id ? 'scale-125 bg-champagne shadow-[0_0_10px_#f3e3b5]' : 'bg-black/30 hover:bg-champagne/50'}`}
          />
        ))}
      </nav>
    </>
  )
}
