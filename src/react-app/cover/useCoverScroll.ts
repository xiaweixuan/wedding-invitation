import { useEffect, useState, type RefObject } from 'react'

export function useCoverScroll(details: RefObject<HTMLElement | null>) {
  const [hint, setHint] = useState(false)

  useEffect(() => {
    const next = details.current!
    const controller = new AbortController()
    const options = { signal: controller.signal, passive: false }
    let timer: number
    let frame = 0
    let touch: Touch | undefined
    let consumed = false
    let lastInput = 0
    const modal = () => !!document.querySelector('dialog[open]')

    function checkHint() {
      clearTimeout(timer)
      setHint(false)
      if (window.scrollY <= 2 && !document.hidden && !modal()) {
        timer = window.setTimeout(() => setHint(true), 1000)
      }
    }

    function move(direction: number, event: Event) {
      if (!event.cancelable || event.defaultPrevented || modal()) return false
      lastInput = performance.now()
      if (frame) {
        event.preventDefault()
        return true
      }
      if (event.target instanceof Element && event.target.closest('a, button, input, textarea, select, [contenteditable]')) return false
      const from = window.scrollY
      const boundary = next.getBoundingClientRect().top + from
      const down = direction > 0
      if (down ? from >= boundary - 2 : Math.abs(from - boundary) > 2) return false
      event.preventDefault()
      const start = lastInput
      const to = down ? boundary : 0
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      function step(now: number) {
        const elapsed = Math.max(0, now - start)
        const progress = reduced ? 1 : Math.min(1, elapsed / 420)
        if (modal()) { frame = 0; return }
        window.scrollTo(0, to + (from - to) * (1 - progress) ** 3)
        frame = progress < 1 || (now - lastInput < 160 && elapsed < 850) ? requestAnimationFrame(step) : 0
      }
      frame = requestAnimationFrame(step)
      return true
    }

    window.addEventListener('wheel', e => {
      if (!e.ctrlKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)) move(e.deltaY, e)
    }, options)
    window.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (['PageDown', 'ArrowDown', ' '].includes(e.key)) move(e.shiftKey ? -1 : 1, e)
      if (['PageUp', 'ArrowUp'].includes(e.key)) move(-1, e)
    }, options)
    window.addEventListener('touchstart', e => {
      touch = e.touches.length === 1 ? e.touches[0] : undefined
      consumed = false
    }, { ...options, passive: true })
    window.addEventListener('touchmove', e => {
      if (!touch || e.touches.length !== 1) return
      if (consumed) {
        if (e.cancelable) e.preventDefault()
        return
      }
      const dy = touch.clientY - e.touches[0].clientY
      const dx = touch.clientX - e.touches[0].clientX
      if (Math.abs(dy) > Math.max(10, Math.abs(dx) * 1.2)) consumed = move(dy, e)
    }, options)
    window.addEventListener('scroll', checkHint, options)
    document.addEventListener('visibilitychange', checkHint, options)
    document.addEventListener('toggle', checkHint, { ...options, capture: true })
    checkHint()
    return () => {
      controller.abort()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [details])
  return hint
}
