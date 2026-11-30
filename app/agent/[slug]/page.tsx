import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { Reveal, Stagger, Item } from '@/components/motion'
import ScrollWords from '@/components/ScrollWords'
import AgentContactForm from '@/components/AgentContactForm'
import AgentHero from '@/components/agent/AgentHero'
import AgentExplorer from '@/components/agent/AgentExplorer'
import AgentSteps from '@/components/agent/AgentSteps'
import AgentDock from '@/components/agent/AgentDock'
import CarrierStream from '@/components/agent/CarrierStream'
import SocialLinks from '@/components/agent/SocialLinks'
import { getAgentPage } from '@/lib/agent-page'

// One page per advisor: nxtfinancialgroup.com/agent/<name>. The layout and words are the same for
// everyone; only the name, photo, bio and contact details change, and those come approved from the back office.

export const dynamic = 'force-dynamic'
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

  return (
    <>
      <AgentHero a={a} />

      {/* What they help with: pick a subject */}
      <section className="section" id="help">
        <div className="container">
          <Reveal className="mb-12 max-w-[720px]">
            <h2 className="display">What {first} can help you with.</h2>
            <p className="lead mt-5 text-ink-soft">Pick a subject to see what it covers and who it suits.</p>
          </Reveal>
          <Reveal delay={0.1}><AgentExplorer firstName={first} /></Reveal>
        </div>
      </section>

      {/* Independent: many carriers */}
      <section className="ag-indep">
        <div className="container">
          <ScrollWords as="h2" className="ag-indep-line" text={`${first} does not work for one insurance company. NXT is independent, so ${first} compares many of them and shows you what fits.`} />
        </div>
        <CarrierStream />
      </section>

      {/* How it goes, in order */}
      <section className="section bg-stone">
        <div className="container max-w-[860px]">
          <Reveal><h2 className="display">How working with {first} goes.</h2></Reveal>
          <AgentSteps steps={STEPS(first)} />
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
            <SocialLinks socials={a.socials} name={first} tone="light" className="mt-7" />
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

      <AgentDock a={a} />

      <section className="bg-cream py-8">
        <div className="container"><p className="max-w-[820px] text-sm text-ink-soft">{a.name} is an independent advisor with NXT Financial Group. Products and their availability vary by state and by insurance company.</p></div>
      </section>
    </>
  )
}
