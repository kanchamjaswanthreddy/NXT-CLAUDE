'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { solutions } from '@/lib/solutions'

const HOLD = 6500

/**
 * What the advisor helps with, as something to explore: pick a subject and its panel slides in.
 * It walks through the subjects by itself until the visitor touches it, then leaves them in charge.
 */
export default function AgentExplorer({ firstName }: { firstName: string }) {
  const still = useReducedMotion()
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(true)
  const [seen, setSeen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const s = solutions[at]

  useEffect(() => {
    const el = box.current; if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 })
    io.observe(el); return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!auto || !seen || still) return
    const t = setTimeout(() => setAt((n) => (n + 1) % solutions.length), HOLD)
    return () => clearTimeout(t)
  }, [at, auto, seen, still])

  const pick = (n: number) => { setAuto(false); setAt(n) }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (at + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : solutions.length - 1)) % solutions.length
    pick(next); document.getElementById(`ag-tab-${next}`)?.focus()
  }
  const ask = () => { window.dispatchEvent(new CustomEvent('ag-topic', { detail: s.title })); document.getElementById('consult')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }) }

  return (
    <div ref={box} className="ag-explore" onPointerEnter={() => setAuto(false)}>
      <div className="ag-tabs" role="tablist" aria-label={`What ${firstName} can help with`} aria-orientation="vertical" onKeyDown={onKey}>
        {solutions.map((x, n) => (
          <button key={x.slug} id={`ag-tab-${n}`} type="button" role="tab" aria-selected={n === at} aria-controls="ag-panel" tabIndex={n === at ? 0 : -1} className="ag-tab" onClick={() => pick(n)}>
            {n === at && <motion.span layoutId="ag-tab-on" className="ag-tab-on" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <span className="ag-tab-text"><b>{x.title}</b><small>{x.short}</small></span>
            {n === at && auto && seen && !still && <span key={at} className="ag-tab-bar" style={{ animationDuration: `${HOLD}ms` }} />}
          </button>
        ))}
      </div>

      <div className="ag-panel" id="ag-panel" role="tabpanel" aria-labelledby={`ag-tab-${at}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={s.slug} className="ag-panel-in" initial={still ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={still ? undefined : { opacity: 0, y: -14 }} transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}>
            <div className="ag-panel-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image.replace(/\.jpg$/, '-800.jpg')} alt="" loading="lazy" />
            </div>
            <div className="ag-panel-text">
              <h3 className="display-sm">{s.headline}</h3>
              <ul className="ag-subs">
                {s.sub.map((x, k) => (
                  <motion.li key={x.name} initial={still ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12 + k * 0.06, duration: 0.35 }} title={x.summary}>{x.name}</motion.li>
                ))}
              </ul>
              <p className="ag-fit-h">It may suit you if</p>
              <ul className="ag-fit">
                {s.fit.map((f, k) => (
                  <motion.li key={f} initial={still ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + k * 0.08, duration: 0.4 }}><Check size={18} aria-hidden="true" /><span>{f}</span></motion.li>
                ))}
              </ul>
              <div className="ag-panel-cta">
                <button type="button" className="btn btn-primary" onClick={ask}>Ask {firstName} about {s.title.toLowerCase().replace('medicare', 'Medicare')} <ArrowRight size={16} /></button>
                <Link href={`/solutions/${s.slug}`} className="link text-[16px]">Read more <ArrowRight size={15} /></Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
