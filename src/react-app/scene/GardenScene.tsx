import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Cover } from '../cover/Cover'
import { invitation } from '../invitation'
import { GalleryCorridor } from './GalleryCorridor'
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
  const walkSpacerRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const walkProgressRef = useRef(0)
  const [inView, setInView] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(true)

  useEffect(() => {
    const story = storyRef.current
    const sticky = stickyRef.current
    const openSpacer = openSpacerRef.current
    const walkSpacer = walkSpacerRef.current
    if (!story || !sticky || !openSpacer || !walkSpacer) return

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
      const leadTravel = walkSpacer!.offsetHeight
      const vh = sticky!.clientHeight || window.innerHeight
      // Video scrubs continuously while entering AND while the white panel rises simultaneously
      const walkTravel = Math.max(1, leadTravel + vh * 0.92)

      const openRaw = Math.min(1, scrolled / openTravel)
      const walkRaw = Math.min(1, Math.max(0, (scrolled - openTravel) / walkTravel))
      const titleP = Math.min(1, Math.max(0, (walkRaw - 0.06) / 0.28))
      const coupleP = Math.min(1, Math.max(0, (walkRaw - 0.16) / 0.28))
      // Panel rise progress (0 when white panel enters bottom edge -> 1 when it fully covers the viewport)
      const panelRaw = Math.min(1, Math.max(0, (scrolled - openTravel - leadTravel) / Math.max(1, vh)))
      const dockRaw = panelRaw * panelRaw * (3 - 2 * panelRaw)
      const coverScroll = openTravel + leadTravel + vh

      // Native CSS `position: sticky` on `.sl-hero-sticky` pins the opening screen with zero compositor jitter.
      // Measure its exact sticky travel distance so envelope open + photo slide finish right as it unsticks.
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const heroTrack = story!.querySelector<HTMLElement>('.sl-hero-track')
      const heroSticky = story!.querySelector<HTMLElement>('.sl-hero-sticky')
      const measuredHold =
        heroTrack && heroSticky ? Math.max(0, heroTrack.offsetHeight - heroSticky.offsetHeight) : 0
      const envHold = reduced ? 0 : measuredHold
      const smoothstep = (x: number) => {
        const c = Math.min(1, Math.max(0, x))
        return c * c * (3 - 2 * c)
      }
      const holdScrolled = Math.max(0, scrolled - coverScroll)
      const envP = envHold > 0 ? Math.min(1, holdScrolled / envHold) : 1
      const envFlap = reduced ? 1 : smoothstep(envP / 0.42)
      const envCard = reduced ? 1 : smoothstep((envP - 0.34) / 0.66)
      const titleScrollOff = Math.max(0, scrolled - (coverScroll + envHold))
      walkProgressRef.current = walkRaw

      const vw = sticky!.clientWidth || window.innerWidth
      const cx = vw - PORTAL_INSET - PORTAL_RADIUS
      const cy = vh - PORTAL_INSET - PORTAL_RADIUS
      const maxR = Math.hypot(cx, cy) + 24
      const easedOpen = Math.pow(openRaw, 1.32)
      const radius = PORTAL_RADIUS + (maxR - PORTAL_RADIUS) * easedOpen

      story!.style.setProperty('--walk', walkRaw.toFixed(4))
      story!.style.setProperty('--title-p', titleP.toFixed(4))
      story!.style.setProperty('--couple-p', coupleP.toFixed(4))
      story!.style.setProperty('--dock', dockRaw.toFixed(4))
      story!.style.setProperty('--title-scroll', `${titleScrollOff.toFixed(1)}px`)
      story!.style.setProperty('--flap', envFlap.toFixed(4))
      story!.style.setProperty('--card', envCard.toFixed(4))
      story!.dataset.envFlapOpen = envFlap >= 0.5 ? 'true' : 'false'
      sticky!.style.setProperty('--open', openRaw.toFixed(4))
      sticky!.style.setProperty('--walk', walkRaw.toFixed(4))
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

  function openGallery() {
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
      data-env-flap-open="false"
      style={
        {
          '--walk': 0,
          '--title-p': 0,
          '--couple-p': 0,
          '--dock': 0,
          '--title-scroll': '0px',
          '--flap': 0,
          '--card': 0,
        } as CSSProperties
      }
      aria-label="婚礼邀请场景"
    >
      <div
        ref={stickyRef}
        className="story-sticky"
        style={
          {
            '--open': 0,
            '--walk': 0,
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
          <Cover onEnter={openGallery} />
        </div>

        {/* Layer 2: 3D sunlit arched gallery corridor revealed through expanding circular portal */}
        <div className="garden-layer" aria-hidden="true">
          <div className="gallery-frame">
            <GalleryCorridor progressRef={walkProgressRef} active={inView} />
            <div className="garden-veil" />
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

      {/* Stage 1: Scroll travel for expanding the bottom-right circular portal to full screen */}
      <div ref={openSpacerRef} className="open-spacer" aria-hidden="true" />

      {/* Stage 2: Scroll travel for walking forward all the way down the 3D arched corridor */}
      <div ref={walkSpacerRef} className="walk-spacer" aria-hidden="true" />

      {/* Stage 3: Rising solid white invitation panel */}
      <div className="garden-sheet">
        <div className="sheet-body">
          {children}
        </div>
      </div>

      {/* Pinned top title overlay: fades in during video scroll and stays above the white panel */}
      <header className="video-title-overlay">
        <p className="video-script" lang="en">
          {invitation.title}
        </p>
        <h2 className="video-couple">{invitation.couple}</h2>
      </header>
    </section>
  )
}
