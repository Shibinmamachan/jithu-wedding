
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Heart } from 'lucide-react'
import GoldParticles from './GoldParticles'
import { audio } from '../audio'
import { images } from '../assets/images'

export default function Intro({ onOpen }) {
  const root = useRef(null)
  const btn = useRef(null)

  useEffect(() => {
    Object.values(images).forEach((src) => {
      const i = new Image()
      i.decoding = 'async'
      i.src = src
    })

    const ctx = gsap.context(() => {
      gsap.from('[data-in]', {
        opacity: 0,
        y: 22,
        filter: 'blur(10px)',
        duration: 1.2,
        stagger: 0.3,
        ease: 'power3.out',
        delay: 0.2,
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const open = () => {
    if (!btn.current || btn.current.disabled) return

    btn.current.disabled = true
    audio.start()

    gsap.timeline({
      onComplete: onOpen,
    })
      .to('[data-in]', {
        opacity: 0,
        y: -12,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power2.in',
      })
      .to(root.current, {
        opacity: 0,
        duration: 1.4,
        ease: 'power1.inOut',
      }, '-=0.3')
  }

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-6 text-center"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <GoldParticles count={70} />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <p data-in className="font-display text-[0.7rem] tracking-[0.6em] text-champagne sm:text-sm">
          A WEDDING FILM
        </p>

        <h1 data-in className="mt-6 font-script text-6xl leading-tight gold-text sm:text-8xl">
          Jithu &amp; Sandra
        </h1>

        <p data-in className="mt-4 max-w-md font-serif text-xl italic text-cream/90 sm:text-2xl">
          Two Hearts. One Love. One Forever.
        </p>

        <button
          data-in
          ref={btn}
          type="button"
          onClick={open}
          className="group mt-12 relative z-20 inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-gradient-to-b from-champagne-light to-champagne px-12 py-4 font-display text-sm font-semibold tracking-[0.3em] text-black shadow-[0_0_35px_rgba(212,175,55,0.55)] transition hover:scale-105 hover:shadow-[0_0_55px_rgba(212,175,55,0.8)] active:scale-95"
        >
          <Heart className="h-4 w-4 fill-black transition group-hover:scale-125" strokeWidth={1.5} />
          OPEN THE INVITATION
        </button>
      </div>
    </div>
  )
}
