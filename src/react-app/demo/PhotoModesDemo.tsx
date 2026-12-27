import { useEffect, useRef, useState, type PointerEvent } from 'react'
import bouquet from '../assets/cover/bouquet.webp'
import sea from '../assets/cover/sea.jpg'
import snowWalk from '../assets/cover/snow-walk.webp'
import redPortrait from '../assets/sheet/red-portrait.jpg'
import './PhotoModesDemo.css'

const DEMO_PHOTOS = [
  { src: bouquet, caption: '01 · 花园手捧花', pos: 'center 25%' },
  { src: redPortrait, caption: '02 · 岁岁共晨昏', pos: 'center 20%' },
  { src: snowWalk, caption: '03 · 冬日牵手漫步', pos: 'center 35%' },
  { src: sea, caption: '04 · 看海的下午', pos: 'center 50%' },
]

/** Mode 1: Tactile Stacked Polaroid Deck (click or swipe to deal top card to back) */
function PolaroidStackDemo() {
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [flyingDir, setFlyingDir] = useState<0 | 1 | -1>(0)
  const startXRef = useRef(0)
  const movedRef = useRef(false)
  const flyingRef = useRef(false)

  function flipNext(dir: 1 | -1 = 1) {
    if (flyingRef.current) return
    flyingRef.current = true
    setFlyingDir(dir)
    window.setTimeout(() => {
      setIndex(i => (i + 1) % DEMO_PHOTOS.length)
      setFlyingDir(0)
      setDragX(0)
      flyingRef.current = false
    }, 320)
  }

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!dragging && !flyingRef.current) {
        flipNext(1)
      }
    }, 4500)
    return () => window.clearInterval(id)
  }, [dragging])

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (flyingRef.current) return
    startXRef.current = e.clientX
    movedRef.current = false
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging) return
    const dx = e.clientX - startXRef.current
    if (Math.abs(dx) > 6) movedRef.current = true
    setDragX(dx)
  }

  function onPointerUp() {
    if (!dragging) return
    setDragging(false)
    if (!movedRef.current) {
      flipNext(1)
    } else if (Math.abs(dragX) > 48) {
      flipNext(dragX > 0 ? 1 : -1)
    } else {
      setDragX(0)
    }
  }

  // Render 3 visible cards from back (offset 2) to front (offset 0)
  const layers = [2, 1, 0]

  return (
    <div className="pm-stack-wrap">
      <div
        className="pm-stack-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          setDragging(false)
          setDragX(0)
        }}
        role="button"
        tabIndex={0}
        aria-label="点击或左右滑动切换下一张照片"
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            flipNext(1)
          }
        }}
      >
        {layers.map(offset => {
          const photoIdx = (index + offset) % DEMO_PHOTOS.length
          const photo = DEMO_PHOTOS[photoIdx]
          const isTop = offset === 0
          const restRotate = offset === 0 ? -1.2 : offset === 1 ? 3.4 : -4.2
          const restScale = 1 - offset * 0.045
          const restY = offset * 8

          let transform = `translate3d(0, ${restY}px, 0) scale(${restScale}) rotate(${restRotate}deg)`
          let opacity = offset === 2 ? 0.82 : 1
          if (isTop && flyingDir !== 0) {
            transform = `translate3d(${flyingDir * 280}px, -18px, 0) rotate(${flyingDir * 16}deg) scale(0.94)`
            opacity = 0
          } else if (isTop && dragging) {
            transform = `translate3d(${dragX}px, ${Math.abs(dragX) * -0.06}px, 0) rotate(${restRotate + dragX * 0.06}deg)`
          }

          return (
            <div
              key={`${photoIdx}-${offset}`}
              className={`pm-stack-card ${isTop ? 'is-top' : ''} ${dragging && isTop ? 'is-dragging' : ''}`}
              style={{
                zIndex: 10 - offset,
                transform,
                opacity,
              }}
            >
              <div className="pm-stack-img-box">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{ objectPosition: photo.pos }}
                  draggable={false}
                />
              </div>
              <p className="pm-stack-caption">{photo.caption}</p>
            </div>
          )
        })}
      </div>

      <div className="pm-meta-row">
        <span className="pm-hint">轻点或左右滑走切换</span>
        <span className="pm-counter">
          {index + 1} / {DEMO_PHOTOS.length}
        </span>
      </div>
    </div>
  )
}

/** Mode 2: Cinematic Soft Crossfade + Gentle Ken Burns Breath */
function SoftFadeDemo() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex(i => (i + 1) % DEMO_PHOTOS.length)
    }, 3800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="pm-fade-wrap">
      <button
        type="button"
        className="pm-arch-frame"
        onClick={() => setIndex(i => (i + 1) % DEMO_PHOTOS.length)}
        aria-label="轻点切换下一张照片"
      >
        {DEMO_PHOTOS.map((photo, idx) => (
          <img
            key={photo.caption}
            src={photo.src}
            alt={photo.caption}
            className="pm-fade-img"
            data-active={idx === index ? 'true' : 'false'}
            style={{ objectPosition: photo.pos }}
            draggable={false}
          />
        ))}
      </button>

      <div className="pm-dots" aria-hidden="true">
        {DEMO_PHOTOS.map((p, idx) => (
          <button
            key={p.caption}
            type="button"
            className={`pm-dot ${idx === index ? 'active' : ''}`}
            onClick={() => setIndex(idx)}
            aria-label={`切换到第 ${idx + 1} 张`}
          />
        ))}
      </div>
    </div>
  )
}

