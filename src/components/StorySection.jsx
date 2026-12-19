import { useRef } from 'react'
import { motion, useTransform, useMotionValueEvent } from 'framer-motion'
import { Bell, ChevronDown } from 'lucide-react'
import CinematicScene, { SceneImage, Reveal, Caption, Sparkle, Vignette } from './CinematicScene'
import { BotanicalCorners } from './Botanical'
import GoldParticles from './GoldParticles'
import FloatingPetals from './FloatingPetals'
import { images } from '../assets/images'
import { audio } from '../audio'

/** Fires the church-bell sound once when a scene passes `at`. */
function BellTrigger({ p, at }) {
  const fired = useRef(false)
  useMotionValueEvent(p, 'change', (v) => {
    if (v > at && !fired.current) { fired.current = true; audio.ringBell() }
    if (v < at - 0.12) fired.current = false
  })
  return null
}

/* ───────────────── SCENE 1 — THE MAGICAL OPENING ───────────────── */
function Opening({ p }) {
  const church = useTransform(p, [0.1, 0.42], [0, 1])
  const mist = useTransform(p, [0.12, 0.36, 0.72], [0, 0.9, 0])
  const dust = useTransform(p, [0, 0.5, 1], [1, 0.8, 0.4])
  const flora = useTransform(p, [0.42, 0.7], [0, 1])
  const floraScale = useTransform(p, [0.42, 0.7], [1.25, 1])
  const hint = useTransform(p, [0, 0.06], [1, 0])
  return (
    <>
      <SceneImage src={images.scene1} p={p} scale={[1.02, 1.55]} origin="55% 60%" opacity={church} eager />
      <motion.div className="mist absolute inset-0" style={{ opacity: mist }} />
      <motion.div className="absolute inset-0" style={{ opacity: dust }}><GoldParticles count={90} /></motion.div>
      <motion.div className="absolute inset-0" style={{ opacity: flora, scale: floraScale }}><BotanicalCorners /></motion.div>
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.14, 0.48]}>Every love story is beautiful…</Reveal>
        <Reveal p={p} at={[0.52, 0.98]} hold>But ours is written in <span className="gold-text">forever.</span></Reveal>
      </Caption>
      <motion.div style={{ opacity: hint }} className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center text-champagne-light/80">
        <span className="font-serif text-sm italic">scroll to begin</span>
        <ChevronDown className="mt-1 h-5 w-5 animate-bounce" strokeWidth={1.2} />
      </motion.div>
      <BellTrigger p={p} at={0.5} />
    </>
  )
}

