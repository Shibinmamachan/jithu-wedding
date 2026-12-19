# Jithu & Sandra — A Cinematic Wedding Invitation

React + Vite + Tailwind + Framer Motion + GSAP + Lucide.

## Install & run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # test the production build
```
Requires Node 18+.

## How it works
- A black gate screen asks the visitor to tap **Open the Invitation** → music starts only after that interaction.
- Scroll plays the film: 10 sticky scenes, each driven by scroll progress (zoom, pan, text reveals, door opening, petals, particles), dipping through black between shots.
- Final screen: Save the Date, live countdown to 25 Jan 2027 (visitor's local time), add-to-calendar, card download.
- Auto-scroll starts when the invitation opens (≈2¼ min; change `SPEED` in `AutoScroll.jsx`). Touch, scroll, key press or the ⌄ button pauses it.
- Controls: play/pause + mute (top right), chapter dots (desktop), progress line.

## Music (placeholders included)
`src/assets/audio/romantic-theme.mp3` and `church-bell.mp3` are simple synthesized placeholders
(light harp-pluck arpeggio + soft flute melody, three bell strikes). Replace them with your own tracks using the
same base names (`.mp3`, `.wav` or `.ogg`). The bell rings in Scene 1 and Scene 10.

## Images
See `ASSET_MAPPING.md`. Replace/add `scene7.jpg`…`scene10.jpg` to upgrade scenes 7–10.

## Edit
- Wedding date: `src/components/WeddingCountdown.jsx` (`TARGET`) and `FinalInvitation.jsx` (`ICS`).
- Story text/camera: `src/components/StorySection.jsx`.
