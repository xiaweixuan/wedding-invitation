import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Cover } from '../cover/Cover'
import { invitation } from '../invitation'
import { GalleryCorridor } from './GalleryCorridor'
import './GardenScene.css'

type WeixinJSBridge = {
  invoke: (api: string, params: Record<string, unknown>, callback: () => void) => void
}

declare global {
  interface Window {
    WeixinJSBridge?: WeixinJSBridge
  }
}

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
  const autoScrollRafRef = useRef(0)
  const autoTriggeredRef = useRef(false)
  const userMutedRef = useRef(false)
  const [inView, setInView] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [lightBgmStyle, setLightBgmStyle] = useState(false)

  const cancelAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current) {
      cancelAnimationFrame(autoScrollRafRef.current)
      autoScrollRafRef.current = 0
    }
  }, [])

  const startAutoCruise = useCallback((targetY: number) => {
    cancelAutoScroll()
    const from = window.scrollY
    const distance = targetY - from
    if (distance <= 8) return
    const duration = Math.max(1800, Math.min(4400, distance * 3.8))
    const start = performance.now()
    function step(now: number) {
      const t = Math.min(1, (now - start) / duration)
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * t)
      window.scrollTo(0, from + distance * eased)
      if (t < 1) {
        autoScrollRafRef.current = requestAnimationFrame(step)
      } else {
        autoScrollRafRef.current = 0
      }
    }
    autoScrollRafRef.current = requestAnimationFrame(step)
  }, [cancelAutoScroll])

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
      const cy = PORTAL_INSET + PORTAL_RADIUS
      const maxR = Math.hypot(cx, vh - cy) + 24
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
      setLightBgmStyle(prev => {
        const next = panelRaw >= 0.82
        return prev === next ? prev : next
      })

      // Reset one-shot auto-cruise if user scrolls back up into the Cover
      if (openRaw < 0.7) {
        autoTriggeredRef.current = false
      } else if (
        !reduced &&
        !autoTriggeredRef.current &&
        !autoScrollRafRef.current &&
        openRaw >= 0.995 &&
        scrolled < coverScroll - 12
      ) {
        autoTriggeredRef.current = true
        const storyTop = rect.top + window.scrollY
        startAutoCruise(storyTop + coverScroll)
      }
    }

    function onScroll() {
      if (!raf) {
        raf = requestAnimationFrame(syncProgress)
      }
    }

    syncProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener('wheel', cancelAutoScroll, { passive: true })
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true })
    window.addEventListener('pointerdown', cancelAutoScroll, { passive: true })
    window.addEventListener('keydown', cancelAutoScroll)

    return () => {
      observer.disconnect()
      if (raf) cancelAnimationFrame(raf)
      cancelAutoScroll()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('wheel', cancelAutoScroll)
      window.removeEventListener('touchstart', cancelAutoScroll)
      window.removeEventListener('pointerdown', cancelAutoScroll)
      window.removeEventListener('keydown', cancelAutoScroll)
    }
  }, [cancelAutoScroll, startAutoCruise])

  const tryPlayBgm = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !invitation.bgm || userMutedRef.current || !audio.paused) return
    audio.muted = false
    const playPromise = audio.play()
    if (playPromise) {
      playPromise.then(() => setMusicPlaying(true)).catch(() => {})
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !invitation.bgm) return

    const detachGestureListeners = () => {
      window.removeEventListener('click', onFirstGesture, true)
      window.removeEventListener('touchend', onFirstGesture, true)
      window.removeEventListener('touchstart', onFirstGesture, true)
      window.removeEventListener('pointerdown', onFirstGesture, true)
      window.removeEventListener('keydown', onFirstGesture, true)
    }

    const onPlay = () => {
      setMusicPlaying(true)
      detachGestureListeners()
    }
    const onPause = () => setMusicPlaying(false)
    const onCanPlay = () => tryPlayBgm()

    const onWeixinReady = () => {
      if (window.WeixinJSBridge?.invoke) {
        window.WeixinJSBridge.invoke('getNetworkType', {}, tryPlayBgm)
      }
      tryPlayBgm()
    }

    // Unlock audio on first user gesture anywhere outside the music toggle button
    const onFirstGesture = (event: Event) => {
      const target = event.target as HTMLElement | null
      if (target?.closest('.portal-ring')) return
      if (userMutedRef.current) {
        detachGestureListeners()
        return
      }
      tryPlayBgm()
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('canplay', onCanPlay)

    // 1. Immediate autoplay attempt (works in permissive browsers & returning visits)
    tryPlayBgm()

    // 2. WeChat WebView iOS/Android autoplay (both already-ready and pending-ready)
    if (window.WeixinJSBridge) {
      onWeixinReady()
    } else {
      document.addEventListener('WeixinJSBridgeReady', onWeixinReady)
    }

    // 3. Fallback for browsers that block unmuted autoplay until the first user gesture
    window.addEventListener('click', onFirstGesture, { capture: true, passive: true })
    window.addEventListener('touchend', onFirstGesture, { capture: true, passive: true })
    window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true })
    window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true })
    window.addEventListener('keydown', onFirstGesture, { capture: true })

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('canplay', onCanPlay)
      document.removeEventListener('WeixinJSBridgeReady', onWeixinReady)
      detachGestureListeners()
    }
  }, [tryPlayBgm])

  function toggleMusic(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    const audio = audioRef.current
    if (!audio || !invitation.bgm) return
    if (audio.paused) {
      userMutedRef.current = false
      const p = audio.play()
      if (p) {
        p.then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false))
      }
    } else {
      userMutedRef.current = true
      audio.pause()
      setMusicPlaying(false)
    }
  }

  function openGallery() {
    tryPlayBgm()
    const story = storyRef.current
    const openSpacer = openSpacerRef.current
    const walkSpacer = walkSpacerRef.current
    const sticky = stickyRef.current
    if (!story || !openSpacer || !walkSpacer || !sticky) return
    const storyTop = story.getBoundingClientRect().top + window.scrollY
    const targetY = storyTop + openSpacer.offsetHeight
    const coverTargetY = targetY + walkSpacer.offsetHeight + (sticky.clientHeight || window.innerHeight)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      window.scrollTo({ top: coverTargetY, behavior: 'instant' })
      return
    }

    cancelAutoScroll()
    autoTriggeredRef.current = true
    const from = window.scrollY
    const start = performance.now()
    const duration = 760
    function step(now: number) {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      window.scrollTo(0, from + (targetY - from) * eased)
      if (t < 1) {
        autoScrollRafRef.current = requestAnimationFrame(step)
      } else {
        autoScrollRafRef.current = 0
        startAutoCruise(coverTargetY)
      }
    }
    autoScrollRafRef.current = requestAnimationFrame(step)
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
            '--cy': `${PORTAL_INSET + PORTAL_RADIUS}px`,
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

        {invitation.bgm && (
          <audio ref={audioRef} src={invitation.bgm} autoPlay loop playsInline preload="auto" />
        )}
      </div>

      {/* Single persistent top-right music circle across Cover, Garden, and Cotton-Paper Sheet */}
      <button
        type="button"
        className="portal-ring"
        data-playing={musicPlaying ? 'true' : 'false'}
        data-theme={lightBgmStyle ? 'light' : 'dark'}
        aria-label={musicPlaying ? '暂停背景音乐' : '播放背景音乐'}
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
