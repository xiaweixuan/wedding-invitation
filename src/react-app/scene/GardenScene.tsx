import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import gardenCourtyard from '../assets/scene/garden-courtyard.jpg'
import { invitation } from '../invitation'
import { FloralEnvelope } from './FloralEnvelope'
import './GardenScene.css'

type Props = {
  children?: ReactNode
}

export function GardenScene({ children }: Props) {
  const storyRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const story = storyRef.current
    const sticky = stickyRef.current
    if (!story || !sticky) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )
    observer.observe(story)

    let raf = 0
    function syncProgress() {
      raf = 0
      const rect = story!.getBoundingClientRect()
      const travel = Math.max(1, window.innerHeight * 0.62)
      const progress = Math.min(1, Math.max(0, -rect.top / travel))
      sticky!.style.setProperty('--p', progress.toFixed(4))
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

  return (
    <section
      ref={storyRef}
      className="garden-story"
      aria-label="婚礼邀请场景"
    >
      <div
        ref={stickyRef}
        className="garden-scene"
        style={{ '--p': 0 } as CSSProperties}
        data-active={inView}
      >
        <div className="garden-ambient" aria-hidden="true">
          <img src={gardenCourtyard} alt="" draggable={false} />
        </div>

        <div className="garden-stage">
          <div className="garden-backdrop" aria-hidden="true">
            <img
              src={gardenCourtyard}
              alt=""
              draggable={false}
              className="garden-photo"
            />
            <div className="garden-sunlight" />
          </div>

          <div className="garden-bottom-fade" aria-hidden="true" />

          <div className="garden-petals" aria-hidden="true">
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

      {/* Natural flowing blush-pink panel rising from below the sticky garden scene */}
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
