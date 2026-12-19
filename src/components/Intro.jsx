import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Heart } from 'lucide-react'
import GoldParticles from './GoldParticles'
import { audio } from '../audio'
import { images } from '../assets/images'

/** Black gate screen. The visitor's tap unlocks audio (browsers require a gesture) and starts the film. */
export default function Intro({ onOpen }) {
  const root = useRef(null)
  const done = useRef(false)

  useEffect(() => {
    // warm the cache while the visitor reads the first screen
    Object.values(images).forEach((src) => { const i = new Image(); i.decoding = 'async'; i.src = src })
    // fade + rise only (no blur filters: they stutter on phones)
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-in]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.2, ease: 'power2.out', clearProps: 'transform' })
    }, root)
    return () => ctx.revert()
  }, [])

  const open = () => {
    if (done.current) return
    done.current = true
    try { audio.start() } catch (e) { /* music is optional, never block the film */ }
    const finish = () => onOpen()
    const fallback = setTimeout(finish, 1800) // safety net if the animation is ever interrupted
    gsap.to(root.current, {
      opacity: 0, duration: 1, ease: 'power1.inOut',
      onComplete: () => { clearTimeout(fallback); finish() },
    })
  }

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-y-auto bg-black px-6 py-8 text-center"
      style={{ minHeight: '100dvh' }}
    >
      <GoldParticles count={50} />
      <p data-in className="relative font-display text-[0.7rem] tracking-[0.5em] text-champagne sm:text-sm sm:tracking-[0.6em]">A WEDDING FILM</p>
      <h1 data-in className="relative mt-5 font-script text-[clamp(3.4rem,17vw,7.5rem)] leading-tight gold-text">Jithu &amp; Sandra</h1>
      <p data-in className="relative mt-3 max-w-md font-serif text-lg italic text-cream/90 sm:text-2xl">Two Hearts. One Love. One Forever.</p>
      <button
        type="button"
        data-in
        onClick={open}
        className="open-btn relative z-10 mt-[clamp(1.5rem,6dvh,3.5rem)] inline-flex min-h-[52px] touch-manipulation items-center justify-center gap-3 rounded-full bg-gradient-to-b from-champagne-light to-champagne px-12 py-4 font-display text-sm font-semibold tracking-[0.5em] text-black active:scale-95"
      >
        <Heart className="h-4 w-4 fill-black" strokeWidth={1.5} /> OPEN
      </button>
    </div>
  )
}
