import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type WheelEvent } from 'react'
import { AttendanceForm } from '../AttendanceForm'
import doodleBoy from '../assets/sheet/doodle-boy.png'
import doodleBoy2 from '../assets/sheet/doodle-boy-2.png'
import doodleBoy3 from '../assets/sheet/doodle-boy-3.png'
import doodleCalendarSitting from '../assets/sheet/doodle-calendar-sitting.png'
import doodleGirl from '../assets/sheet/doodle-girl.png'
import doodleGirl2 from '../assets/sheet/doodle-girl-2.png'
import doodleGirl3 from '../assets/sheet/doodle-girl-3.png'
import doodleLift from '../assets/sheet/doodle-lift.png'
import doodlePeeking from '../assets/sheet/doodle-peeking.png'
import doodlePeekingHappy from '../assets/sheet/doodle-peeking-happy.png'
import doodleRunning from '../assets/sheet/doodle-running.png'
import doodleStudents from '../assets/sheet/doodle-students.png'
import patioSketch from '../assets/sheet/patio-sketch.png'
import venueMap from '../assets/sheet/venue-map.png'
import { invitation } from '../invitation'
import './SummerLoveSheet.css'

const BOY_DOODLE_FRAMES = [doodleBoy, doodleBoy2, doodleBoy3]
const GIRL_DOODLE_FRAMES = [doodleGirl, doodleGirl2, doodleGirl3]
const DOODLE_CYCLE = [0, 1, 2, 1]

function StopMotionDoodle({
  frames,
  className,
  phaseOffset = 0,
}: {
  frames: readonly string[]
  className: string
  phaseOffset?: number
}) {
  const hostRef = useRef<HTMLSpanElement>(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const host = hostRef.current
    if (!host) return

    let timer = 0
    const start = () => {
      if (timer) return
      timer = window.setInterval(() => {
        setStep(prev => (prev + 1) % DOODLE_CYCLE.length)
      }, 480)
    }
    const stop = () => {
      if (!timer) return
      window.clearInterval(timer)
      timer = 0
    }

    if (typeof IntersectionObserver === 'undefined') {
      start()
      return stop
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0]?.isIntersecting) start()
        else stop()
      },
      { rootMargin: '80px 0px' },
    )
    observer.observe(host)
    return () => {
      observer.disconnect()
      stop()
    }
  }, [])

  const activeIdx = DOODLE_CYCLE[(step + phaseOffset) % DOODLE_CYCLE.length]

  return (
    <span ref={hostRef} className={`sl-greeting-doodle ${className}`} aria-hidden="true">
      {frames.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          className="sl-greeting-doodle-frame"
          data-active={i === activeIdx ? 'true' : 'false'}
          draggable={false}
        />
      ))}
    </span>
  )
}

function RedBowDoodle({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-bow ${className}`} viewBox="0 0 64 56" fill="none" aria-hidden="true">
      <path d="M32 23 C20 11, 8 15, 11 26 C14 35, 25 32, 32 25 Z" fill="#a61b1b" stroke="#2b2724" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M32 23 C44 11, 56 15, 53 26 C50 35, 39 32, 32 25 Z" fill="#a61b1b" stroke="#2b2724" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M30 26 C24 36, 20 44, 18 52 M34 26 C40 36, 44 44, 46 52" stroke="#a61b1b" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M30 26 C24 36, 20 44, 18 52 M34 26 C40 36, 44 44, 46 52" stroke="#2b2724" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="32" cy="24" r="4.2" fill="#8f1414" stroke="#2b2724" strokeWidth="1.5" />
    </svg>
  )
}

function CornerMusicStars({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-notes ${className}`} viewBox="0 0 72 56" fill="none" aria-hidden="true">
      <path d="M18 11 L20 17 L26 17 L21 21 L23 27 L18 23 L13 27 L15 21 L10 17 L16 17 Z" fill="#a61b1b" />
      <path d="M40 35a4.5 3.5 0 1 1-3-3.3V14l18-3.5v18.5a4.5 3.5 0 1 1-3-3.3V14.2L40 16.6V35Z" fill="#a61b1b" />
      <path d="M60 12 L61.5 16 L65.5 16 L62.3 18.4 L63.5 22.4 L60 20 L56.5 22.4 L57.7 18.4 L54.5 16 L58.5 16 Z" fill="#a61b1b" opacity="0.85" />
    </svg>
  )
}

function ThreeStarsDoodle({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-stars ${className}`} viewBox="0 0 48 54" fill="none" aria-hidden="true">
      <path d="M16 7 L18.5 13.5 L25 14 L20 18.2 L21.6 24.5 L16 21 L10.4 24.5 L12 18.2 L7 14 L13.5 13.5 Z" fill="#2b2724" />
      <path d="M33 20 L35 24.8 L40 25.2 L36.2 28.4 L37.4 33.2 L33 30.6 L28.6 33.2 L29.8 28.4 L26 25.2 L31 24.8 Z" fill="#e6dcc6" stroke="#2b2724" strokeWidth="1.2" />
      <path d="M18 33 L19.8 37.5 L24.5 38 L21 41 L22 45.5 L18 43 L14 45.5 L15 41 L11.5 38 L16.2 37.5 Z" fill="#9a958d" />
    </svg>
  )
}

function HeartBubbleDoodle({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-heart-bubble ${className}`} viewBox="0 0 64 46" fill="none" aria-hidden="true">
      <circle cx="11" cy="34" r="3" fill="#fffaf2" stroke="#2b2724" strokeWidth="1.3" />
      <circle cx="19" cy="29" r="4" fill="#fffaf2" stroke="#2b2724" strokeWidth="1.3" />
      <ellipse cx="38" cy="21" rx="16" ry="13" fill="#fffaf2" stroke="#2b2724" strokeWidth="1.4" />
      <path d="M38 27 C38 27, 30 22, 30 17.5 C30 14.8, 32.2 13.5, 34.4 13.5 C36 13.5, 37.4 14.4, 38 15.6 C38.6 14.4, 40 13.5, 41.6 13.5 C43.8 13.5, 46 14.8, 46 17.5 C46 22, 38 27, 38 27 Z" fill="#a61b1b" />
      <path d="M56 8 L57.5 11.5 L61 13 L57.5 14.5 L56 18 L54.5 14.5 L51 13 L54.5 11.5 Z" fill="#a61b1b" opacity="0.8" />
    </svg>
  )
}

function getCountdown(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now())
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

