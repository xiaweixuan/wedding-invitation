import { useEffect, useMemo, useState } from 'react'
import { AttendanceForm } from '../AttendanceForm'
import patioSketch from '../assets/sheet/patio-sketch.png'
import { invitation } from '../invitation'
import './SummerLoveSheet.css'

function RedBowDoodle({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-bow ${className}`} viewBox="0 0 64 56" fill="none" aria-hidden="true">
      <path d="M32 23 C20 11, 8 15, 11 26 C14 35, 25 32, 32 25 Z" fill="#a61b1b" stroke="#2b2724" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M32 23 C44 11, 56 15, 53 26 C50 35, 39 32, 32 25 Z" fill="#a61b1b" stroke="#2b2724" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M30 26 C24 36, 20 44, 18 52 M34 26 C40 36, 44 44, 46 52" stroke="#a61b1b" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M30 26 C24 36, 20 44, 18 52 M34 26 C40 36, 44 44, 46 52" stroke="#2b2724" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="32" cy="24" r="4.2" fill="#8f1414" stroke="#2b2724" strokeWidth="1.5" />
    </svg>
  )
}

function CornerMusicStars({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-notes ${className}`} viewBox="0 0 72 56" fill="none" aria-hidden="true">
      <path d="M18 11 L20 17 L26 17 L21 21 L23 27 L18 23 L13 27 L15 21 L10 17 L16 17 Z" fill="#a61b1b" />
      <path d="M40 35a4.5 3.5 0 1 1-3-3.3V14l18-3.5v18.5a4.5 3.5 0 1 1-3-3.3V14.2L40 16.6V35Z" fill="#a61b1b" />
      <path d="M60 12 L61.5 16 L65.5 16 L62.3 18.4 L63.5 22.4 L60 20 L56.5 22.4 L57.7 18.4 L54.5 16 L58.5 16 Z" fill="#a61b1b" opacity="0.85" />
    </svg>
  )
}

function ThreeStarsDoodle({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-stars ${className}`} viewBox="0 0 48 54" fill="none" aria-hidden="true">
      <path d="M16 7 L18.5 13.5 L25 14 L20 18.2 L21.6 24.5 L16 21 L10.4 24.5 L12 18.2 L7 14 L13.5 13.5 Z" fill="#2b2724" />
      <path d="M33 20 L35 24.8 L40 25.2 L36.2 28.4 L37.4 33.2 L33 30.6 L28.6 33.2 L29.8 28.4 L26 25.2 L31 24.8 Z" fill="#e6dcc6" stroke="#2b2724" strokeWidth="1.2" />
      <path d="M18 33 L19.8 37.5 L24.5 38 L21 41 L22 45.5 L18 43 L14 45.5 L15 41 L11.5 38 L16.2 37.5 Z" fill="#9a958d" />
    </svg>
  )
}

function HeartBubbleDoodle({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-heart-bubble ${className}`} viewBox="0 0 64 46" fill="none" aria-hidden="true">
      <circle cx="11" cy="34" r="3" fill="#fffaf2" stroke="#2b2724" strokeWidth="1.3" />
      <circle cx="19" cy="29" r="4" fill="#fffaf2" stroke="#2b2724" strokeWidth="1.3" />
      <ellipse cx="38" cy="21" rx="16" ry="13" fill="#fffaf2" stroke="#2b2724" strokeWidth="1.4" />
      <path d="M38 27 C38 27, 30 22, 30 17.5 C30 14.8, 32.2 13.5, 34.4 13.5 C36 13.5, 37.4 14.4, 38 15.6 C38.6 14.4, 40 13.5, 41.6 13.5 C43.8 13.5, 46 14.8, 46 17.5 C46 22, 38 27, 38 27 Z" fill="#a61b1b" />
      <path d="M56 8 L57.5 11.5 L61 13 L57.5 14.5 L56 18 L54.5 14.5 L51 13 L54.5 11.5 Z" fill="#a61b1b" opacity="0.8" />
    </svg>
  )
}

function SparkleTrioDoodle({ className = '' }: { className?: string }) {
  return (
    <svg className={`doodle-sparkles ${className}`} viewBox="0 0 64 56" fill="none" aria-hidden="true">
      <path d="M22 6 Q24 20 38 22 Q24 24 22 38 Q20 24 6 22 Q20 20 22 6 Z" fill="#f2b6c6" />
      <path d="M46 18 Q47.5 27 56 28.5 Q47.5 30 46 39 Q44.5 30 36 28.5 Q44.5 27 46 18 Z" fill="#9cd3cb" />
      <path d="M34 34 Q35 41 42 42 Q35 43 34 50 Q33 43 26 42 Q33 41 34 34 Z" fill="#c7b2e2" />
    </svg>
  )
}

