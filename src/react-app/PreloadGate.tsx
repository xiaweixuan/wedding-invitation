import { useEffect, useState, type ReactNode } from 'react'
import { preloadAllAssets } from './preload'
import './PreloadGate.css'

type Props = {
  children: ReactNode
}

export function PreloadGate({ children }: Props) {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    let cancelled = false

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const startTime = performance.now()
    void preloadAllAssets(pct => {
      if (!cancelled) setProgress(prev => Math.max(prev, pct))
    }).then(() => {
      if (cancelled) return
      const elapsed = performance.now() - startTime
      const minHold = Math.max(0, 320 - elapsed)
      window.setTimeout(() => {
        if (cancelled) return
        setProgress(100)
        setReady(true)
        document.body.style.overflow = prevOverflow
        window.setTimeout(() => {
          if (!cancelled) setGone(true)
        }, 560)
      }, minHold)
    })

    return () => {
      cancelled = true
      document.body.style.overflow = prevOverflow
    }
  }, [])

  return (
    <>
      {children}
      {!gone && (
        <div
          className="preload-gate"
          data-ready={ready ? 'true' : 'false'}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label="页面加载中"
        >
          <div className="preload-wrap">
            <div className="preload-bar-track">
              <div
                className="preload-bar-fill"
                style={{ transform: `scaleX(${Math.max(0.04, progress / 100)})` }}
              />
            </div>
            <span className="preload-pct">{progress}%</span>
          </div>
        </div>
      )}
    </>
  )
}