/* ───────────────── SCENE 2 — TWO DIFFERENT JOURNEYS ───────────────── */
function Journeys({ p }) {
  const jithu = useTransform(p, [0, 0.4, 0.54], [1, 1, 0])
  const sandra = useTransform(p, [0.46, 0.6, 1], [0, 1, 1])
  return (
    <>
      <SceneImage src={images.scene2} p={p} scale={[1.05, 1.2]} y={[1.5, -1.5]} origin="50% 55%" opacity={jithu} />
      <SceneImage src={images.scene2b} p={p} scale={[1.2, 1.05]} x={[-2, 2]} origin="50% 55%" opacity={sandra} />
      <GoldParticles count={34} speed={0.7} />
      <Vignette />
      <Reveal p={p} at={[0.04, 0.42]} variant="kicker" className="top-[13dvh]">JITHU</Reveal>
      <Reveal p={p} at={[0.58, 0.96]} variant="kicker" className="top-[13dvh]">SANDRA</Reveal>
      <Caption>
        <Reveal p={p} at={[0.1, 0.46]} variant="narration">Two different lives, two beautiful dreams,</Reveal>
        <Reveal p={p} at={[0.56, 0.98]} variant="narration">waiting for destiny to bring them together.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 3 — THE BEGINNING OF LOVE ───────────────── */
function Beginning({ p }) {
  const petals = useTransform(p, [0, 0.3], [0, 1])
  return (
    <>
      {/* slow push in to their smiling faces */}
      <SceneImage src={images.scene3} p={p} scale={[1.05, 1.85]} origin="51% 33%" bright={[0.9, 1.08]} />
      <motion.div className="absolute inset-0" style={{ opacity: petals }}><FloatingPetals count={46} speed={0.8} /></motion.div>
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.4, 0.96]}>Some meetings are written in the stars.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 4 — GROWING TOGETHER ───────────────── */
function Growing({ p }) {
  const gold = useTransform(p, [0, 0.4], [0.15, 0.55])
  return (
    <>
      <SceneImage src={images.scene4} p={p} scale={[1.05, 1.3]} y={[0, -2]} origin="50% 62%" />
      <motion.div className="absolute inset-0 bg-gradient-to-tr from-amber-500/50 via-transparent to-amber-200/40 mix-blend-soft-light" style={{ opacity: gold }} />
      <GoldParticles count={60} speed={0.9} />
      <FloatingPetals count={14} speed={0.7} />
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.2, 0.92]} variant="narration">With every smile and every memory, their hearts grew closer.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 5 — THE PROMISE ───────────────── */
function Promise({ p }) {
  return (
    <>
      {/* cinematic slow-motion: eased, very slow push toward the ring */}
      <SceneImage src={images.scene5} p={p} scale={[1.0, 1.55]} origin="56% 46%" bright={[0.92, 1.08]}>
        <Sparkle left="49.6%" top="53.2%" size={46} />
        <Sparkle left="52.5%" top="51%" size={22} delay={0.8} />
      </SceneImage>
      <GoldParticles count={50} speed={0.45} />
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.2, 0.58]}>And then came a promise…</Reveal>
        <Reveal p={p} at={[0.6, 1]} variant="big" hold>Forever.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 6 — THE WEDDING CHURCH ───────────────── */
function Church({ p }) {
  const outside = useTransform(p, [0.12, 0.42], [1, 0])
  const inside = useTransform(p, [0.28, 0.5], [0, 1])
  const lower = useTransform(p, [0.3, 0.55], [0, 1])
  return (
    <>
      <SceneImage src={images.scene6} p={p} scale={[1.0, 1.45]} origin="50% 10%" opacity={inside} bright={[0.7, 0.95]} />
      <SceneImage src={images.scene1} p={p} scale={[1.2, 2.3]} origin="58% 66%" opacity={outside} />
      {/* altar glow & the lower half stays a warm silhouette until the bride arrives */}
      <motion.div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/85 to-transparent" style={{ opacity: lower, top: '38%' }} />
      <div className="candle absolute inset-0" />
      <GoldParticles count={40} speed={0.4} />
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.5, 1]} hold>The day they dreamed of is finally here.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 7 — SANDRA'S BRIDAL ENTRANCE ───────────────── */
function Door({ p, side }) {
  const left = side === 'l'
  const rot = useTransform(p, [0.04, 0.5], [0, left ? 82 : -82])
  const fade = useTransform(p, [0.4, 0.55], [1, 0])
  return (
    <motion.div
      className={`door-wood absolute bottom-0 top-0 w-1/2 ${left ? 'left-0' : 'right-0'}`}
      style={{ rotateY: rot, opacity: fade, transformOrigin: left ? '0% 50%' : '100% 50%' }}
    >
      <div className="absolute inset-x-[12%] top-[10%] bottom-[8%] rounded-t-[999px] border border-champagne/40" />
      <div className="absolute inset-x-[24%] top-[26%] bottom-[22%] rounded-t-[999px] border border-champagne/25" />
      <span className={`absolute top-1/2 h-3 w-3 rounded-full bg-champagne shadow-[0_0_10px_#f3e3b5] ${left ? 'right-3' : 'left-3'}`} />
    </motion.div>
  )
}
function Bride({ p }) {
  const light = useTransform(p, [0.02, 0.38, 1], [0, 1, 0.35])
  const doorway = useTransform(p, [0.04, 0.3, 0.55], [0.0, 1, 0])
  const petals = useTransform(p, [0.3, 0.5], [0, 1])
  return (
    <>
      <SceneImage src={images.scene7} p={p} scale={[1.2, 1.75]} origin="73% 44%" pos="50% 50%" bright={[0.3, 1.05]} />
      <motion.div className="absolute inset-0 mix-blend-screen" style={{ opacity: light, background: 'radial-gradient(70% 55% at 50% 40%, rgba(255,226,150,.65), transparent 70%)' }} />
      <motion.div className="absolute inset-y-0 left-1/2 w-[30%] -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-100 to-transparent blur-xl" style={{ opacity: doorway }} />
      <div className="absolute inset-0 [perspective:1500px]">
        <Door p={p} side="l" />
        <Door p={p} side="r" />
      </div>
      <motion.div className="absolute inset-0" style={{ opacity: petals }}><FloatingPetals count={50} speed={0.55} /></motion.div>
      <GoldParticles count={40} speed={0.4} />
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.46, 0.98]} variant="narration">The doors open… and there she is.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 8 — THE FIRST MOMENT TOGETHER ───────────────── */
function FirstMoment({ p }) {
  const faces = useTransform(p, [0, 0.46, 0.58], [1, 1, 0])
  const hands = useTransform(p, [0.44, 0.58, 1], [0, 1, 1])
  return (
    <>
      <SceneImage src={images.scene8} p={p} scale={[1.2, 1.95]} origin="51% 41%" opacity={faces} />
      <SceneImage src={images.scene8} p={p} scale={[1.9, 2.5]} origin="42% 51%" opacity={hands}>
        <Sparkle left="43.5%" top="51.5%" size={30} />
      </SceneImage>
      <GoldParticles count={36} speed={0.5} />
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.14, 0.92]} variant="narration">Today, two journeys become one.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 9 — THE WEDDING VOWS ───────────────── */
function Vows({ p }) {
  const wide = useTransform(p, [0, 0.3, 0.45], [1, 1, 0])
  const rings = useTransform(p, [0.28, 0.45, 1], [0, 1, 1])
  return (
    <>
      <SceneImage src={images.scene9} p={p} scale={[1.0, 1.3]} origin="50% 30%" opacity={wide} />
      <SceneImage src={images.scene9} p={p} scale={[1.7, 2.7]} origin="44% 53%" opacity={rings}>
        <Sparkle left="43%" top="52.6%" size={34} />
        <Sparkle left="63%" top="74%" size={26} delay={1.1} />
      </SceneImage>
      <div className="candle absolute inset-0" />
      <GoldParticles count={40} speed={0.4} />
      <Vignette />
      <Caption>
        <Reveal p={p} at={[0.42, 1]} hold>Today, tomorrow and always.</Reveal>
      </Caption>
    </>
  )
}

/* ───────────────── SCENE 10 — THE GRAND FINALE ───────────────── */
function Finale({ p }) {
  const bells = useTransform(p, [0.1, 0.2, 0.7, 0.85], [0, 1, 1, 0])
  const burst = useTransform(p, [0.05, 0.25], [0, 1])
  return (
    <>
      {/* the camera pulls back to reveal the whole church */}
      <SceneImage src={images.scene10} p={p} scale={[1.85, 1.0]} origin="57% 64%" bright={[1.1, 1]} />
      <motion.div className="absolute inset-0" style={{ opacity: burst }}>
        <FloatingPetals count={130} speed={1.5} />
      </motion.div>
      <GoldParticles count={50} />
      <Vignette />
      <motion.div style={{ opacity: bells }} className="absolute inset-x-0 top-[12dvh] flex justify-center text-champagne-light">
        <motion.span animate={{ rotate: [-20, 20, -20] }} transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }} style={{ originY: 0 }}>
          <Bell className="h-9 w-9 drop-shadow-[0_0_12px_rgba(255,226,150,.9)]" strokeWidth={1.2} />
        </motion.span>
      </motion.div>
      <Caption>
        <Reveal p={p} at={[0.5, 1]} hold>Our forever begins.</Reveal>
      </Caption>
      <BellTrigger p={p} at={0.1} />
    </>
  )
}

const SCENES = [
  { id: 'scene-1', label: 'The magical opening', h: 340, C: Opening, first: true },
  { id: 'scene-2', label: 'Two different journeys', h: 340, C: Journeys },
  { id: 'scene-3', label: 'The beginning of love', h: 300, C: Beginning },
  { id: 'scene-4', label: 'Growing together', h: 300, C: Growing },
  { id: 'scene-5', label: 'The promise', h: 340, C: Promise },
  { id: 'scene-6', label: 'The wedding church', h: 320, C: Church },
  { id: 'scene-7', label: "Sandra's bridal entrance", h: 320, C: Bride },
  { id: 'scene-8', label: 'The first moment together', h: 300, C: FirstMoment },
  { id: 'scene-9', label: 'The wedding vows', h: 320, C: Vows },
  { id: 'scene-10', label: 'The grand finale', h: 340, C: Finale },
]

export default function StorySection() {
  return (
    <div>
      {SCENES.map(({ id, label, h, C, first }) => (
        <CinematicScene key={id} id={id} label={label} height={h} first={first}>
          {(p) => <C p={p} />}
        </CinematicScene>
      ))}
    </div>
  )
}
