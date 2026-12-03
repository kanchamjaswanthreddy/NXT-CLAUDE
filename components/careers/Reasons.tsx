'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import type { Reason } from '@/lib/why-nxt'

/**
 * Twelve reasons to build with NXT. On a wide screen one tall photograph stays in view while the
 * list scrolls past it: the reason nearest the middle of the screen opens, and its picture, number
 * and proof line take over the photograph. Any reason can also be pointed at, focused or clicked.
 * On a phone each reason is a card with its own picture in a row that swipes sideways.
 * Without scripting every reason is simply listed, open, beside the first photograph.
 */
export default function Reasons({ reasons }: { reasons: Reason[] }) {
  const list = useRef<HTMLOListElement>(null)
  const [at, setAt] = useState(0)
  const [armed, setArmed] = useState(false)
  const held = useRef(0) // after a click, scrolling does not take over for a moment

  useEffect(() => {
    setArmed(true)
    const wide = matchMedia('(min-width: 1000px)')
    let raf = 0
    const read = () => {
      raf = 0
      const el = list.current
      if (!el || !wide.matches) {
        // phone: the card nearest the middle of the row
        if (el) {
          const mid = el.scrollLeft + el.clientWidth / 2
          let best = 0, gap = Infinity
          Array.from(el.children).forEach((li, k) => { const c = li as HTMLElement; const g = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (g < gap) { gap = g; best = k } })
          setAt(best)
        }
        return
      }
      if (performance.now() < held.current) return
      const mid = innerHeight * 0.46
      let best = 0, gap = Infinity
      Array.from(el.children).forEach((li, k) => { const r = li.getBoundingClientRect(); const g = Math.abs(r.top + Math.min(r.height, 120) / 2 - mid); if (g < gap) { gap = g; best = k } })
      setAt(best)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    const el = list.current; el?.addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); el?.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  const pick = (k: number) => { held.current = performance.now() + 900; setAt(k) }
  const slide = (d: number) => {
    const el = list.current; if (!el) return
    const next = Math.max(0, Math.min(reasons.length - 1, at + d))
    const li = el.children[next] as HTMLElement | undefined
    if (li) el.scrollTo({ left: li.offsetLeft - (el.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' })
  }
  const two = (k: number) => String(k).padStart(2, '0')
  const cur = reasons[at]

  return (
    <div className="wr" data-armed={armed || undefined} style={{ '--at': at, '--n': reasons.length } as CSSProperties}>
      <div className="wr-stage" aria-hidden="true">
        {reasons.map((r, k) => (
          <img key={r.photo + k} src={`/media/${r.photo}.jpg`} srcSet={`/media/${r.photo}-800.jpg 800w, /media/${r.photo}.jpg 1280w`} sizes="(min-width: 1000px) 44vw, 0px"
            alt="" loading={k === 0 ? 'eager' : 'lazy'} decoding="async" data-on={k === at || undefined} style={r.focus ? { objectPosition: r.focus } : undefined} />
        ))}
        <span className="wr-shade" />
        <p className="wr-count"><b key={at}>{two(at + 1)}</b><span>/ {two(reasons.length)}</span></p>
        <div className="wr-cap" key={at}>
          <p className="wr-proof">{cur.proof}</p>
          <p className="wr-title">{cur.title}</p>
        </div>
        <i className="wr-meter"><b /></i>
      </div>

      <div className="wr-side">
        <ol ref={list} className="wr-list">
          {reasons.map((r, k) => (
            <li key={r.title} data-on={k === at || undefined}>
              <button type="button" aria-expanded={k === at} onClick={() => pick(k)} onMouseEnter={() => pick(k)} onFocus={() => pick(k)}>
                <span className="wr-n">{two(k + 1)}</span>
                <span className="wr-t">{r.title}</span>
              </button>
              <div className="wr-photo"><img src={`/media/${r.photo}-800.jpg`} alt="" loading="lazy" decoding="async" style={r.focus ? { objectPosition: r.focus } : undefined} /><em>{r.proof}</em></div>
              <div className="wr-more"><p>{r.desc}</p></div>
            </li>
          ))}
        </ol>
        <div className="wr-nav">
          <button type="button" className="round-btn" onClick={() => slide(-1)} disabled={at === 0} aria-label="Previous reason"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <p><b>{two(at + 1)}</b> / {two(reasons.length)}</p>
          <button type="button" className="round-btn" onClick={() => slide(1)} disabled={at === reasons.length - 1} aria-label="Next reason"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        </div>
        <div className="wr-ask">
          <p>Which of these matters most to you?</p>
          <Link href="/get-started" className="btn btn-primary">Start with that one</Link>
        </div>
      </div>
    </div>
  )
}
