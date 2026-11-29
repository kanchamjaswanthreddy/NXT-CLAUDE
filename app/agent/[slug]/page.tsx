import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { Reveal, Stagger, Item } from '@/components/motion'
import AgentContactForm from '@/components/AgentContactForm'
import { getAgentPage } from '@/lib/agent-page'
import { solutions } from '@/lib/solutions'

// One page per advisor: nxtfinancialgroup.com/agent/<name>. The layout and words are the same for
// everyone; only the name, photo, bio and contact details change, and those come approved from the back office.

export const revalidate = 60
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const a = await getAgentPage(slug)
  if (!a) return { title: 'Advisor not found', robots: { index: false } }
  const where = a.city ? ` in ${a.city}` : ''
  return {
    title: `${a.name} — ${a.title || 'Advisor'}, NXT Financial Group`,
    description: `${a.name}, ${a.title || 'advisor'} with NXT Financial Group${where}. Ask for a no-cost consultation on life insurance, retirement income, Medicare and more.`,
    alternates: { canonical: `/agent/${a.slug}` },
    openGraph: { title: `${a.name} | NXT Financial Group`, description: a.bio.slice(0, 180), images: a.photoUrl ? [{ url: a.photoUrl }] : undefined },
  }
}

const STEPS = (first: string) => [
  { title: `Tell ${first} what matters`, desc: 'A short conversation about your family, your income and what you already have in place. It costs nothing.' },
  { title: 'See your options side by side', desc: `NXT is independent. ${first} compares plans from many insurance companies instead of selling one company's product.` },
  { title: 'Choose what fits', desc: `You decide, with no pressure. ${first} handles the paperwork and stays with you after your plan is in place.` },
]

const CAREER = [
  { title: 'You own your book of business', desc: 'Your clients and your relationships are yours.' },
  { title: 'Training from day one', desc: 'NXT University, licensing support and a mentor who answers.' },
  { title: 'Work from anywhere', desc: 'No office to report to and no desk fees.' },
]

export default async function AgentPublicPage({ params }: Props) {
  const { slug } = await params
  const a = await getAgentPage(slug)
  if (!a) notFound()
  const first = a.firstName
  const bio = a.bio.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)

  return (
    <>
      {/* Who this is */}
      <section className="ag-hero on-dark" data-tone="dark">
        <div className="container ag-hero-in">
          <div className="ag-hero-text">
            <p className="chip">NXT Financial Group advisor</p>
            <h1 className="ag-name">{a.name}</h1>
            <p className="ag-role">{a.title}{a.city && <><span aria-hidden="true"> · </span><MapPin size={17} aria-hidden="true" className="inline -translate-y-px" /> {a.city}</>}</p>
            <div className="ag-bio">{bio.map((p, i) => <p key={i}>{p}</p>)}</div>
            <div className="ag-cta">
              <a href="#consult" className="btn btn-cta">Ask for a consultation <ArrowRight size={16} /></a>
              <a href="#join" className="btn btn-outline">Join {first}&rsquo;s team</a>
            </div>
            <ul className="ag-contact">
              {a.email && <li><a href={`mailto:${a.email}`}><Mail size={18} aria-hidden="true" />{a.email}</a></li>}
              {a.phone && <li><a href={`tel:${a.phone.replace(/[^\d+]/g, '')}`}><Phone size={18} aria-hidden="true" />{a.phone}</a></li>}
            </ul>
          </div>
          {a.photoUrl && (
            <div className="ag-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.photoUrl} alt={`${a.name}, ${a.title || 'advisor'} at NXT Financial Group`} width={720} height={720} fetchPriority="high" />
            </div>
          )}
        </div>
      </section>

      {/* What they help with */}
      <section className="section">
        <div className="container">
          <Reveal className="mb-12 max-w-[720px]">
            <h2 className="display">What {first} can help you with.</h2>
            <p className="lead mt-5 text-ink-soft">One advisor for the decisions that protect your family and your retirement.</p>
          </Reveal>
          <Stagger as="ul" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <Item as="li" key={s.slug} className="card rounded-[24px] p-7">
                <h3 className="display-sm">{s.title}</h3>
                <p className="mt-2 text-[17px] text-ink-soft">{s.short}</p>
                <Link href={`/solutions/${s.slug}`} className="link mt-5 text-[16px]">How it works <ArrowRight size={15} /></Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* How it goes, in order */}
      <section className="section bg-stone">
        <div className="container max-w-[860px]">
          <Reveal><h2 className="display">How working with {first} goes.</h2></Reveal>
          <Stagger as="ol" className="mt-12 space-y-5">
            {STEPS(first).map((step, i) => (
              <Item as="li" key={step.title} className="flex items-start gap-5 rounded-2xl border border-rule bg-white p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-midnight text-sm font-semibold text-sunrise">{i + 1}</span>
                <div><h3 className="text-lg font-semibold text-midnight">{step.title}</h3><p className="mt-1 text-[17px] text-ink-soft">{step.desc}</p></div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Ask for a consultation */}
      <section className="section" id="consult">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
          <Reveal>
            <h2 className="display">Talk with {first}.</h2>
            <p className="lead mt-5 text-ink-soft">Send a few details and {first} will reach out to find a time that suits you. Or get in touch directly.</p>
            <ul className="ag-direct">
              {a.email && <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${a.email}`}>{a.email}</a></li>}
              {a.phone && <li><Phone size={20} aria-hidden="true" /><a href={`tel:${a.phone.replace(/[^\d+]/g, '')}`}>{a.phone}</a></li>}
              {a.city && <li><MapPin size={20} aria-hidden="true" /><span>{a.city}</span></li>}
            </ul>
          </Reveal>
          <Reveal delay={0.1}><AgentContactForm firstName={first} action={a.contactUrl} /></Reveal>
        </div>
      </section>

      {/* Join the team */}
      <section className="section ag-join on-dark" data-tone="dark" id="join">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="chip">Careers at NXT</p>
            <h2 className="display mt-5">Build a career on {first}&rsquo;s team.</h2>
            <p className="lead mt-5">Help families plan with confidence, and build a business that belongs to you. No experience is needed to start; {first} and NXT will train you.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href={a.joinUrl} className="btn btn-cta">Join {first}&rsquo;s team <ArrowRight size={16} /></a>
              <Link href="/careers" className="btn btn-outline">Why advisors choose NXT</Link>
            </div>
          </Reveal>
          <Stagger as="ul" className="space-y-4">
            {CAREER.map((c) => (
              <Item as="li" key={c.title} className="ag-reason">
                <h3>{c.title}</h3><p>{c.desc}</p>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-cream py-8">
        <div className="container"><p className="max-w-[820px] text-sm text-ink-soft">{a.name} is an independent advisor with NXT Financial Group. Products and their availability vary by state and by insurance company.</p></div>
      </section>
    </>
  )
}
