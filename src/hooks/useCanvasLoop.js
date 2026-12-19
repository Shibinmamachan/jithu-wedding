import { useEffect } from 'react'

/** Runs a canvas animation that sizes itself to the element, handles DPR, and pauses off-screen. */
export function useCanvasLoop(canvasRef, { setup, frame, deps = [] }) {
  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    let w = 0, h = 0, raf = 0, visible = true, last = performance.now(), state
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = c.getBoundingClientRect()
      w = r.width; h = r.height
      if (!w || !h) return
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      state = setup(w, h)
    }
    const loop = (now) => {
      raf = 0
      if (!visible) return
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (state) { ctx.clearRect(0, 0, w, h); frame(ctx, state, w, h, dt, now / 1000) }
      raf = requestAnimationFrame(loop)
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(c)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop) }
    })
    io.observe(c)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
