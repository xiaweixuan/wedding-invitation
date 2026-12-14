import { useEffect, useRef, useState } from 'react'
import { photos } from '../invitation'

const hold = 6000
const fade = 1600
const interval = hold + fade

export function Backdrop() {
  const frame = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const node = frame.current!
    const images = Array.from(node.querySelectorAll('img'))
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = true
    let disposed = false
    const animations: Animation[] = []

    function update() {
      for (const animation of animations) {
        if (motion.matches) {
          animation.pause()
          animation.currentTime = 0
        } else if (!visible || document.hidden) animation.pause()
        else animation.play()
      }
    }

    // Keep at least three blur radii outside the frame throughout the pan.
    function resize() {
      const bleed = 24
      const width = node.clientWidth + 2 * bleed
      const height = node.clientHeight + 2 * bleed
      images.forEach((image, i) => {
        if (!image.naturalWidth) return
        const { x, y } = photos[i]
        const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
        const dx = image.naturalWidth * scale - width
        const dy = image.naturalHeight * scale - height
        image.style.width = width + dx + 'px'
        image.style.height = height + dy + 'px'
        image.style.left = -bleed - dx * x / 100 + 'px'
        image.style.top = -bleed - dy * y / 100 + 'px'
        const travel = (overflow: number, position: number) =>
          Math.max(0, Math.min(36, overflow * .2, overflow * Math.min(position, 100 - position) / 100))
        image.style.setProperty('--dx', travel(dx, x) + 'px')
        image.style.setProperty('--dy', travel(dy, y) + 'px')
      })
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(node)
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    viewport.observe(node)
    document.addEventListener('visibilitychange', update)
    motion.addEventListener('change', update)

    async function start() {
      const pending = images.map(image => image.decode().then(() => true, () => false))
      // Reveal the first picture without waiting for later photos over a slow connection.
      if (await pending[0] && !disposed) {
        resize()
        images[0].style.opacity = '1'
        setReady(true)
      }
      const decoded = await Promise.all(pending)
      if (disposed) return
      resize()
      const slides = images.filter((_, i) => decoded[i])
      const cycle = slides.length * interval
      slides.forEach((image, i) => {
        image.style.opacity = i === 0 ? '1' : '0'
        if (slides.length === 1) {
          animations.push(image.animate([
            { transform: 'translate(var(--dx), var(--dy))' },
            { transform: 'translate(calc(-1 * var(--dx)), calc(-1 * var(--dy)))' },
          ], { duration: interval + fade, direction: 'alternate', iterations: Infinity }))
          return
        }
        // The outgoing slide stays opaque until the incoming slide covers it.
        const timing = { duration: cycle, iterations: Infinity, delay: i * interval - fade, fill: 'both' as const }
        animations.push(image.animate([
          { transform: 'translate(var(--dx), var(--dy))' },
          { transform: 'translate(calc(-1 * var(--dx)), calc(-1 * var(--dy)))', offset: (interval + fade) / cycle },
        ], timing))
        animations.push(image.animate([
          { opacity: 0, zIndex: 1, easing: 'ease-in-out' },
          { opacity: 1, zIndex: 1, offset: fade / cycle },
          { opacity: 1, zIndex: 0, offset: interval / cycle },
          { opacity: 1, zIndex: 0, offset: (interval + fade) / cycle },
          { opacity: 0, zIndex: 0, offset: (interval + fade) / cycle },
          { opacity: 0, zIndex: 0 },
        ], timing))
      })
      update()
      setReady(true)
    }
    void start()
    return () => {
      disposed = true
      animations.forEach(animation => animation.cancel())
      sizes.disconnect()
      viewport.disconnect()
      motion.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <div className="backdrop" ref={frame} aria-hidden="true">
      {photos.map(({ src }, index) => (
        <img key={src} src={src} draggable={false} alt="" fetchPriority={index ? 'auto' : 'high'} />
      ))}
      <div className="pair" />
      <div className="tie" />
      <div className="ribbon" />
      <div className="loading" data-ready={ready} />
    </div>
  )
}
