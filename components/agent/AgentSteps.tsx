'use client'
import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'

/** The three steps, joined by a line that fills as the visitor scrolls past them. */
export default function AgentSteps({ steps }: { steps: { title: string; desc: string }[] }) {
  const still = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 72%', 'end 58%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  const [reached, setReached] = useState(still ? steps.length : 0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => { if (!still) setReached(Math.min(steps.length, Math.floor(v * steps.length + 0.35))) })

  return (
    <ol ref={ref} className="ag-steps">
      <span className="ag-steps-track" aria-hidden="true"><motion.span style={{ scaleY: still ? 1 : fill }} /></span>
      {steps.map((step, n) => (
        <li key={step.title} className="ag-step" data-on={n < Math.max(1, reached) || undefined}>
          <span className="ag-step-num" aria-hidden="true">{n + 1}</span>
          <div className="ag-step-card"><h3>{step.title}</h3><p>{step.desc}</p></div>
        </li>
      ))}
    </ol>
  )
}
