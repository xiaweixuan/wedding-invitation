import type { RefObject } from 'react'
import { Backdrop } from './Backdrop'
import { useCoverScroll } from './useCoverScroll'
import './Cover.css'

type Props = {
  details: RefObject<HTMLElement | null>
}

export function Cover({ details }: Props) {
  const hint = useCoverScroll(details)

  function enter() {
    details.current?.focus({ preventScroll: true })
    details.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <section className="cover" aria-label="婚礼邀请函" onClick={enter}>
      <Backdrop />
      {hint && (
        <button
          type="button"
          className="continue"
          aria-label="查看下一屏"
          onClick={event => {
            event.stopPropagation()
            enter()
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
