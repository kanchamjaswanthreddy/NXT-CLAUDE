'use client'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import type { AgentPage } from '@/lib/agent-page'
import SocialLinks from '@/components/agent/SocialLinks'

const TOPICS = ['life insurance', 'retirement income', 'Medicare', 'long-term care', 'protecting a paycheck', 'home and auto']
const i = (n: number) => ({ '--i': n }) as CSSProperties

/**
 * The opener of an advisor's page. The name arrives a word at a time, the photograph leans toward
 * the pointer, a soft light follows the cursor, and the line under the name cycles through what
 * this advisor helps with. With reduced motion everything simply stands still.
 */
export default function AgentHero({ a }: { a: AgentPage }) {
  const still = useReducedMotion()
  const words = a.name.split(' ')
  const [topic, setTopic] = useState(0)
  useEffect(() => {
    if (still) return
    const t = setInterval(() => setTopic((n) => (n + 1) % TOPICS.length), 2600)
    return () => clearInterval(t)
  }, [still])

  // Photograph tilt and the light that follows the pointer.
  const root = useRef<HTMLElement>(null)
  const px = useMotionValue(0); const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 120, damping: 18 }); const sy = useSpring(py, { stiffness: 120, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]); const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7])
  const frameX = useTransform(sx, [-0.5, 0.5], [26, 10]); const frameY = useTransform(sy, [-0.5, 0.5], [26, 10])
  const chipX = useTransform(sx, [-0.5, 0.5], [-14, 14]); const chipY = useTransform(sy, [-0.5, 0.5], [-10, 10])
  const chipX2 = useTransform(chipX, (v) => -v); const chipY2 = useTransform(chipY, (v) => -v)
  const move = (e: React.PointerEvent) => {
    if (still || e.pointerType === 'touch') return
    const el = root.current; if (!el) return
    const r = el.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5); py.set((e.clientY - r.top) / r.height - 0.5)
    el.style.setProperty('--gx', `${e.clientX - r.left}px`); el.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }
  const leave = () => { px.set(0); py.set(0) }
  const band = Array.from({ length: 6 }, () => a.firstName)

  return (
    <section ref={root} className="ag-hero on-dark" data-tone="dark" onPointerMove={move} onPointerLeave={leave}>
      <div className="ag-glow" aria-hidden="true" />
      <p className="ag-word" aria-hidden="true"><span>{band.map((w, k) => <span key={k}>{w}<i>.</i></span>)}</span></p>
      <div className="container ag-hero-in">
        <div className="ag-hero-text">
          <p className="chip rise" style={i(0)}>NXT Financial Group advisor</p>
          <h1 className="ag-name" aria-label={a.name}>
            {words.map((w, k) => <span key={k} aria-hidden="true" style={i(k)}>{w}{k < words.length - 1 ? ' ' : ''}</span>)}
          </h1>
          <p className="ag-role rise" style={i(words.length + 2)}>{a.title}{a.city && <><span aria-hidden="true"> · </span><MapPin size={17} aria-hidden="true" className="inline -translate-y-px" /> {a.city}</>}</p>
          <p className="ag-ask rise" style={i(words.length + 3)}>
            <span>Ask {a.firstName} about</span>{' '}
            <span className="ag-ask-slot">
              <AnimatePresence mode="wait" initial={false}>
                <motion.b key={topic} initial={still ? false : { y: '70%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={still ? undefined : { y: '-70%', opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>{TOPICS[topic]}</motion.b>
              </AnimatePresence>
            </span>
          </p>
          <div className="ag-bio rise" style={i(words.length + 4)}>{a.bio.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean).map((p, k) => <p key={k}>{p}</p>)}</div>
          <div className="ag-cta rise" style={i(words.length + 6)}>
            <a href="#consult" className="btn btn-cta">Ask for a consultation <ArrowRight size={16} /></a>
            <a href="#join" className="btn btn-outline">Join {a.firstName}&rsquo;s team</a>
          </div>
          <ul className="ag-contact rise" style={i(words.length + 8)}>
            {a.email && <li><a href={`mailto:${a.email}`}><Mail size={18} aria-hidden="true" />{a.email}</a></li>}
            {a.phone && <li><a href={`tel:${a.phone.replace(/[^\d+]/g, '')}`}><Phone size={18} aria-hidden="true" />{a.phone}</a></li>}
            <li className="ag-contact-social"><SocialLinks socials={a.socials} name={a.firstName} /></li>
          </ul>
        </div>

        {a.photoUrl && (
          <div className="ag-stage rise" style={i(3)}>
            <span className="ag-ring" aria-hidden="true" />
            <motion.span className="ag-frame" aria-hidden="true" style={{ x: frameX, y: frameY }} />
            <motion.div className="ag-photo" style={{ rotateX, rotateY }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.photoUrl} alt={`${a.name}, ${a.title || 'advisor'} at NXT Financial Group`} width={720} height={720} fetchPriority="high" />
              <span className="ag-shine" aria-hidden="true" />
            </motion.div>
            <motion.p className="ag-float ag-float-a" style={{ x: chipX, y: chipY }} aria-hidden="true"><b>$0</b> for a consultation</motion.p>
            <motion.p className="ag-float ag-float-b" style={{ x: chipX2, y: chipY2 }} aria-hidden="true">Independent advice</motion.p>
          </div>
        )}
      </div>
      <a href="#help" className="ag-scroll" aria-label="See what this advisor can help with"><span /></a>
    </section>
  )
}
