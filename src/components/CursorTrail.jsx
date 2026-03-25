import { useEffect, useRef } from 'react'

const DOT_COUNT = 20          // number of trailing dots
const BASE_RADIUS = 5         // radius of the first (largest) dot
const EASE = 0.18             // lower = more lag / smoother snake

export default function CursorTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    // Resize canvas to fill viewport
    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Each dot keeps its own interpolated position
    const dots = Array.from({ length: DOT_COUNT }, () => ({
      x: window.innerWidth  / 2,
      y: window.innerHeight / 2,
    }))

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    let animId

    const onMouseMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMouseMove)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // First dot chases the real cursor
      dots[0].x += (mouse.x - dots[0].x) * EASE
      dots[0].y += (mouse.y - dots[0].y) * EASE

      // Each subsequent dot chases the one before it
      for (let i = 1; i < dots.length; i++) {
        dots[i].x += (dots[i - 1].x - dots[i].x) * EASE
        dots[i].y += (dots[i - 1].y - dots[i].y) * EASE
      }

      // Draw dots back-to-front so the lead dot is on top
      for (let i = dots.length - 1; i >= 0; i--) {
        const t      = 1 - i / dots.length          // 1 at front, 0 at back
        const radius = BASE_RADIUS * t
        const alpha  = 0.85 * t

        // Glow halo
        const grd = ctx.createRadialGradient(
          dots[i].x, dots[i].y, 0,
          dots[i].x, dots[i].y, radius * 3
        )
        grd.addColorStop(0, `rgba(23,145,200,${alpha * 0.6})`)
        grd.addColorStop(1, 'rgba(23,145,200,0)')
        ctx.beginPath()
        ctx.arc(dots[i].x, dots[i].y, radius * 3, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        // Solid core dot
        ctx.beginPath()
        ctx.arc(dots[i].x, dots[i].y, Math.max(radius, 0.5), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(23,145,200,${alpha})`
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',   // never blocks clicks
        zIndex: 9999,
      }}
    />
  )
}
