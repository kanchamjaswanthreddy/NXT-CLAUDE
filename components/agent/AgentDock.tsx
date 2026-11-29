'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Mail, Phone } from 'lucide-react'
import type { AgentPage } from '@/lib/agent-page'

/** A small bar that stays at the bottom once the opener has scrolled away, so the advisor is always one tap away. */
export default function AgentDock({ a }: { a: AgentPage }) {
  const still = useReducedMotion()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = document.querySelector('.ag-hero'); const form = document.querySelector('#consult form, #consult .card'); const end = document.querySelector('.closing'); const foot = document.querySelector('footer')
    let pastHero = false; const hidden = new Set<Element>()
    const update = () => setShow(pastHero && hidden.size === 0)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) pastHero = !e.isIntersecting
        else if (e.isIntersecting) hidden.add(e.target); else hidden.delete(e.target)
      }); update()
    }, { threshold: 0.12 })
    ;[hero, form, end, foot].forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.aside className="ag-dock" aria-label={`Contact ${a.name}`} initial={still ? { opacity: 0 } : { y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={still ? { opacity: 0 } : { y: 90, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {a.photoUrl && <img src={a.photoUrl} alt="" width={44} height={44} />}
          <p><b>{a.name}</b><span>{a.title}</span></p>
          {a.phone && <a className="ag-dock-icon" href={`tel:${a.phone.replace(/[^\d+]/g, '')}`} aria-label={`Call ${a.firstName}`}><Phone size={19} /></a>}
          {a.email && <a className="ag-dock-icon" href={`mailto:${a.email}`} aria-label={`Email ${a.firstName}`}><Mail size={19} /></a>}
          <a className="btn btn-cta btn-sm" href="#consult">Consultation</a>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
