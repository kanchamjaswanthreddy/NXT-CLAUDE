'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Stream } from '@/lib/why-nxt'

/**
 * One platform, five ways to earn. "You + NXT" sits in the middle with a line running out to each
 * of the five streams; the lines flow while the section is on screen. One stream is always open:
 * they take turns until the visitor points at, focuses or taps one. The fifth, ownership, is gold.
 */
export default function EarnHub({ streams }: { streams: Stream[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [seen, setSeen] = useState(false)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    const el = root.current; if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!seen || !auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setAt((k) => (k + 1) % streams.length), 3400)
    return () => clearInterval(t)
  }, [seen, auto, streams.length])

  const pick = (k: number) => { setAuto(false); setAt(k) }
  // where each stream sits round the hub on a wide screen (percent of the stage), as on the slide
  const SPOT = [{ x: 17, y: 24 }, { x: 17, y: 70 }, { x: 83, y: 24 }, { x: 83, y: 70 }, { x: 50, y: 88 }]

  return (
    <div ref={root} className="we" data-seen={seen || undefined}>
      <p className="we-sum" aria-label="NXT platform plus your state license equals open for business">
        <span>NXT platform</span><i aria-hidden="true">+</i><span>Your state license</span><i aria-hidden="true">=</i><span data-gold>Open for business</span>
      </p>

      <div className="we-stage">
        <svg className="we-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {streams.map((s, k) => <line key={s.name} x1="50" y1="46" x2={SPOT[k].x} y2={SPOT[k].y} data-on={k === at || undefined} vectorEffect="non-scaling-stroke" />)}
        </svg>

        <div className="we-you" aria-hidden="true"><span className="we-pulse" /><b>You</b><em>+ NXT</em></div>

        <ul className="we-list">
          {streams.map((s, k) => (
            <li key={s.name} data-on={k === at || undefined} data-gold={k === streams.length - 1 || undefined} style={{ '--x': `${SPOT[k].x}%`, '--y': `${SPOT[k].y}%`, '--k': k } as CSSProperties}>
              <button type="button" aria-pressed={k === at} onClick={() => pick(k)} onMouseEnter={() => pick(k)} onFocus={() => pick(k)}>
                <img src={`/media/${s.photo}-800.jpg`} alt="" loading="lazy" decoding="async" />
                <span><b>{s.name}</b><small>{s.line}</small><em>{s.more}</em></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
