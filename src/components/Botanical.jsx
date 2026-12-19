// Hand-built SVG botanical corner: ivy-green vines, leaves and white roses.
const vineA = [[12, 30], [14, 62], [20, 92], [24, 124], [30, 156], [34, 186]]
const rose = (x, y, r) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fbf7ee" stroke="#e3d6b4" strokeWidth=".8" />
    <circle r={r * 0.72} fill="#f6efe0" stroke="#e3d6b4" strokeWidth=".7" />
    <path d={`M${-r * .45} 0 a${r * .45} ${r * .45} 0 1 1 ${r * .9} 0 M${-r * .22} 0 a${r * .22} ${r * .22} 0 1 1 ${r * .44} 0`} fill="none" stroke="#d6c59b" strokeWidth=".8" />
    <path d={`M${-r * .8} ${-r * .1} q${r * .3} ${r * .9} ${r * .8} ${r * .75}`} fill="none" stroke="#e3d6b4" strokeWidth=".6" />
  </g>
)
const leaf = (x, y, a, k) => (
  <ellipse key={k} rx="13" ry="5" fill={k % 2 ? '#587a52' : '#6c8d63'} transform={`translate(${x} ${y}) rotate(${a})`} opacity=".95" />
)

export function Corner({ className = '' }) {
  const leaves = []
  vineA.forEach(([x, y], i) => {
    leaves.push(leaf(x + 9, y, i % 2 ? 20 : -25, i * 2))
    leaves.push(leaf(x - 2, y + 6, i % 2 ? 160 : 200, i * 2 + 1))
    leaves.push(leaf(y + 0, x + 9, i % 2 ? 70 : 115, 40 + i * 2))
    leaves.push(leaf(y + 6, x - 2, i % 2 ? -70 : -115, 41 + i * 2))
  })
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden>
      <path d="M12 8 C 6 60, 24 120, 36 192" stroke="#3f5f3b" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 12 C 60 6, 120 24, 192 36" stroke="#3f5f3b" strokeWidth="1.6" strokeLinecap="round" />
      {leaves}
      {rose(34, 34, 26)}
      {rose(32, 112, 13)}
      {rose(112, 32, 13)}
      <circle cx="30" cy="164" r="5" fill="#fbf7ee" stroke="#e3d6b4" />
      <circle cx="164" cy="30" r="5" fill="#fbf7ee" stroke="#e3d6b4" />
    </svg>
  )
}

/** Four corners that frame a stage. Pass motion style via the wrapper. */
export function BotanicalCorners({ size = 'w-36 sm:w-52 md:w-64' }) {
  const base = `absolute ${size} drop-shadow-[0_4px_14px_rgba(0,0,0,.45)]`
  return (
    <>
      <Corner className={`${base} left-0 top-0`} />
      <Corner className={`${base} right-0 top-0 scale-x-[-1]`} />
      <Corner className={`${base} bottom-0 left-0 scale-y-[-1]`} />
      <Corner className={`${base} bottom-0 right-0 scale-[-1]`} />
    </>
  )
}
