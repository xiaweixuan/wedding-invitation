import paperBg from './assets/scene/paper-bg.png'
import doodleBoy from './assets/sheet/doodle-boy.png'
import doodleBoy2 from './assets/sheet/doodle-boy-2.png'
import doodleBoy3 from './assets/sheet/doodle-boy-3.png'
import doodleCalendarSitting from './assets/sheet/doodle-calendar-sitting.png'
import doodleGirl from './assets/sheet/doodle-girl.png'
import doodleGirl2 from './assets/sheet/doodle-girl-2.png'
import doodleGirl3 from './assets/sheet/doodle-girl-3.png'
import doodleLift from './assets/sheet/doodle-lift.png'
import doodlePeeking from './assets/sheet/doodle-peeking.png'
import doodlePeekingHappy from './assets/sheet/doodle-peeking-happy.png'
import doodleRunning from './assets/sheet/doodle-running.png'
import doodleStudents from './assets/sheet/doodle-students.png'
import patioSketch from './assets/sheet/patio-sketch.png'
import venueMap from './assets/sheet/venue-map.png'
import { invitation, photos } from './invitation'

export const CORRIDOR_VIDEO_URL = '/scene/oasis-walk.mp4'
export const CORRIDOR_POSTER_URL = '/scene/oasis-poster.jpg'

let preloadedVideoBlobUrl: string | null = null
let videoBlobPromise: Promise<string> | null = null

export function getPreloadedVideoUrl(): string | null {
  return preloadedVideoBlobUrl
}

export function preloadCorridorVideo(): Promise<string> {
  if (preloadedVideoBlobUrl) return Promise.resolve(preloadedVideoBlobUrl)
  if (videoBlobPromise) return videoBlobPromise

  videoBlobPromise = fetch(CORRIDOR_VIDEO_URL)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.blob()
    })
    .then(blob => {
      preloadedVideoBlobUrl = URL.createObjectURL(blob)
      return preloadedVideoBlobUrl
    })
    .catch(() => CORRIDOR_VIDEO_URL)

  return videoBlobPromise
}

function collectImageUrls(): string[] {
  const p = invitation.sheetPhotos
  const raw = [
    ...photos.map(item => item.src),
    CORRIDOR_POSTER_URL,
    paperBg,
    p.envelopeCutout,
    p.groomChildhood,
    p.brideChildhood,
    ...p.featureDeck,
    ...p.collageStrip,
    p.polaroid,
    p.closingCutout,
    doodleBoy,
    doodleBoy2,
    doodleBoy3,
    doodleGirl,
    doodleGirl2,
    doodleGirl3,
    doodleStudents,
    doodleRunning,
    doodleLift,
    doodleCalendarSitting,
    doodlePeeking,
    doodlePeekingHappy,
    venueMap,
    patioSketch,
  ]
  return Array.from(new Set(raw.filter(Boolean)))
}

function preloadImage(url: string): Promise<void> {
  return new Promise(resolve => {
    const img = new Image()
    img.decoding = 'async'
    const done = () => resolve()
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done)
      } else {
        done()
      }
    }
    img.onerror = done
    img.src = url
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(done, done)
      } else {
        done()
      }
    }
  })
}

function preloadAudioHead(url: string): Promise<void> {
  if (!url) return Promise.resolve()
  return new Promise(resolve => {
    const audio = new Audio()
    audio.preload = 'auto'
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      window.clearTimeout(timer)
      audio.removeEventListener('canplaythrough', finish)
      audio.removeEventListener('canplay', finish)
      audio.removeEventListener('error', finish)
      resolve()
    }
    // Cap audio wait so slow networks never stall the splash screen
    const timer = window.setTimeout(finish, 3500)
    audio.addEventListener('canplaythrough', finish, { once: true })
    audio.addEventListener('canplay', finish, { once: true })
    audio.addEventListener('error', finish, { once: true })
    audio.src = url
    audio.load()
  })
}

export function preloadAllAssets(
  onProgress: (percent: number) => void,
  maxWaitMs = 12000,
): Promise<void> {
  const imageUrls = collectImageUrls()

  // Weight: each image = 1, corridor video = 5, audio = 2, fonts = 2
  const totalWeight = imageUrls.length + 5 + 2 + 2
  let loadedWeight = 0

  const bump = (delta: number) => {
    loadedWeight = Math.min(totalWeight, loadedWeight + delta)
    onProgress(Math.round((loadedWeight / totalWeight) * 100))
  }

  // Concurrency-limited image queue so mobile connections don't saturate
  const concurrency = 6
  let cursor = 0
  const runImageWorkers = () =>
    Promise.all(
      Array.from({ length: Math.min(concurrency, imageUrls.length) }, async () => {
        while (cursor < imageUrls.length) {
          const url = imageUrls[cursor++]
          await preloadImage(url)
          bump(1)
        }
      }),
    )

  const videoTask = preloadCorridorVideo().finally(() => bump(5))
  const audioTask = preloadAudioHead(invitation.bgm).finally(() => bump(2))
  const fontsTask = (
    document.fonts?.ready
      ? Promise.race([
          document.fonts.ready,
          new Promise<void>(resolve => window.setTimeout(resolve, 2500)),
        ])
      : Promise.resolve()
  ).finally(() => bump(2))

  const allDone = Promise.all([runImageWorkers(), videoTask, audioTask, fontsTask]).then(() => {
    onProgress(100)
  })

  const hardTimeout = new Promise<void>(resolve => {
    window.setTimeout(() => {
      onProgress(100)
      resolve()
    }, maxWaitMs)
  })

  return Promise.race([allDone, hardTimeout])
}
