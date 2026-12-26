import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import gardenCourtyard from '../assets/scene/garden-courtyard.jpg'
import { Cover } from '../cover/Cover'
import { invitation } from '../invitation'
import { FloralEnvelope } from './FloralEnvelope'
import './GardenScene.css'

type Props = {
  children?: ReactNode
}

const PORTAL_RADIUS = 18
const PORTAL_INSET = 24

export function GardenScene({ children }: Props) {
  const storyRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const openSpacerRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [inView, setInView] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(true)

  useEffect(() => {
    const story = storyRef.current
    const sticky = stickyRef.current
    const openSpacer = openSpacerRef.current
    if (!story || !sticky || !openSpacer) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.02 },
    )
    observer.observe(story)

    let raf = 0
    function syncProgress() {
      raf = 0
      const rect = story!.getBoundingClientRect()
      const scrolled = Math.max(0, -rect.top)
      const openTravel = Math.max(1, openSpacer!.offsetHeight)
      const openRaw = Math.min(1, scrolled / openTravel)
      const dollyTravel = Math.max(1, window.innerHeight * 0.62)
      const dollyRaw = Math.min(1, Math.max(0, (scrolled - openTravel) / dollyTravel))

      const vw = sticky!.clientWidth || window.innerWidth
      const vh = sticky!.clientHeight || window.innerHeight
      const cx = vw - PORTAL_INSET - PORTAL_RADIUS
      const cy = vh - PORTAL_INSET - PORTAL_RADIUS
      const maxR = Math.hypot(cx, cy) + 24
      const easedOpen = Math.pow(openRaw, 1.32)
      const radius = PORTAL_RADIUS + (maxR - PORTAL_RADIUS) * easedOpen

      sticky!.style.setProperty('--open', openRaw.toFixed(4))
      sticky!.style.setProperty('--p', dollyRaw.toFixed(4))
      sticky!.style.setProperty('--cx', `${cx}px`)
      sticky!.style.setProperty('--cy', `${cy}px`)
      sticky!.style.setProperty('--r', `${radius.toFixed(1)}px`)
      sticky!.dataset.opened = openRaw >= 0.995 ? 'true' : 'false'
      sticky!.dataset.portalHidden = openRaw >= 0.35 ? 'true' : 'false'
    }

    function onScroll() {
      if (!raf) {
        raf = requestAnimationFrame(syncProgress)
      }
    }

    syncProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !invitation.bgm) return
    if (musicPlaying) {
      void audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [musicPlaying])

  function toggleMusic(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    setMusicPlaying(playing => !playing)
  }

  function openGarden() {
    const story = storyRef.current
    const openSpacer = openSpacerRef.current
    if (!story || !openSpacer) return
    const targetY = story.getBoundingClientRect().top + window.scrollY + openSpacer.offsetHeight
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      window.scrollTo({ top: targetY, behavior: 'instant' })
      return
    }

    const from = window.scrollY
    const start = performance.now()
    const duration = 760
    function step(now: number) {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      window.scrollTo(0, from + (targetY - from) * eased)
      if (t < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  return (
    <section
      ref={storyRef}
      className="garden-story"
      aria-label="婚礼邀请场景"
    >
      <div
        ref={stickyRef}
        className="story-sticky"
        style={
          {
            '--open': 0,
            '--p': 0,
            '--cx': `calc(100% - ${PORTAL_INSET + PORTAL_RADIUS}px)`,
            '--cy': `calc(100% - ${PORTAL_INSET + PORTAL_RADIUS}px)`,
            '--r': `${PORTAL_RADIUS}px`,
          } as CSSProperties
        }
        data-active={inView}
        data-opened="false"
      >
        {/* Layer 1: Cover */}
        <div className="cover-layer">
          <Cover onEnter={openGarden} />
        </div>

        {/* Layer 2: Garden scene revealed through expanding circular portal */}
        <div className="garden-layer" aria-hidden="true">
          <div className="garden-ambient">
            <img src={gardenCourtyard} alt="" draggable={false} />
          </div>

          <div className="garden-stage">
            <div className="garden-backdrop">
              <img
                src={gardenCourtyard}
                alt=""
                draggable={false}
                className="garden-photo"
              />
              <div className="garden-sunlight" />
              <div className="garden-veil" />
            </div>

            <div className="garden-bottom-fade" />

            <div className="garden-petals">
              <span className="petal p1" />
              <span className="petal p2" />
              <span className="petal p3" />
              <span className="petal p4" />
              <span className="petal p5" />
              <span className="petal p6" />
              <span className="petal p7" />
            </div>
          </div>
        </div>

        {/* Layer 3: Circular portal with spinning music note icon in the bottom-right corner */}
        <button
          type="button"
          className="portal-ring"
          data-playing={musicPlaying}
          aria-label={musicPlaying ? '关闭背景音乐' : '开启背景音乐'}
          aria-pressed={!musicPlaying}
          onClick={toggleMusic}
        >
          <svg className="music-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M9 17.5a2.5 2.5 0 1 1-1.5-2.3V6.8l10-1.8v9.5a2.5 2.5 0 1 1-1.5-2.3V7.3l-7 1.3v8.9Z"
              fill="currentColor"
            />
          </svg>
          {!musicPlaying && (
            <svg className="music-slash" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M5 5l14 14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        {invitation.bgm && (
          <audio ref={audioRef} src={invitation.bgm} loop preload="none" />
        )}
      </div>

      {/* Scroll runway for expanding the bottom-right circular portal to full screen */}
      <div ref={openSpacerRef} className="open-spacer" aria-hidden="true" />

      {/* Rising white invitation panel with transparent-to-white top gradient */}
      <div className="garden-sheet">
        <div className="sheet-hero">
          <p className="sheet-script" lang="en">
            {invitation.title}
          </p>
          <FloralEnvelope className="sheet-envelope" />
        </div>

        <div className="sheet-body">
          {children}
        </div>
      </div>
    </section>
  )
}
