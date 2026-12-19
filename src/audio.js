// Tiny audio engine shared by the intro button, the player and the scenes.
// Drop your own files into src/assets/audio/ using the same base names
// (romantic-theme.mp3|wav|ogg, church-bell.mp3|wav|ogg) and they are picked up automatically.
import { useSyncExternalStore } from 'react'

const pick = (mods) => {
  const keys = Object.keys(mods).sort((a, b) => Number(b.endsWith('.mp3')) - Number(a.endsWith('.mp3')))
  return keys.length ? mods[keys[0]] : null
}
const musicUrl = pick(import.meta.glob('./assets/audio/romantic-theme.*', { eager: true, query: '?url', import: 'default' }))
const bellUrl = pick(import.meta.glob('./assets/audio/church-bell.*', { eager: true, query: '?url', import: 'default' }))

const MUSIC_VOLUME = 0.5
let state = { started: false, playing: false, muted: false }
const listeners = new Set()
const set = (patch) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

let music = null
let bell = null
const ensure = () => {
  if (!music && musicUrl) {
    music = new Audio(musicUrl)
    music.loop = true
    music.preload = 'auto'
    music.volume = 0
  }
  if (!bell && bellUrl) {
    bell = new Audio(bellUrl)
    bell.volume = 0.7
  }
}
const fadeTo = (target, ms = 2500) => {
  if (!music) return
  const from = music.volume
  const t0 = performance.now()
  const tick = (now) => {
    const k = Math.min((now - t0) / ms, 1)
    music.volume = Math.min(1, Math.max(0, from + (target - from) * k))
    if (k < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export const audio = {
  /** Must be called from a user gesture (the "Open the invitation" button). */
  start() {
    ensure()
    set({ started: true })
    if (!music) return
    music.muted = state.muted
    music.play().then(() => { set({ playing: true }); fadeTo(MUSIC_VOLUME) }).catch(() => set({ playing: false }))
  },
  togglePlay() {
    ensure()
    if (!music) return
    if (music.paused) music.play().then(() => { set({ playing: true }); fadeTo(MUSIC_VOLUME, 800) }).catch(() => {})
    else { music.pause(); set({ playing: false }) }
  },
  toggleMute() {
    const muted = !state.muted
    if (music) music.muted = muted
    if (bell) bell.muted = muted
    set({ muted })
  },
  ringBell() {
    if (!state.started || state.muted) return
    ensure()
    if (bell) { bell.currentTime = 0; bell.play().catch(() => {}) }
  },
}

export const useAudio = () =>
  useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb) }, () => state)
