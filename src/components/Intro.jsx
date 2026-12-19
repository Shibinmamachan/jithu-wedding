import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Heart } from 'lucide-react'
import GoldParticles from './GoldParticles'
import { audio } from '../audio'
import { images } from '../assets/images'

/** Black gate screen. The visitor's tap unlocks audio (browsers require a gesture) and starts the film. */
export default function Intro({ onOpen }) {
  const root = useRef(null)
  const btn = useRef(null)

  useEffect(() => {
    // warm the cache while the visitor reads the first screen
    Object.values(images).forEach((src) => { const i = new Image(); i.decoding = 'async'; i.src = src })
    const ctx = gsap.context(() => {
      gsap.from('[data-in]', {
        opacity: 0, y: 22, filter: 'blur(10px)', duration: 2, stagger: 0.7, ease: 'power3.out', delay: 0.4,
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const open = () => {
    btn.current.disabled = true
    audio.start()
    gsap.timeline({ onComplete: onOpen })
      .to('[data-in]', { opacity: 0, y: -12, duration: 0.9, stagger: 0.08, ease: 'power2.in' })
      .to(root.current, { opacity: 0, duration: 1.4, ease: 'power1.inOut' }, '-=0.3')
  }

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-6 text-center">
      <GoldParticles count={70} />
      <p data-in className="font-display text-[0.7rem] tracking-[0.6em] text-champagne sm:text-sm">A WEDDING FILM</p>
      <h1 data-in className="mt-6 font-script text-6xl leading-tight gold-text sm:text-8xl">Jithu &amp; Sandra</h1>
      <p data-in className="mt-4 max-w-md font-serif text-xl italic text-cream/90 sm:text-2xl">Two Hearts. One Love. One Forever.</p>
      <button
        data-in ref={btn} onClick={open}
        className="group mt-12 inline-flex items-center gap-3 rounded-full border border-champagne/60 px-8 py-3 font-display text-xs tracking-[0.4em] text-champagne-light transition hover:bg-champagne/10 hover:border-champagne"
      >
        <Heart className="h-4 w-4 transition group-hover:scale-125" strokeWidth={1.5} /> OPEN THE INVITATION
      </button>
      <p data-in className="mt-6 font-serif text-sm italic text-cream/60">Best with sound on</p>
    </div>
  )
}
