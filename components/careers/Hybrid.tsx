'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Model } from '@/lib/why-nxt'

/**
 * Four real models and what NXT takes from each. The section opens on the four models as they are.
 * When it comes into view (or the switch is used) each model's limit is struck out, its strength
 * lights up and is carried to the middle, where the four strengths list up under the NXT mark.
 * Pointing at a model, or at a strength, shows which belongs to which.
 */
export default function Hybrid({ models }: { models: Model[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [merged, setMerged] = useState(false)
  const [hot, setHot] = useState<number | null>(null)
  const touched = useRef(false)

  useEffect(() => {
    const el = root.current; if (!el) return
    let t: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      t = setTimeout(() => { if (!touched.current) setMerged(true) }, 900)
    }, { threshold: 0.45 })
    io.observe(el)
    return () => { io.disconnect(); if (t) clearTimeout(t) }
  }, [])

  const flip = (v: boolean) => { touched.current = true; setMerged(v) }

  return (
    <div ref={root} className="wh" data-merged={merged || undefined} data-hot={hot ?? undefined}>
      <div className="wh-switch" role="group" aria-label="View">
        <button type="button" aria-pressed={!merged} onClick={() => flip(false)}>The four models</button>
        <button type="button" aria-pressed={merged} onClick={() => flip(true)}>The NXT hybrid</button>
        <i aria-hidden="true" />
      </div>

      <div className="wh-grid">
        {models.map((m, k) => (
          <article key={m.name} className="wh-model" data-k={k} data-hot={hot === k || undefined} style={{ '--k': k } as CSSProperties}
            onMouseEnter={() => setHot(k)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(k)} onBlur={() => setHot(null)} tabIndex={0}>
            <img src={`/media/${m.photo}-800.jpg`} alt="" loading="lazy" decoding="async" />
            <div>
              <p className="wh-tag">Model {k + 1}</p>
              <h3>{m.name}</h3>
              <p className="wh-kept"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3.2 3.2L14 5.8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg><span><b>Kept</b> {m.kept}</span></p>
              <p className="wh-left"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 9h8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg><span><b>Left</b> {m.left}</span></p>
            </div>
          </article>
        ))}

        <div className="wh-core on-dark">
          <span className="wh-ring" aria-hidden="true" />
          <img src="/media/logo-white.png" alt="NXT Financial Group" width={420} height={186} />
          <p className="wh-coreline">The best of all four</p>
          <ul>
            {models.map((m, k) => (
              <li key={m.name} data-hot={hot === k || undefined} style={{ '--k': k } as CSSProperties} onMouseEnter={() => setHot(k)} onMouseLeave={() => setHot(null)}>{m.kept}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
