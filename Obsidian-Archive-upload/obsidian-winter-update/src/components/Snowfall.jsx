import { useEffect, useRef } from 'react'

// Soft snowfall drawn on a 2D canvas. Fewer flakes on phones; none at all
// when the visitor prefers reduced motion.
export default function Snowfall({ reducedMotion, density = 1 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || reducedMotion) return undefined
    const ctx = canvas.getContext('2d')
    const small = window.matchMedia('(max-width: 700px)').matches
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let flakes = []
    let frame = 0
    let last = performance.now()

    const makeFlake = (anywhere) => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -10,
      r: 0.6 + Math.random() * (small ? 1.8 : 2.4),
      speed: 14 + Math.random() * 38,
      drift: Math.random() * Math.PI * 2,
      sway: 6 + Math.random() * 18,
      alpha: 0.35 + Math.random() * 0.55,
    })

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.round((small ? 55 : 120) * density * Math.min(1.4, (width * height) / (1280 * 800)))
      flakes = Array.from({ length: count }, () => makeFlake(true))
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, width, height)
      for (const flake of flakes) {
        flake.drift += dt * 0.8
        flake.y += flake.speed * dt
        flake.x += Math.sin(flake.drift) * flake.sway * dt
        if (flake.y > height + 10) Object.assign(flake, makeFlake(false))
        ctx.globalAlpha = flake.alpha
        ctx.beginPath()
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
        ctx.fillStyle = '#f4f8ff'
        ctx.fill()
      }
      frame = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion, density])

  if (reducedMotion) return null
  return <canvas ref={ref} className="snowfall" aria-hidden="true" />
}
