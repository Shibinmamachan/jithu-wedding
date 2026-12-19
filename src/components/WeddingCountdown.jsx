import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// 25 January 2027, 00:00 in the VISITOR'S local time zone.
const TARGET = new Date(2027, 0, 25, 0, 0, 0).getTime()

const split = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { Days: Math.floor(s / 86400), Hours: Math.floor((s % 86400) / 3600), Minutes: Math.floor((s % 3600) / 60), Seconds: s % 60 }
}

export default function WeddingCountdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const left = TARGET - now
  if (left <= 0) {
    return <p className="font-script text-4xl gold-text sm:text-5xl">Our forever has begun</p>
  }
  const parts = split(left)
  return (
    <div role="timer" aria-label="Time until the wedding" className="mx-auto flex items-start justify-center">
      {Object.entries(parts).map(([label, value], i) => (
        <div key={label} className="flex items-start">
          {i > 0 && <span className="mx-2 mt-1 h-10 w-px bg-champagne-deep/50 sm:mx-5 sm:mt-2 sm:h-14" aria-hidden />}
          <div className="w-[3.7rem] text-center sm:w-24">
            <div className="relative h-10 overflow-hidden sm:h-14">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={value}
                  initial={{ y: '70%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-70%', opacity: 0 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="absolute inset-0 font-display text-3xl tabular-nums text-champagne-deep sm:text-5xl"
                >
                  {String(value).padStart(label === 'Days' ? 1 : 2, '0')}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="mt-2 font-serif text-xs italic tracking-wider text-botanical-deep/80 sm:text-base">{label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