function LookBadge({ title }: { title: string }) {
  return (
    <div className="look-header">
      <span className="look-pill">Look!</span>
      <h3 className="look-title">{title}</h3>
      <CornerMusicStars className="look-notes" />
    </div>
  )
}

function getCountdown(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now())
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

export function SummerLoveSheet() {
  const targetDate = useMemo(() => new Date(invitation.weddingDateISO), [])
  const [countdown, setCountdown] = useState(() => getCountdown(targetDate.getTime()))
  const [lampOn, setLampOn] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown(targetDate.getTime()))
    }, 1000)
    return () => window.clearInterval(id)
  }, [targetDate])

  // Build calendar cells dynamically from invitation.weddingDateISO (Monday-first week)
  const calendar = useMemo(() => {
    const year = targetDate.getFullYear()
    const monthIndex = targetDate.getMonth()
    const activeDay = targetDate.getDate()
    const firstWeekday = (new Date(year, monthIndex, 1).getDay() + 6) % 7 // 0 = Mon .. 6 = Sun
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
    const cells: Array<number | null> = []
    for (let i = 0; i < firstWeekday; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)
    return {
      year,
      monthStr: String(monthIndex + 1).padStart(2, '0'),
      dayStr: String(activeDay).padStart(2, '0'),
      activeDay,
      cells,
    }
  }, [targetDate])

  const p = invitation.sheetPhotos

  return (
    <div className="sl-sheet">
      {/* 1. Open-Envelope Hero */}
      <section className="sl-block sl-hero">
        <div className="sl-envelope-stage">
          <p className="sl-welcome-cursive" lang="en">
            welcome to our wedding :)
          </p>

          <div className="sl-envelope">
            <div className="sl-env-flap" aria-hidden="true" />
            <div className="sl-env-card" aria-hidden="true">
              <span>In this gentle world, every moment leads to you</span>
            </div>
            <div className="sl-env-cutout">
              <img src={p.envelopeCutout} alt="新人合影" draggable={false} />
            </div>
            <div className="sl-env-pocket" aria-hidden="true">
              <span className="env-star s1">★</span>
              <span className="env-star s2">✦</span>
              <span className="env-star s3">★</span>
              <span className="env-star s4">✦</span>
            </div>
          </div>

          <div className="sl-display-word" lang="en">
            <span>Inv</span>
            <span className="star-i">ı</span>
            <span>tat</span>
            <span className="star-i">ı</span>
            <span>on</span>
          </div>
          <span className="sl-happy-pill" lang="en">
            happy moment × Me &amp; you
          </span>
        </div>
      </section>

      {/* 2. Childhood / Couple Circular Cutouts & Names */}
      <section className="sl-block sl-portraits">
        <div className="sl-portrait-row">
          <div className="sl-portrait-col">
            <div className="sl-cutout-wrap">
              <ThreeStarsDoodle className="sl-stars-left" />
              <div className="sl-cutout-circle">
                <img src={p.groomChildhood} alt={invitation.groom} draggable={false} />
              </div>
            </div>
            <p className="sl-name-brush">{invitation.groom}</p>
          </div>

          <RedBowDoodle className="sl-center-bow" />

          <div className="sl-portrait-col">
            <div className="sl-cutout-wrap">
              <div className="sl-cutout-circle">
                <img src={p.brideChildhood} alt={invitation.bride} draggable={false} />
              </div>
              <HeartBubbleDoodle className="sl-bubble-right" />
            </div>
            <p className="sl-name-brush">{invitation.bride}</p>
          </div>
        </div>
      </section>

      {/* 3. Opening Greeting Copy */}
      <section className="sl-block sl-copy">
        <p>当你收到这封邀请函时</p>
        <p>我们已经开始期待着和你的见面</p>
        <p>人生三万天</p>
        <p>很感谢在这一天你专为我们来</p>
        <p>希望这一天也能给你带去奇妙的体验</p>
        <p className="sl-smile">:)</p>
      </section>

      {/* 4. Photo 1 + Corner Star & Music Doodles */}
      <section className="sl-block sl-photo-single">
        <div className="sl-photo-frame portrait">
          <CornerMusicStars className="sl-corner-tl" />
          <img src={p.feature1} alt="婚纱照" draggable={false} />
          <CornerMusicStars className="sl-corner-br" />
        </div>
      </section>

      {/* 5. Relationship Milestone Timeline & Photo Collage */}
      <section className="sl-block sl-timeline">
        {invitation.milestones.slice(0, 2).map(m => (
          <div key={m.date} className="sl-milestone">
            <p className="sl-milestone-date">
              {m.date} <span>{m.stage}</span>
            </p>
            <p className="sl-milestone-note">&lt;{m.note}&gt;</p>
          </div>
        ))}

        <div className="sl-photo-frame landscape sl-timeline-photo">
          <img src={p.milestoneWide} alt="相恋纪念" draggable={false} />
        </div>

        {invitation.milestones.slice(2).map(m => (
          <div key={m.date} className="sl-milestone">
            <p className="sl-milestone-date">
              {m.date} <span>{m.stage}</span>
            </p>
            <p className="sl-milestone-note">&lt;{m.note}&gt;</p>
          </div>
        ))}

        <div className="sl-staggered-vertical">
          <div className="sl-photo-frame tall left">
            <img src={p.collageLeft} alt="合影左" draggable={false} />
          </div>
          <div className="sl-photo-frame tall right">
            <img src={p.collageRight} alt="合影右" draggable={false} />
          </div>
        </div>
      </section>

      {/* 6. Heartfelt Message Block 1 */}
      <section className="sl-block sl-copy">
        <p>这世界这么多人</p>
        <p>两个人相识到相爱的概率很小很小</p>
        <p>这真的是一件很美妙的事情</p>
        <p>和你相处的这些时光里平淡却又泛着光</p>
        <p>谢谢你用最大的耐心包容我的小脾气</p>
        <p>不说来日方长</p>
        <p>只觉此刻便是最好</p>
      </section>

      {/* 7. Photo 4 + Bilingual Script Quote + Polaroid Photo 5 */}
      <section className="sl-block sl-quote-section">
        <div className="sl-photo-frame portrait">
          <img src={p.feature4} alt="婚礼记录" draggable={false} />
        </div>

        <div className="sl-bilingual-quote">
          <p className="sl-quote-en" lang="en">
            In the flow of time, love is the only eternity
          </p>
          <p className="sl-quote-zh">在时间的流里，爱是唯一的永恒</p>
        </div>

        <div className="sl-polaroid">
          <img src={p.polaroid} alt="拍立得纪念" draggable={false} />
          <SparkleTrioDoodle className="sl-polaroid-sparkles" />
        </div>
      </section>

      {/* 8. Heartfelt Message Block 2 + Staggered Horizontal Couple Photos */}
      <section className="sl-block sl-story-pair">
        <div className="sl-copy">
          <p>我们各自做自己，也一起做“我们”</p>
          <p>如果哪天不那么浪漫</p>
          <p>就先吃点东西，再接着浪漫</p>
          <p>而我也答应你</p>
          <p>在漫长的日子里，一起走</p>
        </div>

        <div className="sl-staggered-horizontal">
          <div className="sl-sh-row top">
            <div className="sl-photo-frame mini-wide">
              <img src={p.staggeredTop} alt="日常瞬间" draggable={false} />
            </div>
            <RedBowDoodle className="sl-sh-bow" />
          </div>

          <div className="sl-sh-row bottom">
            <ThreeStarsDoodle className="sl-sh-stars" />
            <div className="sl-photo-frame mini-wide">
              <img src={p.staggeredBottom} alt="甜蜜瞬间" draggable={false} />
              <span className="sl-welcome-corner" lang="en">
                welcome to our wedding :)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Invitation Closing + Red Cursive Line */}
      <section className="sl-block sl-copy sl-closing-lead">
        <p>我们带着满满的爱</p>
        <p>邀请您来与我们一起</p>
        <p>见证爱，分享爱，记住爱</p>
        <p className="sl-red-script">我们有的是以后，以后都是我们</p>
      </section>

      {/* 10. Wedding Date: Live Countdown & Monthly Calendar */}
      <section className="sl-block sl-date-section">
        <LookBadge title="婚礼日期" />

        <div className="sl-countdown" aria-label="婚礼倒计时">
          {[
            { value: countdown.days, unit: '天' },
            { value: countdown.hours, unit: '时' },
            { value: countdown.minutes, unit: '分' },
            { value: countdown.seconds, unit: '秒' },
          ].map(item => (
            <div key={item.unit} className="sl-cd-card">
              <strong>{item.value}</strong>
              <span>{item.unit}</span>
            </div>
          ))}
        </div>

        <div className="sl-calendar">
          <div className="sl-cal-header">
            {calendar.monthStr} / {calendar.dayStr}
          </div>
          <div className="sl-cal-weekdays">
            {['一', '二', '三', '四', '五', '六', '日'].map(d => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="sl-cal-grid-wrap">
            <span className="sl-cal-watermark" aria-hidden="true">
              {calendar.year}
            </span>
            <div className="sl-cal-grid">
              {calendar.cells.map((day, idx) => (
                <span
                  key={idx}
                  className={day === calendar.activeDay ? 'sl-cal-day active' : 'sl-cal-day'}
                >
                  {day ?? ''}
                </span>
              ))}
            </div>
          </div>
          <p className="sl-cal-sub">{invitation.dateLabel}</p>
          <p className="sl-cal-lunar">{invitation.lunarLabel}</p>
        </div>

        <div className="sl-photo-frame landscape sl-date-photo">
          <img src={p.dateWide} alt="婚礼预告" draggable={false} />
        </div>
      </section>

      {/* 11. Wedding Venue & Map Card */}
      <section className="sl-block sl-venue-section">
        <LookBadge title="婚礼地点" />
        <p className="sl-venue-name">{invitation.venue.name}</p>

        <div className="sl-map-card">
          <div className="sl-map-canvas" aria-hidden="true">
            <div className="sl-map-road r1" />
            <div className="sl-map-road r2" />
            <div className="sl-map-road r3" />
            <div className="sl-map-park" />
            <div className="sl-map-pin">
              <span className="sl-pin-dot" />
              <span className="sl-pin-label">{invitation.venue.name}</span>
            </div>
          </div>
          <div className="sl-map-footer">
            <span className="sl-map-brand">高德地图</span>
            <a
              href={invitation.venue.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="sl-map-nav-btn"
              aria-label={`导航前往${invitation.venue.name}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        <div className="sl-photo-frame landscape sl-venue-photo">
          <img src={p.venueWide} alt="场地留影" draggable={false} />
        </div>
      </section>

      {/* 12. RSVP Form (connected to existing /api/hello backend) */}
      <section className="sl-block sl-rsvp-section">
        <AttendanceForm />
      </section>

      {/* 13. Closing Poem, Bottom Cutout & Red Footer */}
      <section className="sl-block sl-outro">
        <div className="sl-copy sl-poem">
          <p className="sl-poem-head">最后我们想说</p>
          <p>如果你正好有空</p>
          <p>来赴一场关于爱与重逢的约会</p>
          <p>如果你恰好忙碌，也请不必为难</p>
          <p>心意我们早已稳稳收到</p>
          <p>世界喧嚣，时光匆匆</p>
          <p>能与大家共同分享这一刻的喜悦</p>
          <p>已是莫大的幸运</p>
          <p>恋爱很美好，结婚也是一种幸福</p>
          <p>祝有爱者更有爱，独立者更自由</p>
        </div>

        <div className="sl-bottom-cutout">
          <img src={p.closingCutout} alt="新人留影" draggable={false} />
        </div>

        <p className="sl-footer-red">特别鸣谢您出席 ☺ 制造更快乐的我们</p>
      </section>

      {/* 14. Interactive Architectural Ink-Sketch Patio — click the wall lamp to turn on the golden light */}
      <section className="sl-patio-section" aria-label="庭院壁灯互动插画">
        <div className="sl-patio-frame" data-lit={lampOn}>
          <img
            src={patioSketch}
            alt="手绘庭院咖啡角插画"
            draggable={false}
            className="sl-patio-img"
          />

          {/* Hand-painted watercolor yellow light cone (multiply blend keeps all ink lines & red roses crisp!) */}
          <svg
            className="sl-patio-light"
            viewBox="0 0 100 133.33"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="lampBeamGrad" x1="56.5" y1="71" x2="56.5" y2="132" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fff199" stopOpacity="0.56" />
                <stop offset="55%" stopColor="#ffea80" stopOpacity="0.44" />
                <stop offset="88%" stopColor="#fae170" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#f2d65e" stopOpacity="0.14" />
              </linearGradient>
              <radialGradient id="lampPoolGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fae272" stopOpacity="0.34" />
                <stop offset="72%" stopColor="#f5da64" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#f0d254" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Conical warm watercolor light beam aligned directly to the gooseneck lamp shade */}
            <path
              d="M52.8 71.5 L60.4 71.0 L83.5 127.5 C71 134, 42 133.5, 29.5 123.5 Z"
              fill="url(#lampBeamGrad)"
            />
            {/* Soft warm pool of light across the stone pavement beneath the bistro table */}
            <ellipse cx="56.5" cy="126.5" rx="28" ry="7.5" fill="url(#lampPoolGrad)" />
          </svg>

          {/* Warm glowing bulb core inside the shade */}
          <span className="sl-patio-bulb" aria-hidden="true" />

          {/* Interactive clickable wall lamp trigger */}
          <button
            type="button"
            className="sl-lamp-trigger"
            aria-pressed={lampOn}
            aria-label={lampOn ? '关闭壁灯' : '点击打开壁灯'}
            onClick={() => setLampOn(on => !on)}
          >
            <span className="sl-lamp-pulse" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  )
}
