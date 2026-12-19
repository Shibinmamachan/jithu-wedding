import { motion } from 'framer-motion'
import { CalendarPlus, Download } from 'lucide-react'
import { Corner } from './Botanical'
import GoldParticles from './GoldParticles'
import FloatingPetals from './FloatingPetals'
import WeddingCountdown from './WeddingCountdown'
import { images } from '../assets/images'

const ICS = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Jithu & Sandra//Wedding//EN', 'BEGIN:VEVENT',
  'UID:jithu-sandra-20270125@wedding', 'DTSTAMP:20261219T000000Z',
  'DTSTART;VALUE=DATE:20270125', 'DTEND;VALUE=DATE:20270126',
  'SUMMARY:Jithu & Sandra – Wedding', 'DESCRIPTION:Join us as we celebrate the beginning of our forever.',
  'END:VEVENT', 'END:VCALENDAR',
].join('\r\n')
const ICS_HREF = `data:text/calendar;charset=utf-8,${encodeURIComponent(ICS)}`

const Fade = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, amount: 0.35 }}
    transition={{ duration: 1.5, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
)

const Rule = () => (
  <div className="mx-auto flex items-center justify-center gap-3 text-champagne-deep" aria-hidden>
    <span className="h-px w-14 bg-gradient-to-r from-transparent to-champagne-deep sm:w-24" />
    <svg viewBox="0 0 24 24" className="h-4 w-4"><path d="M12 2 14 10 22 12 14 14 12 22 10 14 2 12 10 10Z" fill="currentColor" /></svg>
    <span className="h-px w-14 bg-gradient-to-l from-transparent to-champagne-deep sm:w-24" />
  </div>
)

export default function FinalInvitation() {
  return (
    <section id="invitation" aria-label="Save the date" className="relative overflow-hidden bg-ivory text-botanical-deep">
      {/* the screen "dawns" from black into ivory */}
      <div className="h-[34dvh] bg-gradient-to-b from-black via-[#2a2418] to-ivory" aria-hidden />

      <div className="relative -mt-[6dvh] px-5 pb-24 pt-4 sm:px-10">
        <GoldParticles count={46} speed={0.5} />
        <FloatingPetals count={22} speed={0.6} />

        {/* luxury frame */}
        <div className="pointer-events-none absolute inset-3 border border-champagne/70 sm:inset-6" aria-hidden />
        <div className="pointer-events-none absolute inset-[18px] border border-champagne/35 sm:inset-[34px]" aria-hidden />
        <Corner className="pointer-events-none absolute left-1 top-1 w-28 sm:left-3 sm:top-3 sm:w-44" />
        <Corner className="pointer-events-none absolute right-1 top-1 w-28 scale-x-[-1] sm:right-3 sm:top-3 sm:w-44" />
        <Corner className="pointer-events-none absolute bottom-1 left-1 w-28 scale-y-[-1] sm:bottom-3 sm:left-3 sm:w-44" />
        <Corner className="pointer-events-none absolute bottom-1 right-1 w-28 scale-[-1] sm:bottom-3 sm:right-3 sm:w-44" />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
          <Fade>
            <h2 className="gold-text-deep font-display text-4xl tracking-[0.18em] sm:text-6xl">SAVE THE DATE</h2>
          </Fade>
          <Fade delay={0.3} className="mt-3">
            <p className="font-serif text-sm italic tracking-[0.2em] text-botanical-deep/80 sm:text-lg">TWO HEARTS. ONE LOVE. ONE FOREVER.</p>
          </Fade>

          <Fade delay={0.5} className="mt-9 w-full">
            <div className="mx-auto w-[min(76vw,380px)] rounded-t-[999px] bg-gradient-to-b from-champagne-light via-champagne to-champagne-deep p-[5px] shadow-[0_24px_70px_-20px_rgba(120,90,30,.55)]">
              <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] bg-cream">
                <img
                  src={images.scene6} alt="Jithu and Sandra standing together inside the church"
                  loading="lazy" decoding="async"
                  className="h-full w-full object-cover [animation:kenburns_22s_ease-in-out_infinite_alternate]"
                  style={{ objectPosition: '50% 22%' }}
                />
              </div>
            </div>
          </Fade>

          <Fade delay={0.2} className="mt-10">
            <h3 className="gold-text-deep font-script text-6xl leading-none sm:text-8xl">Jithu &amp; Sandra</h3>
          </Fade>
          <Fade className="mt-6"><Rule /></Fade>
          <Fade className="mt-5">
            <p className="font-display text-xl tracking-[0.3em] text-botanical-deep sm:text-3xl">25 JANUARY 2027</p>
          </Fade>
          <Fade className="mt-6">
            <p className="max-w-md font-serif text-xl italic leading-relaxed text-botanical-deep/90 sm:text-2xl">
              “Join us as we celebrate the beginning of our forever.”
            </p>
          </Fade>

          <Fade className="mt-12 w-full">
            <WeddingCountdown />
          </Fade>

          <Fade className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <a
              href={ICS_HREF} download="jithu-sandra-wedding.ics"
              className="inline-flex items-center gap-2 rounded-full border border-champagne-deep/60 px-6 py-2.5 font-display text-[0.7rem] tracking-[0.3em] text-champagne-deep transition hover:bg-champagne/15"
            >
              <CalendarPlus className="h-4 w-4" strokeWidth={1.5} /> ADD TO CALENDAR
            </a>
            <a
              href={images.finalCard} download="Jithu-Sandra-Save-The-Date.jpg"
              className="inline-flex items-center gap-2 rounded-full border border-champagne-deep/60 px-6 py-2.5 font-display text-[0.7rem] tracking-[0.3em] text-champagne-deep transition hover:bg-champagne/15"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} /> SAVE THE CARD
            </a>
          </Fade>

          <Fade className="mt-16 w-full">
            <img
              src={images.finalCard} alt="Save the date card — Jithu & Sandra, 25 January 2027, our forever begins"
              loading="lazy" decoding="async"
              className="mx-auto w-[min(86vw,440px)] rounded-sm shadow-[0_30px_80px_-30px_rgba(80,60,20,.55)]"
            />
          </Fade>

          <Fade className="mt-14">
            <p className="font-script text-4xl gold-text-deep sm:text-5xl">Our forever begins.</p>
            <p className="mt-3 font-display text-xs tracking-[0.5em] text-champagne-deep">JITHU ♥ SANDRA</p>
          </Fade>
        </div>
      </div>
    </section>
  )
}
