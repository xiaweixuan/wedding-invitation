import { useEffect, useState } from 'react'
import { Backdrop } from './Backdrop'
import './Cover.css'

type Props = {
  onEnter: () => void
}

export function Cover({ onEnter }: Props) {
  const [hint, setHint] = useState(false)

  useEffect(() => {
    let timer: number
    function checkHint() {
      clearTimeout(timer)
      setHint(false)
      if (window.scrollY <= 2 && !document.hidden) {
        timer = window.setTimeout(() => setHint(true), 1000)
      }
    }

    checkHint()
    window.addEventListener('scroll', checkHint, { passive: true })
    document.addEventListener('visibilitychange', checkHint)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', checkHint)
      document.removeEventListener('visibilitychange', checkHint)
    }
  }, [])

  return (
    <section className="cover" aria-label="婚礼邀请函" onClick={onEnter}>
      <Backdrop />
      {hint && (
        <button
          type="button"
          className="continue"
          aria-label="查看下一屏"
          onClick={event => {
            event.stopPropagation()
            onEnter()
          }}
        >
          <svg width="18" height="13" viewBox="0 0 18 13" aria-hidden="true">
            <path d="M1.5 2 9 10l7.5-8" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </section>
  )
}
