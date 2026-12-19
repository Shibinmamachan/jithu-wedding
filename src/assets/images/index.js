// Asset manifest. Each story scene maps to one of your Gemini illustrations (see ASSET_MAPPING.md).
// To use a brand-new picture for a scene, drop `sceneN.jpg|png|webp` into this folder
// (e.g. scene7.jpg) — it is picked up automatically, no code change needed.
import scene1 from './scene1.jpg'
import scene2 from './scene2.jpg'
import scene2b from './scene2b.jpg'
import scene3 from './scene3.jpg'
import scene4 from './scene4.jpg'
import scene5 from './scene5.jpg'
import scene6 from './scene6.jpg'
import finalCard from './final-card.jpg'

const overrides = import.meta.glob('./scene*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const override = (n) =>
  ['jpg', 'jpeg', 'png', 'webp'].map((e) => overrides[`./scene${n}.${e}`]).find(Boolean)

export const images = {
  scene1: override(1) ?? scene1, // church exterior, morning mist
  scene2: override(2) ?? scene2, // Jithu walking the garden
  scene2b: scene2b,              // Sandra walking the garden
  scene3: override(3) ?? scene3, // the couple meeting
  scene4: override(4) ?? scene4, // hand in hand, golden hour
  scene5: override(5) ?? scene5, // the proposal
  scene6: override(6) ?? scene6, // church interior, altar (couple at altar)
  scene7: override(7) ?? scene6, // bridal entrance  (re-uses church interior until a dedicated image is added)
  scene8: override(8) ?? scene6, // first moment at altar
  scene9: override(9) ?? scene6, // ring exchange
  scene10: override(10) ?? scene1, // finale (church exterior zoom-out)
  finalCard,
}