function FeaturePhotoDeck({ photos }: { photos: string[] }) {
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [leavingDir, setLeavingDir] = useState<0 | -1 | 1>(0)
  const startXRef = useRef(0)
  const movedRef = useRef(false)
  const leavingRef = useRef(false)

  function stepDeck(dir: -1 | 1) {
    if (leavingRef.current || photos.length <= 1) return
    leavingRef.current = true
    setLeavingDir(dir)
    window.setTimeout(() => {
      setIndex(i => (i + (dir === -1 ? 1 : photos.length - 1)) % photos.length)
      setLeavingDir(0)
      setDragX(0)
      leavingRef.current = false
    }, 300)
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (leavingRef.current) return
    startXRef.current = e.clientX
    movedRef.current = false
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging) return
    const dx = e.clientX - startXRef.current
    if (Math.abs(dx) > 6) movedRef.current = true
    setDragX(dx)
  }

  function onPointerUp() {
    if (!dragging) return
    setDragging(false)
    if (!movedRef.current) {
      stepDeck(-1)
    } else if (dragX < -42) {
      stepDeck(-1)
    } else if (dragX > 42) {
      stepDeck(1)
    } else {
      setDragX(0)
    }
  }

  // Pull progress (0..1) while user drags left so back cards smoothly rise forward
  const pull = dragging ? Math.min(1, Math.max(0, -dragX / 160)) : leavingDir === -1 ? 1 : 0
  const visibleLayers = [2, 1, 0].filter(o => o < photos.length)

  return (
    <div className="sl-deck-wrap">
      <div
        className="sl-deck-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          setDragging(false)
          setDragX(0)
        }}
        role="button"
        tabIndex={0}
        aria-label="左滑或轻点切换下一张婚纱照"
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            stepDeck(-1)
          } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            stepDeck(1)
          }
        }}
      >
        <CornerMusicStars className="sl-corner-tl sl-deck-corner" />
        {visibleLayers.map(offset => {
          const photoIdx = (index + offset) % photos.length
          const isTop = offset === 0
          const effectiveOffset = isTop ? 0 : Math.max(0, offset - pull)
          const shiftX = effectiveOffset * 13
          const scale = 1 - effectiveOffset * 0.052
          const fanRotate = effectiveOffset * 2.4

          let transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) scale(${scale.toFixed(3)}) rotate(${fanRotate.toFixed(2)}deg)`
          let opacity = 1
          if (isTop && leavingDir !== 0) {
            transform = `translate3d(${leavingDir * 112}%, 0, 0) rotate(${leavingDir * 4.5}deg)`
            opacity = 0
          } else if (isTop && dragging) {
            transform = `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.025}deg)`
          }

          return (
            <div
              key={`${photoIdx}-${offset}`}
              className={`sl-deck-card ${isTop ? 'is-top' : ''} ${dragging && isTop ? 'is-dragging' : ''}`}
              style={{
                zIndex: 10 - offset,
                transform,
                opacity,
                filter: isTop
                  ? 'drop-shadow(0 4px 10px rgb(43 39 36 / 14%))'
                  : `drop-shadow(0 3px 7px rgb(43 39 36 / 11%)) brightness(${(1 - effectiveOffset * 0.055).toFixed(3)})`,
              }}
            >
              <div className="sl-deckled-paper">
                <img src={photos[photoIdx]} alt="婚纱照" draggable={false} />
              </div>
            </div>
          )
        })}
        <CornerMusicStars className="sl-corner-br sl-deck-corner" />
      </div>
    </div>
  )
}

function wrapMarqueeOffset(x: number, halfWidth: number) {
  if (halfWidth <= 0) return 0
  let next = x % halfWidth
  if (next > 0) next -= halfWidth
  return next
}

function DraggableMarqueeRow({
  photos,
  rowIdx,
  rowStartIdx,
  direction,
  speed,
  paused,
  onPhotoClick,
}: {
  photos: string[]
  rowIdx: number
  rowStartIdx: number
  direction: -1 | 1
  speed: number
  paused: boolean
  onPhotoClick: (photo: { src: string; alt: string }) => void
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const initializedRef = useRef(false)
  const velocityRef = useRef(0)
  const pointerDownRef = useRef(false)
  const pointerIdRef = useRef<number | null>(null)
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const startYRef = useRef(0)
  const lastXRef = useRef(0)
  const lastTimeRef = useRef(0)
  const hoveringRef = useRef(false)
  const pausedRef = useRef(paused)
  const inViewRef = useRef(true)
  const suppressClickUntilRef = useRef(0)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let raf = 0
    let prev = performance.now()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

    function tick(now: number) {
      raf = 0
      if (!inViewRef.current) return

      const dt = Math.min(0.05, Math.max(0, (now - prev) / 1000))
      prev = now

      const track = trackRef.current
      if (track) {
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0) {
          if (!initializedRef.current) {
            // Stagger initial offset per row so rows feel organic and reverse rows start cleanly
            offsetRef.current = direction === 1 ? -halfWidth * 0.5 : -((rowIdx * 84) % halfWidth)
            initializedRef.current = true
          }

          if (!isDraggingRef.current) {
            if (Math.abs(velocityRef.current) > 0.02) {
              offsetRef.current += velocityRef.current * (dt * 1000)
              velocityRef.current *= Math.pow(0.92, dt * 60)
            } else {
              velocityRef.current = 0
              if (!pausedRef.current && !hoveringRef.current && !reduced) {
                offsetRef.current += direction * speed * dt
              }
            }
          }

          offsetRef.current = wrapMarqueeOffset(offsetRef.current, halfWidth)
          track.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`
        }
      }

      raf = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (raf) return
      prev = performance.now()
      raf = requestAnimationFrame(tick)
    }

    const stopLoop = () => {
      if (!raf) return
      cancelAnimationFrame(raf)
      raf = 0
    }

    if (typeof IntersectionObserver === 'undefined') {
      inViewRef.current = true
      startLoop()
      return stopLoop
    }

    const observer = new IntersectionObserver(
      entries => {
        const visible = Boolean(entries[0]?.isIntersecting)
        inViewRef.current = visible
        if (visible) startLoop()
        else stopLoop()
      },
      { rootMargin: '140px 0px' },
    )
    observer.observe(viewport)
    return () => {
      observer.disconnect()
      stopLoop()
    }
  }, [direction, rowIdx, speed])

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    pointerDownRef.current = true
    pointerIdRef.current = e.pointerId
    isDraggingRef.current = false
    startXRef.current = e.clientX
    startYRef.current = e.clientY
    lastXRef.current = e.clientX
    lastTimeRef.current = performance.now()
    velocityRef.current = 0
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!pointerDownRef.current || e.pointerId !== pointerIdRef.current) return

    if (!isDraggingRef.current) {
      const dxTotal = e.clientX - startXRef.current
      const dyTotal = e.clientY - startYRef.current
      if (Math.abs(dyTotal) > 8 && Math.abs(dyTotal) > Math.abs(dxTotal)) {
        pointerDownRef.current = false
        pointerIdRef.current = null
        return
      }
      if (Math.abs(dxTotal) > 5) {
        isDraggingRef.current = true
        setDragging(true)
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
        } catch {
          // Ignore if capture is unsupported
        }
        lastXRef.current = e.clientX
        lastTimeRef.current = performance.now()
      }
      return
    }

    const now = performance.now()
    const dx = e.clientX - lastXRef.current
    const dtMs = Math.max(4, now - lastTimeRef.current)
    offsetRef.current += dx
    const instV = Math.max(-2.2, Math.min(2.2, dx / dtMs))
    velocityRef.current = velocityRef.current * 0.45 + instV * 0.55
    lastXRef.current = e.clientX
    lastTimeRef.current = now
  }

  function finishDrag(e: PointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== null && e.pointerId !== pointerIdRef.current) return
    if (isDraggingRef.current) {
      suppressClickUntilRef.current = performance.now() + 180
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId)
        }
      } catch {
        // Ignore release errors
      }
    }
    pointerDownRef.current = false
    pointerIdRef.current = null
    isDraggingRef.current = false
    setDragging(false)
  }

  function onWheel(e: WheelEvent<HTMLDivElement>) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
      offsetRef.current -= e.deltaX
      velocityRef.current = 0
    }
  }

  return (
    <div
      ref={viewportRef}
      className={`sl-marquee-viewport ${dragging ? 'is-dragging' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onWheel={onWheel}
      onPointerEnter={e => {
        if (e.pointerType === 'mouse') hoveringRef.current = true
      }}
      onPointerLeave={() => {
        hoveringRef.current = false
      }}
    >
      <div ref={trackRef} className="sl-marquee-track">
        {[0, 1].map(copy => (
          <div key={copy} className="sl-marquee-group" aria-hidden={copy === 1}>
            {photos.map((src, idx) => {
              const label = `时光合影 ${rowStartIdx + idx + 1}`
              return (
                <button
                  key={`${copy}-${rowIdx}-${idx}`}
                  type="button"
                  className="sl-strip-item"
                  tabIndex={copy === 1 ? -1 : 0}
                  aria-label={`放大查看${label}`}
                  onClick={() => {
                    if (performance.now() < suppressClickUntilRef.current) return
                    onPhotoClick({ src, alt: label })
                  }}
                >
                  <div className="sl-strip-card">
                    <img
                      src={src}
                      alt={label}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

const HEART_COLORS = ['#d9383a', '#e85d75', '#f28ca0', '#b8252a', '#ef6c7a']
const BURST_PETAL_COLORS = ['#f6cbd4', '#f2aebe', '#e6899d', '#fae0e5', '#df788e', '#f8d7de']
const CAL_COUPLE_GREETINGS = [
  '3.27 不见不散 ♥',
  '等你来吃喜糖呀',
  '欢迎来见证我们 :)',
  '一定要来哦 ~',
  '我们结婚啦！',
] as const

interface BurstPetal {
  id: number
  cardIdx: number
  startX: number
  startY: number
  dx: number
  peakY: number
  endY: number
  rot: number
  size: number
  delay: number
  color: string
}

const SPRING_PETALS = [
  { left: 10, size: 13, duration: 11.8, delay: -2.4, sway: 22, rot: 210, color: '#f2bcc7', opacity: 0.72 },
  { left: 28, size: 11, duration: 14.2, delay: -8.6, sway: -18, rot: -185, color: '#f7d5dc', opacity: 0.65 },
  { left: 48, size: 14, duration: 12.6, delay: -5.1, sway: 26, rot: 240, color: '#e79eab', opacity: 0.62 },
  { left: 66, size: 12, duration: 15.0, delay: -11.3, sway: -24, rot: -220, color: '#f3c4cd', opacity: 0.7 },
  { left: 84, size: 15, duration: 10.8, delay: -3.8, sway: -20, rot: 195, color: '#e28f9f', opacity: 0.58 },
  { left: 20, size: 10, duration: 13.4, delay: -10.2, sway: 16, rot: -160, color: '#f8dce2', opacity: 0.68 },
  { left: 76, size: 12, duration: 12.2, delay: -6.9, sway: 20, rot: 205, color: '#ebb0bc', opacity: 0.64 },
] as const

interface FloatingHeart {
  id: number
  startX: number
  startY: number
  dx: number
  dy: number
  rot: number
  scale: number
  delay: number
  color: string
}

function WeddingCountdown({ targetMs }: { targetMs: number }) {
  const [countdown, setCountdown] = useState(() => getCountdown(targetMs))
  const [cdPopCounts, setCdPopCounts] = useState([0, 0, 0, 0])
  const [cdPetals, setCdPetals] = useState<BurstPetal[]>([])
  const petalIdRef = useRef(0)
  const petalTimersRef = useRef<number[]>([])

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown(targetMs))
    }, 1000)
    return () => window.clearInterval(id)
  }, [targetMs])

  useEffect(() => {
    const pTimers = petalTimersRef.current
    return () => {
      pTimers.forEach(id => window.clearTimeout(id))
    }
  }, [])

  function triggerCountdownBurst(cardIdx: number) {
    setCdPopCounts(prev => prev.map((c, i) => (i === cardIdx ? c + 1 : c)))
    const count = 9
    const batch: BurstPetal[] = Array.from({ length: count }, (_, i) => {
      const spread = (i - (count - 1) / 2) / ((count - 1) / 2)
      const dx = spread * (44 + Math.random() * 20) + (Math.random() - 0.5) * 14
      const peakY = -(36 + Math.random() * 34)
      return {
        id: ++petalIdRef.current,
        cardIdx,
        startX: 50 + spread * 22 + (Math.random() - 0.5) * 10,
        startY: 26 + (Math.random() - 0.5) * 16,
        dx,
        peakY,
        endY: peakY + 26 + Math.random() * 24,
        rot: spread * 140 + (Math.random() - 0.5) * 90,
        size: 10 + Math.random() * 5,
        delay: i * 24 + Math.random() * 20,
        color: BURST_PETAL_COLORS[(petalIdRef.current + i) % BURST_PETAL_COLORS.length],
      }
    })
    setCdPetals(prev => [...prev.slice(-36), ...batch])
    const ids = new Set(batch.map(p => p.id))
    const tid = window.setTimeout(() => {
      setCdPetals(prev => prev.filter(p => !ids.has(p.id)))
      petalTimersRef.current = petalTimersRef.current.filter(t => t !== tid)
    }, 1150)
    petalTimersRef.current.push(tid)
  }

  return (
    <div className="sl-countdown" aria-label="婚礼倒计时" data-reveal="delay">
      {[
        { value: countdown.days, unit: '天' },
        { value: countdown.hours, unit: '时' },
        { value: countdown.minutes, unit: '分' },
        { value: countdown.seconds, unit: '秒' },
      ].map((item, idx) => {
        const cardPetals = cdPetals.filter(p => p.cardIdx === idx)
        return (
          <div key={item.unit} className="sl-cd-slot">
            <button
              key={cdPopCounts[idx]}
              type="button"
              className={`sl-cd-card ${cdPopCounts[idx] > 0 ? 'is-hopping' : ''}`}
              onClick={() => triggerCountdownBurst(idx)}
              aria-label={`倒计时 ${item.value} ${item.unit}，点击撒花瓣`}
            >
              <strong>{item.value}</strong>
              <span>{item.unit}</span>
            </button>
            {cardPetals.length > 0 && (
              <span className="sl-cd-burst" aria-hidden="true">
                {cardPetals.map(petal => (
                  <svg
                    key={petal.id}
                    className="sl-cd-burst-petal"
                    viewBox="0 0 24 24"
                    style={
                      {
                        left: `${petal.startX}%`,
                        top: `${petal.startY}%`,
                        width: `${petal.size.toFixed(1)}px`,
                        height: `${petal.size.toFixed(1)}px`,
                        color: petal.color,
                        '--burst-dx': `${petal.dx.toFixed(1)}px`,
                        '--burst-peak-y': `${petal.peakY.toFixed(1)}px`,
                        '--burst-end-y': `${petal.endY.toFixed(1)}px`,
                        '--burst-rot': `${petal.rot.toFixed(1)}deg`,
                        '--burst-delay': `${petal.delay.toFixed(0)}ms`,
                      } as CSSProperties
                    }
                  >
                    <path
                      fill="currentColor"
                      d="M12.6 2.2C8.4 3.4 4.8 7.6 5.2 12.6c.3 3.9 3 7.1 6.7 8.8 1.1.5 2.4-.1 2.9-1.2 1.8-3.8 3.9-7.4 3.5-11.6-.4-3.7-2.6-6.9-5.7-6.4Z"
                    />
                  </svg>
                ))}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

export function SummerLoveSheet() {
  const targetMs = useMemo(() => new Date(invitation.weddingDateISO).getTime(), [])
  const [lampOn, setLampOn] = useState(false)
  const [activeStop, setActiveStop] = useState(0)
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; alt: string } | null>(null)
  const [runnerHearts, setRunnerHearts] = useState<FloatingHeart[]>([])
  const [runnerPopCount, setRunnerPopCount] = useState(0)
  const [calHearts, setCalHearts] = useState<FloatingHeart[]>([])
  const [calWaveCount, setCalWaveCount] = useState(0)
  const [calCheerActive, setCalCheerActive] = useState(false)
  const [calBubbleText, setCalBubbleText] = useState<string | null>(null)
  const heartIdRef = useRef(0)
  const heartTimersRef = useRef<number[]>([])
  const calCheerTimerRef = useRef<number | null>(null)
  const calBubbleTimerRef = useRef<number | null>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const journeyRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const progressPathRef = useRef<SVGPathElement>(null)
  const runnerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const hTimers = heartTimersRef.current
    return () => {
      hTimers.forEach(id => window.clearTimeout(id))
      if (calCheerTimerRef.current !== null) window.clearTimeout(calCheerTimerRef.current)
      if (calBubbleTimerRef.current !== null) window.clearTimeout(calBubbleTimerRef.current)
    }
  }, [])

  function triggerCalCoupleWave() {
    const nextIdx = calWaveCount % CAL_COUPLE_GREETINGS.length
    setCalWaveCount(c => c + 1)
    setCalCheerActive(true)
    setCalBubbleText(CAL_COUPLE_GREETINGS[nextIdx])

    if (calCheerTimerRef.current !== null) window.clearTimeout(calCheerTimerRef.current)
    calCheerTimerRef.current = window.setTimeout(() => {
      setCalCheerActive(false)
      calCheerTimerRef.current = null
    }, 1100)

    if (calBubbleTimerRef.current !== null) window.clearTimeout(calBubbleTimerRef.current)
    calBubbleTimerRef.current = window.setTimeout(() => {
      setCalBubbleText(null)
      calBubbleTimerRef.current = null
    }, 2400)

    const count = 7
    const batch: FloatingHeart[] = Array.from({ length: count }, (_, i) => {
      const spread = (i - (count - 1) / 2) / ((count - 1) / 2)
      const jitterX = (Math.random() - 0.5) * 16
      return {
        id: ++heartIdRef.current,
        startX: 50 + spread * 28 + (Math.random() - 0.5) * 8,
        startY: 20 + (Math.random() - 0.5) * 14,
        dx: spread * 42 + jitterX,
        dy: -(46 + Math.random() * 40),
        rot: spread * 24 + (Math.random() - 0.5) * 20,
        scale: 0.7 + Math.random() * 0.48,
        delay: i * 38 + Math.random() * 24,
        color: HEART_COLORS[(heartIdRef.current + i) % HEART_COLORS.length],
      }
    })
    setCalHearts(prev => [...prev.slice(-24), ...batch])
    const ids = new Set(batch.map(h => h.id))
    const tid = window.setTimeout(() => {
      setCalHearts(prev => prev.filter(h => !ids.has(h.id)))
      heartTimersRef.current = heartTimersRef.current.filter(t => t !== tid)
    }, 1350)
    heartTimersRef.current.push(tid)
  }

  function triggerRunnerHearts() {
    setRunnerPopCount(c => c + 1)
    const count = 7
    const batch: FloatingHeart[] = Array.from({ length: count }, (_, i) => {
      const spread = (i - (count - 1) / 2) / ((count - 1) / 2) // -1 .. 1
      const jitterX = (Math.random() - 0.5) * 18
      return {
        id: ++heartIdRef.current,
        startX: 50 + spread * 24 + (Math.random() - 0.5) * 10,
        startY: 22 + (Math.random() - 0.5) * 16,
        dx: spread * 38 + jitterX,
        dy: -(52 + Math.random() * 44),
        rot: spread * 22 + (Math.random() - 0.5) * 24,
        scale: 0.72 + Math.random() * 0.52,
        delay: i * 42 + Math.random() * 30,
        color: HEART_COLORS[(heartIdRef.current + i) % HEART_COLORS.length],
      }
    })
    setRunnerHearts(prev => [...prev.slice(-28), ...batch])
    const ids = new Set(batch.map(h => h.id))
    const tid = window.setTimeout(() => {
      setRunnerHearts(prev => prev.filter(h => !ids.has(h.id)))
      heartTimersRef.current = heartTimersRef.current.filter(t => t !== tid)
    }, 1350)
    heartTimersRef.current.push(tid)
  }

  // Scroll-synced winding-path timeline: running couple glides along the S-curve as the user scrolls
  useEffect(() => {
    const journey = journeyRef.current
    const path = pathRef.current
    const progressPath = progressPathRef.current
    const runner = runnerRef.current
    if (!journey || !path || !progressPath || !runner) return

    const totalLen = path.getTotalLength()
    progressPath.style.strokeDasharray = `${totalLen}`
    progressPath.style.strokeDashoffset = `${totalLen}`

    let raf = 0
    function syncJourney() {
      raf = 0
      const rect = journey!.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // Couple enters at top of path when journey top reaches 62% of viewport,
      // and reaches the end when journey bottom reaches 56% of viewport.
      const startY = vh * 0.62
      const endY = vh * 0.56
      const travel = Math.max(1, rect.height + (startY - endY))
      const raw = (startY - rect.top) / travel
      const p = Math.min(1, Math.max(0, raw))

      const pt = path!.getPointAtLength(p * totalLen)
      const xPct = (pt.x / 100) * 100
      const yPct = (pt.y / 600) * 100
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const hopY = reduced ? 0 : -Math.abs(Math.sin(p * Math.PI * 10)) * 5.5
      const tilt = reduced ? 0 : Math.sin(p * Math.PI * 10) * 3.8

      runner!.style.left = `${xPct.toFixed(2)}%`
      runner!.style.top = `${yPct.toFixed(2)}%`
      runner!.style.transform = `translate3d(-50%, calc(-50% + ${hopY.toFixed(1)}px), 0) rotate(${tilt.toFixed(2)}deg)`
      progressPath!.style.strokeDashoffset = `${(totalLen * (1 - p)).toFixed(1)}`

      const idx = p < 0.34 ? 0 : p < 0.72 ? 1 : 2
      setActiveStop(prev => (prev === idx ? prev : idx))
    }

    function onScroll() {
      if (!raf) raf = requestAnimationFrame(syncJourney)
    }

    syncJourney()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const p = invitation.sheetPhotos
  const stripRows = useMemo(() => {
    const [row1, row2, row3] = p.collageRows
    return [
      { photos: row1, startIdx: 0, direction: -1 as const, speed: 28 },
      { photos: row2, startIdx: row1.length, direction: 1 as const, speed: 25 },
      { photos: row3, startIdx: row1.length + row2.length, direction: -1 as const, speed: 23 },
    ].filter(row => row.photos.length > 0)
  }, [p.collageRows])

  // Close floating enlarged photo on Escape
  useEffect(() => {
    if (!zoomedPhoto) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setZoomedPhoto(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomedPhoto])

  // Editorial scroll-reveal: smoothly glide each section upward & fade in as it enters view
  useEffect(() => {
    const sheet = sheetRef.current
    if (!sheet) return
    const targets = Array.from(sheet.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (targets.length === 0) return

    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      targets.forEach(el => {
        el.dataset.revealed = 'true'
      })
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          el.dataset.revealed = 'true'
          observer.unobserve(el)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )

    targets.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sheetRef} className="sl-sheet">
      {/* 1. Native-sticky Open-Envelope Hero (zero compositor jitter during scroll hold) */}
      <section className="sl-hero-track">
        <div className="sl-block sl-hero sl-hero-sticky">
          <div className="sl-envelope-stage">
          <p className="sl-welcome-cursive" lang="en">
            welcome to our wedding :)
          </p>

          <div className="sl-envelope">
            {/* Organic hand-torn deckled edges for both the handmade paper and the printed photo */}
            <svg width="0" height="0" className="sl-svg-defs" aria-hidden="true">
              <defs>
                <clipPath id="deckledCardClip" clipPathUnits="objectBoundingBox">
                  <path d="M0.028 0.032 Q0.034 0.015 0.064 0.019 L0.105 0.014 L0.132 0.022 L0.168 0.013 L0.206 0.021 L0.244 0.014 L0.278 0.019 L0.314 0.012 L0.352 0.022 L0.394 0.015 L0.432 0.021 L0.468 0.013 L0.512 0.022 L0.556 0.014 L0.598 0.021 L0.642 0.013 L0.684 0.022 L0.728 0.015 L0.772 0.021 L0.816 0.014 L0.858 0.022 L0.902 0.016 L0.946 0.021 Q0.976 0.018 0.981 0.046 L0.989 0.11 L0.981 0.175 L0.991 0.248 L0.982 0.325 L0.992 0.408 L0.983 0.492 L0.992 0.578 L0.982 0.665 L0.991 0.752 L0.982 0.842 L0.989 0.928 Q0.984 0.974 0.946 0.978 L0.865 0.984 L0.782 0.976 L0.695 0.986 L0.608 0.977 L0.518 0.986 L0.428 0.976 L0.338 0.985 L0.246 0.976 L0.155 0.984 L0.064 0.977 Q0.022 0.975 0.018 0.932 L0.011 0.845 L0.02 0.756 L0.01 0.668 L0.019 0.58 L0.009 0.492 L0.019 0.404 L0.011 0.318 L0.02 0.232 L0.012 0.146 L0.021 0.072 Z" />
                </clipPath>
                <clipPath id="deckledPhotoClip" clipPathUnits="objectBoundingBox">
                  <path d="M0.018 0.078 Q0.016 0.024 0.062 0.018 L0.118 0.012 L0.174 0.02 L0.235 0.011 L0.296 0.018 L0.362 0.012 L0.428 0.019 L0.496 0.011 L0.562 0.018 L0.628 0.012 L0.695 0.02 L0.762 0.012 L0.826 0.018 L0.888 0.013 L0.938 0.02 Q0.98 0.026 0.982 0.076 L0.988 0.165 L0.978 0.258 L0.99 0.355 L0.979 0.455 L0.989 0.558 L0.978 0.662 L0.988 0.768 L0.979 0.872 L0.984 0.955 Q0.98 0.988 0.942 0.988 L0.855 0.992 L0.758 0.984 L0.658 0.992 L0.556 0.985 L0.452 0.992 L0.348 0.984 L0.244 0.992 L0.142 0.985 L0.056 0.989 Q0.018 0.986 0.016 0.948 L0.01 0.852 L0.021 0.748 L0.011 0.642 L0.022 0.538 L0.01 0.432 L0.021 0.328 L0.011 0.226 L0.02 0.132 Z" />
                </clipPath>
              </defs>
            </svg>

            <div className="sl-env-back" aria-hidden="true" />
            <div className="sl-env-flap" aria-hidden="true" />
            <div className="sl-env-well">
              <div className="sl-env-card-wrap">
                <div className="sl-env-card">
                  <div className="sl-env-card-photo-frame">
                    <img
                      src={p.envelopeCutout}
                      alt="新人合影"
                      className="sl-env-card-photo"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* Realistic 3-layer folded front envelope pocket with side & bottom flaps */}
            <div className="sl-env-pocket" aria-hidden="true">
              <div className="sl-env-side-left" />
              <div className="sl-env-side-right" />
              <div className="sl-env-bottom-wrap">
                <div className="sl-env-bottom-flap" />
              </div>
              <svg
                className="sl-env-creases"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <polyline
                  points="0,100 45,36 50,31 55,36 100,100"
                  fill="none"
                  stroke="rgba(255,255,255,0.62)"
                  strokeWidth="0.65"
                  vectorEffect="non-scaling-stroke"
                />
                <polyline
                  points="0,0 45,36 50,31 55,36 100,0"
                  fill="none"
                  stroke="rgba(96,88,80,0.16)"
                  strokeWidth="0.7"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span className="env-star s1">★</span>
              <span className="env-star s2">✦</span>
              <span className="env-star s3">★</span>
              <span className="env-star s4">✦</span>
            </div>
          </div>

          <div className="sl-display-word" lang="en">
            <span>Inv</span>
            <span className="star-i">ı</span>
            <span>tat</span>
            <span className="star-i">ı</span>
            <span>on</span>
          </div>
          <span className="sl-happy-pill" lang="en">
            happy moment × Me &amp; you
          </span>
        </div>
        </div>
        <div className="sl-hero-spacer" aria-hidden="true" />
      </section>

      {/* 2. Childhood / Couple Circular Cutouts & Names */}
      <section className="sl-block sl-portraits" data-reveal="">
        <div className="sl-portrait-row">
          <div className="sl-portrait-col">
            <div className="sl-cutout-wrap">
              <ThreeStarsDoodle className="sl-stars-left" />
              <div className="sl-cutout-circle">
                <img src={p.groomChildhood} alt={invitation.groom} draggable={false} />
              </div>
            </div>
            <p className="sl-name-brush">{invitation.groom}</p>
          </div>

          <RedBowDoodle className="sl-center-bow" />

          <div className="sl-portrait-col">
            <div className="sl-cutout-wrap">
              <div className="sl-cutout-circle">
                <img src={p.brideChildhood} alt={invitation.bride} draggable={false} />
              </div>
              <HeartBubbleDoodle className="sl-bubble-right" />
            </div>
            <p className="sl-name-brush">{invitation.bride}</p>
          </div>
        </div>
      </section>

      {/* 3. Opening Greeting Copy with hand-drawn stop-motion couple stickers */}
      <section className="sl-block sl-copy sl-copy-greeting" data-reveal="">
        <StopMotionDoodle
          frames={BOY_DOODLE_FRAMES}
          className="sl-greeting-doodle-tl"
          phaseOffset={0}
        />
        <p>嗨 朋友</p>
        <p>山海远阔 想邀你一起见证</p>
        <p>我们携手开启的下一段旅程</p>
        <p className="sl-smile">:)</p>
        <StopMotionDoodle
          frames={GIRL_DOODLE_FRAMES}
          className="sl-greeting-doodle-br"
          phaseOffset={1}
        />
      </section>

      {/* 4. Swipeable Right-Peeking Photo Card Deck + Corner Star & Music Doodles */}
      <section className="sl-block sl-photo-single" data-reveal="">
        <FeaturePhotoDeck photos={p.featureDeck} />
      </section>

      {/* 5. Scroll-Synced Winding-Path Relationship Timeline & Photo Collage */}
      <section className="sl-block sl-timeline">
        <div className="sl-display-word sl-stories-title" lang="en" data-reveal="">
          <span>Our stor</span>
          <span className="star-i">ı</span>
          <span>es</span>
        </div>

        <div className="sl-stories-intro" data-reveal="delay">
          <p>人的一生会遇到2920万人</p>
          <p>而我们在0.00487的概率下</p>
          <p>跨越一切，在此相遇</p>
        </div>

        <div ref={journeyRef} className="sl-journey">
          {/* Left rail: winding hand-drawn S-curve path with the hand-holding couple running along it */}
          <div className="sl-journey-rail">
            <svg
              className="sl-journey-svg"
              viewBox="0 0 100 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                ref={pathRef}
                className="sl-journey-path-base"
                d="M 52 38 C 82 118, 22 186, 52 296 C 82 406, 22 480, 52 562"
                fill="none"
              />
              <path
                ref={progressPathRef}
                className="sl-journey-path-progress"
                d="M 52 38 C 82 118, 22 186, 52 296 C 82 406, 22 480, 52 562"
                fill="none"
              />
              <circle
                cx="58"
                cy="74"
                r="4.2"
                className={`sl-journey-node ${activeStop >= 0 ? 'reached' : ''}`}
              />
              <circle
                cx="52"
                cy="296"
                r="4.2"
                className={`sl-journey-node ${activeStop >= 1 ? 'reached' : ''}`}
              />
              <circle
                cx="48"
                cy="524"
                r="4.2"
                className={`sl-journey-node ${activeStop >= 2 ? 'reached' : ''}`}
              />
            </svg>
            <button
              ref={runnerRef}
              type="button"
              className="sl-journey-runner"
              onClick={triggerRunnerHearts}
              aria-label="点击小人冒出小心心"
            >
              <span
                key={runnerPopCount}
                className={`sl-runner-body ${runnerPopCount > 0 ? 'is-popping' : ''}`}
              >
                <img
                  src={doodleStudents}
                  alt=""
                  className="sl-runner-sprite"
                  data-active={activeStop === 0 ? 'true' : 'false'}
                  draggable={false}
                />
                <img
                  src={doodleRunning}
                  alt=""
                  className="sl-runner-sprite"
                  data-active={activeStop === 1 ? 'true' : 'false'}
                  draggable={false}
                />
                <img
                  src={doodleLift}
                  alt=""
                  className="sl-runner-sprite sl-runner-lift"
                  data-active={activeStop === 2 ? 'true' : 'false'}
                  draggable={false}
                />
              </span>
              {runnerHearts.length > 0 && (
                <span className="sl-runner-hearts" aria-hidden="true">
                  {runnerHearts.map(h => (
                    <svg
                      key={h.id}
                      className="sl-float-heart"
                      viewBox="0 0 24 24"
                      style={
                        {
                          left: `${h.startX}%`,
                          top: `${h.startY}%`,
                          '--heart-dx': `${h.dx.toFixed(1)}px`,
                          '--heart-dy': `${h.dy.toFixed(1)}px`,
                          '--heart-rot': `${h.rot.toFixed(1)}deg`,
                          '--heart-scale': h.scale.toFixed(2),
                          '--heart-delay': `${h.delay.toFixed(0)}ms`,
                          color: h.color,
                        } as CSSProperties
                      }
                    >
                      <path
                        fill="currentColor"
                        d="M12 20.4C11.4 19.9 4 14.3 4 8.9 4 6.1 6.2 4 8.8 4c1.6 0 2.7.9 3.2 2 .5-1.1 1.6-2 3.2-2C17.8 4 20 6.1 20 8.9c0 5.4-7.4 11-8 11.5Z"
                      />
                    </svg>
                  ))}
                </span>
              )}
            </button>
          </div>

          {/* Right column: 3 milestone chapters (相识 / 相恋 / 订婚) */}
          <div className="sl-journey-stops">
            {invitation.milestones.map((m, idx) => (
              <article
                key={m.date}
                className="sl-journey-stop"
                data-active={activeStop === idx ? 'true' : 'false'}
                data-reached={activeStop >= idx ? 'true' : 'false'}
              >
                <p className="sl-stop-date">{m.date}</p>
                <h3 className="sl-stop-stage">{m.stage}</h3>
                <p className="sl-stop-note">{m.note}</p>
              </article>
            ))}
          </div>
        </div>

        <div
          className="sl-strip-rows"
          data-paused={zoomedPhoto ? 'true' : 'false'}
          data-reveal=""
          aria-label="三行自动滚动相册，可手动左右滑动，点击单张照片可浮出放大查看"
        >
          {stripRows.map((row, rowIdx) => (
            <DraggableMarqueeRow
              key={rowIdx}
              photos={row.photos}
              rowIdx={rowIdx}
              rowStartIdx={row.startIdx}
              direction={row.direction}
              speed={row.speed}
              paused={Boolean(zoomedPhoto)}
              onPhotoClick={setZoomedPhoto}
            />
          ))}
        </div>

        <div className="sl-stories-outro" data-reveal="">
          <p>走过很多个寻常日子</p>
          <p>我们决定把往后的春夏秋冬</p>
          <p>交付彼此</p>
        </div>

        <div className="sl-bilingual-quote" data-reveal="delay">
          <p className="sl-quote-en" lang="en">
            In the flow of time, love is the only eternity
          </p>
        </div>

        <div className="sl-polaroid" data-reveal="">
          <img src={p.polaroid} alt="雪中漫步留影" draggable={false} />
        </div>
      </section>

      {/* 6. Wedding Time: Title, Live Countdown & Monthly Calendar */}
      <section className="sl-block sl-date-section">
        <div className="sl-petal-field" aria-hidden="true">
          {SPRING_PETALS.map((petal, idx) => (
            <svg
              key={idx}
              className="sl-petal"
              viewBox="0 0 24 24"
              style={
                {
                  left: `${petal.left}%`,
                  width: `${petal.size}px`,
                  height: `${petal.size}px`,
                  color: petal.color,
                  '--petal-duration': `${petal.duration}s`,
                  '--petal-delay': `${petal.delay}s`,
                  '--petal-sway': `${petal.sway}px`,
                  '--petal-rot': `${petal.rot}deg`,
                  '--petal-opacity': petal.opacity,
                } as CSSProperties
              }
            >
              <path
                fill="currentColor"
                d="M12.6 2.2C8.4 3.4 4.8 7.6 5.2 12.6c.3 3.9 3 7.1 6.7 8.8 1.1.5 2.4-.1 2.9-1.2 1.8-3.8 3.9-7.4 3.5-11.6-.4-3.7-2.6-6.9-5.7-6.4Z"
              />
            </svg>
          ))}
        </div>
        <div className="sl-display-word sl-stories-title sl-wedding-time-title" lang="en" data-reveal="">
          <span>Wedd</span>
          <span className="star-i">ı</span>
          <span>ng t</span>
          <span className="star-i">ı</span>
          <span>me</span>
        </div>

        <WeddingCountdown targetMs={targetMs} />

        <p className="sl-cal-sub" data-reveal="">{invitation.dateLabel}</p>
        <p className="sl-cal-lunar" data-reveal="delay">{invitation.lunarLabel}</p>

        <div className="sl-cal-stage" data-reveal="" aria-label="2027年3月27日 婚礼日历">
          <div className="sl-cal-tilt">
            <div className="sl-cal-board">
              {/* Row 1: 26 March · 27 (Circled Wedding Day + Couple sitting on bottom line) · 28 */}
              <div className="sl-cal-cell">
                <div className="sl-cal-cell-head">
                  <span className="sl-cal-num">26</span>
                  <span className="sl-cal-month" lang="en">March</span>
                </div>
              </div>

              <div className="sl-cal-cell sl-cal-cell-wedding">
                <div className="sl-cal-cell-head">
                  <span className="sl-cal-num sl-cal-num-hit">
                    27
                    <svg className="sl-cal-circle" viewBox="0 0 88 64" fill="none" aria-hidden="true">
                      <path
                        d="M16 26 C18 11, 56 8, 72 19 C84 28, 78 49, 54 54 C28 59, 8 46, 12 31 C16 17, 48 13, 68 23 C79 29, 73 46, 51 50"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                      <path
                        d="M36 9 C36 6.5, 39.2 6, 40 8.2 C40.8 6, 44 6.5, 44 9 C44 11.8, 40 14.2, 40 14.2 C40 14.2, 36 11.8, 36 9 Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        fill="none"
                      />
                    </svg>
                  </span>
                </div>
                <button
                  type="button"
                  className={`sl-cal-couple-btn ${calCheerActive ? 'is-cheering' : ''}`}
                  onClick={triggerCalCoupleWave}
                  aria-label="点击手绘新郎新娘互动招手"
                >
                  {calBubbleText && (
                    <span key={calWaveCount} className="sl-cal-bubble" aria-live="polite">
                      {calBubbleText}
                    </span>
                  )}
                  <span
                    key={calWaveCount}
                    className={`sl-cal-couple-stage ${calWaveCount > 0 ? 'is-popping' : ''}`}
                  >
                    <img
                      src={doodleCalendarSitting}
                      alt="手绘新娘新郎坐在27日格子边沿招手"
                      className="sl-cal-couple-layer sl-cal-couple-body"
                      draggable={false}
                    />
                    <img
                      src={doodleCalendarSitting}
                      alt=""
                      aria-hidden="true"
                      className="sl-cal-couple-layer sl-cal-couple-bride-arm"
                      draggable={false}
                    />
                    <img
                      src={doodleCalendarSitting}
                      alt=""
                      aria-hidden="true"
                      className="sl-cal-couple-layer sl-cal-couple-groom-arm"
                      draggable={false}
                    />
                    <svg
                      className="sl-cal-wave-marks"
                      viewBox="0 0 140 140"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M121 15 C127 20, 129 27, 125 34 M127 10 C134 16, 137 26, 132 35"
                        stroke="#2b2724"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  {calHearts.length > 0 && (
                    <span className="sl-cal-hearts" aria-hidden="true">
                      {calHearts.map(h => (
                        <svg
                          key={h.id}
                          className="sl-float-heart"
                          viewBox="0 0 24 24"
                          style={
                            {
                              left: `${h.startX}%`,
                              top: `${h.startY}%`,
                              '--heart-dx': `${h.dx.toFixed(1)}px`,
                              '--heart-dy': `${h.dy.toFixed(1)}px`,
                              '--heart-rot': `${h.rot.toFixed(1)}deg`,
                              '--heart-scale': h.scale.toFixed(2),
                              '--heart-delay': `${h.delay.toFixed(0)}ms`,
                              color: h.color,
                            } as CSSProperties
                          }
                        >
                          <path
                            fill="currentColor"
                            d="M12 20.4C11.4 19.9 4 14.3 4 8.9 4 6.1 6.2 4 8.8 4c1.6 0 2.7.9 3.2 2 .5-1.1 1.6-2 3.2-2C17.8 4 20 6.1 20 8.9c0 5.4-7.4 11-8 11.5Z"
                          />
                        </svg>
                      ))}
                    </span>
                  )}
                </button>
              </div>

              <div className="sl-cal-cell">
                <div className="sl-cal-cell-head">
                  <span className="sl-cal-num">28</span>
                </div>
              </div>

              {/* Row 2: 29 (sun doodle) · 30 · 31 */}
              <div className="sl-cal-cell">
                <div className="sl-cal-cell-head">
                  <span className="sl-cal-num">29</span>
                  <svg className="sl-cal-sun" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <circle cx="14" cy="14" r="4.6" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      d="M14 4.2V6.8 M14 21.2V23.8 M4.2 14H6.8 M21.2 14H23.8 M7.1 7.1L9 9 M19 19L20.9 20.9 M20.9 7.1L19 9 M9 19L7.1 20.9"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="sl-cal-cell">
                <div className="sl-cal-cell-head">
                  <span className="sl-cal-num">30</span>
                </div>
              </div>

              <div className="sl-cal-cell">
                <div className="sl-cal-cell-head">
                  <span className="sl-cal-num">31</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Wedding Venue & Map Card */}
      <section className="sl-block sl-venue-section">
        <div className="sl-display-word sl-stories-title sl-wedding-time-title" lang="en" data-reveal="">
          <span>Wedd</span>
          <span className="star-i">ı</span>
          <span>ng venue</span>
        </div>
        <p className="sl-venue-name" data-reveal="delay">{invitation.venue.name}</p>
        <p className="sl-venue-address" data-reveal="delay">{invitation.venue.address}</p>

        <div className="sl-map-card" data-reveal="">
          <a
            href={invitation.venue.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="sl-map-canvas"
            aria-label={`打开高德地图导航前往${invitation.venue.name}`}
          >
            <img
              src={venueMap}
              alt={`${invitation.venue.name}手绘周边地图`}
              className="sl-map-art"
              draggable={false}
            />
            <span className="sl-map-road-tag" style={{ left: '50%', top: '14.5%' }}>
              渤海西路
            </span>
            <span className="sl-map-road-tag" style={{ left: '25%', top: '48.5%' }}>
              中心路
            </span>
            <span className="sl-map-road-tag vertical" style={{ left: '41.5%', top: '34%' }}>
              神华大街
            </span>
            <span className="sl-map-road-tag vertical" style={{ left: '59%', top: '26%' }}>
              幸福大街
            </span>
            <span className="sl-map-road-tag" style={{ left: '68%', top: '72.5%' }}>
              沧海路
            </span>
            <span className="sl-map-park-tag" style={{ left: '60%', top: '87%' }}>
              南海公园
            </span>
            <div className="sl-map-pin">
              <span className="sl-pin-label">{invitation.venue.name}</span>
            </div>
          </a>
          <a
            href={invitation.venue.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="sl-map-nav-pill"
            aria-label={`高德地图导航前往${invitation.venue.name}`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" fill="currentColor" />
            </svg>
            <span>高德地图 · 点击导航</span>
          </a>
        </div>
      </section>

      {/* 8. RSVP Form (connected to existing /api/hello backend) */}
      <section className="sl-block sl-rsvp-section" data-reveal="">
        <div className="sl-display-word sl-stories-title sl-wedding-time-title sl-welcome-title" lang="en">
          <span>Welcome</span>
        </div>
        <AttendanceForm
          renderPeeking={happy => (
            <span
              className="sl-rsvp-peeking"
              data-happy={happy ? 'true' : 'false'}
              aria-hidden="true"
            >
              <img
                src={doodlePeeking}
                alt=""
                className="sl-rsvp-peeking-img"
                data-active={happy ? 'false' : 'true'}
                draggable={false}
              />
              <img
                src={doodlePeekingHappy}
                alt=""
                className="sl-rsvp-peeking-img"
                data-active={happy ? 'true' : 'false'}
                draggable={false}
              />
            </span>
          )}
        />
      </section>

      {/* 13. Closing Poem, Bottom Cutout & Red Footer */}
      <section className="sl-block sl-outro">
        <div className="sl-display-word sl-stories-title sl-wedding-time-title" lang="en" data-reveal="">
          <span>W</span>
          <span className="star-i">ı</span>
          <span>th love</span>
        </div>

        <div className="sl-copy sl-poem" data-reveal="delay">
          <p className="sl-poem-head">最后我们想说</p>
          <p>如果你正好有空</p>
          <p>来赴一场关于爱与重逢的约会</p>
          <p>如果你恰好忙碌，也请不必为难</p>
          <p>心意我们早已稳稳收到</p>
          <p>世界喧嚣，时光匆匆</p>
          <p>能与大家共同分享这一刻的喜悦</p>
          <p>已是莫大的幸运</p>
          <p>恋爱很美好，结婚也是一种幸福</p>
          <p>祝有爱者更有爱，独立者更自由</p>
        </div>

        <div className="sl-bottom-cutout" data-reveal="">
          <img src={p.closingCutout} alt="新人留影" draggable={false} />
        </div>

        <p className="sl-see-you" lang="en" data-reveal="">
          See you on 2027.03.27
        </p>
      </section>

      {/* 14. Interactive Architectural Ink-Sketch Patio — click the wall lamp to turn on the golden light */}
      <section className="sl-patio-section" aria-label="庭院壁灯互动插画" data-reveal="">
        <div className="sl-patio-frame" data-lit={lampOn}>
          <img
            src={patioSketch}
            alt="手绘庭院咖啡角插画"
            draggable={false}
            className="sl-patio-img"
          />

          {/* Hand-painted watercolor yellow light cone (multiply blend keeps all ink lines & red roses crisp!) */}
          <svg
            className="sl-patio-light"
            viewBox="0 0 100 133.33"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="lampBeamGrad" x1="56.5" y1="71" x2="56.5" y2="132" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fff199" stopOpacity="0.56" />
                <stop offset="55%" stopColor="#ffea80" stopOpacity="0.44" />
                <stop offset="88%" stopColor="#fae170" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#f2d65e" stopOpacity="0.14" />
              </linearGradient>
              <radialGradient id="lampPoolGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fae272" stopOpacity="0.34" />
                <stop offset="72%" stopColor="#f5da64" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#f0d254" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Conical warm watercolor light beam aligned directly to the gooseneck lamp shade */}
            <path
              d="M52.8 71.5 L60.4 71.0 L83.5 127.5 C71 134, 42 133.5, 29.5 123.5 Z"
              fill="url(#lampBeamGrad)"
            />
            {/* Soft warm pool of light across the stone pavement beneath the bistro table */}
            <ellipse cx="56.5" cy="126.5" rx="28" ry="7.5" fill="url(#lampPoolGrad)" />
          </svg>

          {/* Warm glowing bulb core inside the shade */}
          <span className="sl-patio-bulb" aria-hidden="true" />

          {/* Interactive clickable wall lamp trigger */}
          <button
            type="button"
            className="sl-lamp-trigger"
            aria-pressed={lampOn}
            aria-label={lampOn ? '关闭壁灯' : '点击打开壁灯'}
            onClick={() => setLampOn(on => !on)}
          >
            <span className="sl-lamp-pulse" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Top-viewport floating enlarged photo (no grey backdrop; tap anywhere to shrink back) */}
      {zoomedPhoto && (
        <div
          className="sl-zoom-layer"
          role="dialog"
          aria-modal="true"
          aria-label="放大照片"
          onClick={() => setZoomedPhoto(null)}
        >
          <div className="sl-zoom-card">
            <div className="sl-deckled-paper sl-zoom-paper">
              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.alt}
                className="sl-zoom-img"
                draggable={false}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
