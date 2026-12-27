import { useEffect, useRef, useState } from 'react'
import {
  CORRIDOR_POSTER_URL,
  getPreloadedVideoUrl,
  preloadCorridorVideo,
} from '../preload'

type Props = {
  progressRef: React.MutableRefObject<number>
  active: boolean
}

export function GalleryCorridor({ progressRef, active }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [blobUrl, setBlobUrl] = useState<string | null>(() => getPreloadedVideoUrl())
  const [videoReady, setVideoReady] = useState(false)

  // Reuse the shared preloaded Blob URL so the 1.8MB MP4 is fetched only once and scrubbed in-memory
  useEffect(() => {
    if (blobUrl) return
    let cancelled = false
    void preloadCorridorVideo().then(url => {
      if (!cancelled) setBlobUrl(url)
    })
    return () => {
      cancelled = true
    }
  }, [blobUrl])

  // Smooth rAF-interpolated scroll scrubbing of video.currentTime
  useEffect(() => {
    const video = videoRef.current
    if (!video || !blobUrl) return

    let raf = 0
    let smoothWalk = progressRef.current
    let unlocked = false

    function onLoadedData() {
      setVideoReady(true)
      const dur = video!.duration
      if (Number.isFinite(dur) && dur > 0) {
        video!.currentTime = Math.min(dur - 0.04, Math.max(0, progressRef.current * (dur - 0.04)))
      }
    }

    // Unlock first-frame decode on iOS Safari on first pointer/touch interaction
    function unlockIOS() {
      if (unlocked || !video) return
      unlocked = true
      video.play().then(() => {
        video.pause()
      }).catch(() => {})
    }

    video.addEventListener('loadeddata', onLoadedData)
    window.addEventListener('touchstart', unlockIOS, { passive: true, once: true })
    window.addEventListener('pointerdown', unlockIOS, { passive: true, once: true })

    function tick() {
      raf = 0
      if (!active) return

      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const targetWalk = progressRef.current
      smoothWalk = reduced ? targetWalk : smoothWalk + (targetWalk - smoothWalk) * 0.16

      const dur = video!.duration
      if (Number.isFinite(dur) && dur > 0 && video!.readyState >= 2) {
        const maxT = Math.max(0, dur - 0.04)
        const targetTime = Math.min(maxT, Math.max(0, smoothWalk * maxT))
        if (!video!.seeking && Math.abs(video!.currentTime - targetTime) > 0.012) {
          video!.currentTime = targetTime
        }
      }

      raf = requestAnimationFrame(tick)
    }

    if (video.readyState >= 2) {
      onLoadedData()
    }
    if (active) {
      raf = requestAnimationFrame(tick)
    }

    return () => {
      video.removeEventListener('loadeddata', onLoadedData)
      window.removeEventListener('touchstart', unlockIOS)
      window.removeEventListener('pointerdown', unlockIOS)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [active, blobUrl, progressRef])

  return (
    <div className="video-scene" aria-hidden="true">
      {/* Soft blurred ambient backdrop for wide desktop screens */}
      <div className="video-ambient">
        <img src={CORRIDOR_POSTER_URL} alt="" draggable={false} />
      </div>

      {/* Centered 9:16 portrait stage (full-bleed on mobile, gracefully framed on desktop) */}
      <div className="video-stage">
        <img
          src={CORRIDOR_POSTER_URL}
          alt=""
          draggable={false}
          className="video-poster"
          data-hidden={videoReady}
        />
        <video
          ref={videoRef}
          src={blobUrl ?? undefined}
          poster={CORRIDOR_POSTER_URL}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          className="video-player"
          data-ready={videoReady}
        />
      </div>
    </div>
  )
}
