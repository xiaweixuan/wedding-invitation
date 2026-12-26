import { useEffect, useRef, useState } from 'react'

type Props = {
  progressRef: React.MutableRefObject<number>
  active: boolean
}

const VIDEO_URL = '/scene/oasis-walk.mp4'
const POSTER_URL = '/scene/oasis-poster.jpg'

export function GalleryCorridor({ progressRef, active }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [blobUrl, setBlobUrl] = useState<string | null>(null)
  const [videoReady, setVideoReady] = useState(false)

  // Preload the entire 1.8MB MP4 into a local Blob URL so scrubbing currentTime is 100% in-memory with zero network stutter
  useEffect(() => {
    const controller = new AbortController()
    let objectUrl: string | null = null

    fetch(VIDEO_URL, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.blob()
      })
      .then(blob => {
        objectUrl = URL.createObjectURL(blob)
        setBlobUrl(objectUrl)
      })
      .catch(() => {
        // Fallback to direct URL if fetch fails
        setBlobUrl(VIDEO_URL)
      })

    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [])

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
        <img src={POSTER_URL} alt="" draggable={false} />
      </div>

      {/* Centered 9:16 portrait stage (full-bleed on mobile, gracefully framed on desktop) */}
      <div className="video-stage">
        <img
          src={POSTER_URL}
          alt=""
          draggable={false}
          className="video-poster"
          data-hidden={videoReady}
        />
        <video
          ref={videoRef}
          src={blobUrl ?? undefined}
          poster={POSTER_URL}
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