/** Mode 3: Staggered Dual Photos Alternating Out of Phase */
function StaggeredPairDemo() {
  const leftPhotos = [DEMO_PHOTOS[2], DEMO_PHOTOS[0], DEMO_PHOTOS[1]]
  const rightPhotos = [DEMO_PHOTOS[0], DEMO_PHOTOS[3], DEMO_PHOTOS[2]]
  const [leftIdx, setLeftIdx] = useState(0)
  const [rightIdx, setRightIdx] = useState(0)

  useEffect(() => {
    let rightInterval = 0
    const leftInterval = window.setInterval(() => {
      setLeftIdx(i => (i + 1) % leftPhotos.length)
    }, 4600)
    // Offset right column by half a cycle so they alternate gracefully instead of blinking together
    const delayTimer = window.setTimeout(() => {
      setRightIdx(i => (i + 1) % rightPhotos.length)
      rightInterval = window.setInterval(() => {
        setRightIdx(i => (i + 1) % rightPhotos.length)
      }, 4600)
    }, 2300)

    return () => {
      window.clearInterval(leftInterval)
      window.clearTimeout(delayTimer)
      if (rightInterval) window.clearInterval(rightInterval)
    }
  }, [leftPhotos.length, rightPhotos.length])

  return (
    <div className="pm-pair-grid">
      <button
        type="button"
        className="pm-pair-card left"
        onClick={() => setLeftIdx(i => (i + 1) % leftPhotos.length)}
        aria-label="点击切换左侧照片"
      >
        {leftPhotos.map((photo, idx) => (
          <img
            key={`l-${photo.caption}`}
            src={photo.src}
            alt={photo.caption}
            className="pm-pair-img"
            data-active={idx === leftIdx ? 'true' : 'false'}
            style={{ objectPosition: photo.pos }}
            draggable={false}
          />
        ))}
      </button>

      <button
        type="button"
        className="pm-pair-card right"
        onClick={() => setRightIdx(i => (i + 1) % rightPhotos.length)}
        aria-label="点击切换右侧照片"
      >
        {rightPhotos.map((photo, idx) => (
          <img
            key={`r-${photo.caption}`}
            src={photo.src}
            alt={photo.caption}
            className="pm-pair-img"
            data-active={idx === rightIdx ? 'true' : 'false'}
            style={{ objectPosition: photo.pos }}
            draggable={false}
          />
        ))}
      </button>
    </div>
  )
}

/** Mode 4: Scrapbook Horizontal Scroll-Snap Film Strip */
function FilmStripDemo() {
  const stripRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function onScroll() {
    const el = stripRef.current
    if (!el) return
    const itemWidth = el.clientWidth * 0.76 + 14
    const next = Math.round(el.scrollLeft / Math.max(1, itemWidth))
    setActive(Math.max(0, Math.min(DEMO_PHOTOS.length - 1, next)))
  }

  return (
    <div className="pm-strip-wrap">
      <div ref={stripRef} className="pm-strip-track" onScroll={onScroll}>
        {DEMO_PHOTOS.map((photo, idx) => (
          <figure
            key={photo.caption}
            className="pm-strip-card"
            style={{ transform: `rotate(${idx % 2 === 0 ? -1.1 : 1.1}deg)` }}
          >
            <div className="pm-strip-img-box">
              <img
                src={photo.src}
                alt={photo.caption}
                style={{ objectPosition: photo.pos }}
                draggable={false}
              />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="pm-dots" aria-hidden="true">
        {DEMO_PHOTOS.map((p, idx) => (
          <span key={p.caption} className={`pm-dot ${idx === active ? 'active' : ''}`} />
        ))}
      </div>
    </div>
  )
}

export function PhotoModesDemo() {
  return (
    <div className="pm-page" lang="zh-CN">
      <header className="pm-header">
        <a href="/" className="pm-back">
          ← 返回完整请柬
        </a>
        <h1 className="pm-title" lang="en">
          Photo Modes
        </h1>
        <p className="pm-sub">四种多图轮转交互 Demo · 点击或滑动体验</p>
      </header>

      <section className="pm-section">
        <div className="pm-label">
          <span className="pm-badge">方式 1</span>
          <h2>叠放照片卡 · 点一下 / 划走翻页</h2>
          <p>适合拍立得、竖版主图（4.5秒自动慢翻，支持点击与左右拖拽甩走）</p>
        </div>
        <PolaroidStackDemo />
      </section>

      <section className="pm-section">
        <div className="pm-label">
          <span className="pm-badge">方式 2</span>
          <h2>电影感柔焦淡切 + 呼吸微缩放</h2>
          <p>适合信封毛边照片、底部拱形图（原地优雅淡入淡出，点击可立即切换）</p>
        </div>
        <SoftFadeDemo />
      </section>

      <section className="pm-section">
        <div className="pm-label">
          <span className="pm-badge">方式 3</span>
          <h2>错落双图 · 错峰交替切换</h2>
          <p>适合 Our stories 错落双图（左右错开 2.3 秒交替换图，互不抢戏，各自可点切）</p>
        </div>
        <StaggeredPairDemo />
      </section>

      <section className="pm-section">
        <div className="pm-label">
          <span className="pm-badge">方式 4</span>
          <h2>手账横向相册条 · 跟手滑动吸附</h2>
          <p>适合集中展示 5～10 张整套婚纱照（右侧露出下一张边缘，提示左右滑动）</p>
        </div>
        <FilmStripDemo />
      </section>
    </div>
  )
}
