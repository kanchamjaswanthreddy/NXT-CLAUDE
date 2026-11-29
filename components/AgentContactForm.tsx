'use client'
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import SuccessCard from '@/components/SuccessCard'

const TOPICS = ['Annuities', 'Life Insurance', 'Care Planning', 'Medicare Planning', 'Disability Income', 'Home & Auto', 'Not sure yet']

/** "Ask for a consultation" on an advisor's page. It goes straight to that advisor in the NXT back office. */
export default function AgentContactForm({ firstName, action }: { firstName: string; action: string }) {
  const still = useReducedMotion()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', website: '' })
  const [topics, setTopics] = useState<string[]>([])
  const [flash, setFlash] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')
  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const toggle = (t: string) => setTopics((list) => (list.includes(t) ? list.filter((x) => x !== t) : [...list, t]))
  // A subject picked higher up the page ("Ask about Life Insurance") arrives here already ticked.
  useEffect(() => {
    const on = (e: Event) => { const t = (e as CustomEvent<string>).detail; if (!TOPICS.includes(t)) return; setTopics((list) => (list.includes(t) ? list : [...list, t])); setFlash(t); setTimeout(() => setFlash(''), 1600) }
    window.addEventListener('ag-topic', on); return () => window.removeEventListener('ag-topic', on)
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return
    if (!form.email.trim() && !form.phone.trim()) { setError(`Leave an email or a phone number so ${firstName} can reach you.`); return }
    setState('sending'); setError('')
    try {
      const res = await fetch(action, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, website: form.website, interest: 'coverage', message: [topics.length > 0 && `Wants to talk about: ${topics.join(', ')}.`, form.message].filter(Boolean).join(' ') }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) { setError(data.error || 'That did not go through. Please try again.'); setState('idle'); return }
      setState('sent')
    } catch { setError('That did not go through. Check your connection and try again.'); setState('idle') }
  }

  if (state === 'sent') return <SuccessCard title="Request sent." body={`${firstName} has your details and will be in touch to set up a time.`} />

  return (
    <form onSubmit={submit} className="card rounded-[24px] p-7 md:p-10" noValidate>
      <h3 className="display-sm mb-1">Ask {firstName} for a consultation</h3>
      <p className="mb-8 text-[17px] text-ink-soft">No cost and no obligation.</p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2"><label className="field-label" htmlFor="ag-name">Your name</label><input id="ag-name" name="name" required minLength={2} value={form.name} onChange={update} className="field" autoComplete="name" /></div>
        <div><label className="field-label" htmlFor="ag-email">Email</label><input id="ag-email" name="email" type="email" value={form.email} onChange={update} className="field" autoComplete="email" /></div>
        <div><label className="field-label" htmlFor="ag-phone">Phone</label><input id="ag-phone" name="phone" type="tel" value={form.phone} onChange={update} className="field" autoComplete="tel" /></div>
        <fieldset className="sm:col-span-2">
          <legend className="field-label">What would you like to talk about? <span className="font-normal">Tap any that apply.</span></legend>
          <div className="ag-chips">
            {TOPICS.map((t) => {
              const on = topics.includes(t)
              return (
                <motion.button key={t} type="button" className="ag-chip" aria-pressed={on} data-flash={flash === t || undefined} onClick={() => toggle(t)} whileTap={still ? undefined : { scale: 0.94 }}>
                  {on && <motion.span initial={still ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 22 }}><Check size={15} aria-hidden="true" /></motion.span>}
                  {t}
                </motion.button>
              )
            })}
          </div>
        </fieldset>
        <div className="sm:col-span-2"><label className="field-label" htmlFor="ag-message">Anything {firstName} should know</label><textarea id="ag-message" name="message" rows={3} maxLength={400} value={form.message} onChange={update} className="field" /></div>
        {/* Left empty by people; filled in by simple bots. */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} /></label></div>
      </div>
      {error && <p role="alert" className="mt-5 rounded-xl bg-[#fef3f2] px-4 py-3 text-[16px] font-medium text-alert">{error}</p>}
      <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto" disabled={state === 'sending' || form.name.trim().length < 2}>{state === 'sending' ? 'Sending…' : 'Send my request'}</button>
      <p className="mt-4 text-sm text-ink-soft">Your details go only to {firstName} and NXT Financial Group, to arrange your consultation.</p>
    </form>
  )
}
