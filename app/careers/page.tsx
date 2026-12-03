import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { Reveal, Stagger, Item } from '@/components/motion'
import Reasons from '@/components/careers/Reasons'
import Hybrid from '@/components/careers/Hybrid'
import EarnHub from '@/components/careers/EarnHub'
import { REASONS, MODELS, STREAMS, FINE_PRINT } from '@/lib/why-nxt'

export const metadata: Metadata = {
  title: 'Careers — Join Our IMO',
  description:
    'Join NXT Financial Group, a growing Independent Marketing Organization (IMO). Explore careers in financial services — competitive commissions, 70+ carrier appointments, training and support.',
}

const POSITIONS = [
  { title: 'Financial Associate', location: 'Remote — All States', type: 'Full-time', dept: 'Field Sales' },
  { title: 'Senior Financial Associate', location: 'Malden, MA / Remote', type: 'Full-time', dept: 'Field Sales' },
  { title: 'Financial Director', location: 'Remote — All States', type: 'Full-time', dept: 'Field Leadership' },
  { title: 'Senior Financial Director', location: 'Remote — All States', type: 'Full-time', dept: 'Field Leadership' },
  { title: 'Commission Planning Analyst', location: 'Malden, MA / Remote', type: 'Full-time', dept: 'Finance & Operations' },
  { title: 'Director of Compliance & Licensing', location: 'Malden, MA', type: 'Full-time', dept: 'Compliance' },
  { title: 'Carrier Relations Manager', location: 'Malden, MA / Remote', type: 'Full-time', dept: 'Business Development' },
  { title: 'Head of Recruiting & Agent Development', location: 'Remote — All States', type: 'Full-time', dept: 'Talent & Growth' },
  { title: 'Marketing & Brand Strategist', location: 'Remote — All States', type: 'Full-time', dept: 'Marketing' },
  { title: 'Operations & New Business Coordinator', location: 'Malden, MA', type: 'Full-time', dept: 'Finance & Operations' },
] as const

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career in financial services."
        intro="Join a growing team of independent financial professionals. We provide training, carrier access and back-office support so you can focus on helping clients."
        image="/media/team.jpg"
      />

      {/* The NXT hybrid: four models, the best of each */}
      <section className="section">
        <div className="container">
          <Reveal className="mx-auto mb-12 max-w-[820px] text-center">
            <p className="label-sm mb-5">The NXT hybrid</p>
            <h2 className="display">Four real models. NXT takes the best of each.</h2>
            <p className="lead mx-auto mt-5 max-w-[640px] text-ink-soft">Each way of working in financial services has real strengths and real limits. NXT keeps the strengths and leaves the limits behind.</p>
          </Reveal>
          <Hybrid models={MODELS} />
        </div>
      </section>

      {/* One platform, five ways to earn */}
      <section className="section bg-midnight on-dark" data-tone="dark">
        <div className="container">
          <Reveal className="mx-auto mb-10 max-w-[820px] text-center">
            <p className="label-sm mb-5">How the business works</p>
            <h2 className="display">One platform, five ways to earn.</h2>
          </Reveal>
          <EarnHub streams={STREAMS} />
          <p className="we-fine mt-10">{FINE_PRINT}</p>
        </div>
      </section>

      {/* Twelve reasons */}
      <section className="section bg-stone" id="reasons">
        <div className="container">
          <Reveal className="mb-12 max-w-[760px]">
            <p className="label-sm mb-5">The case for NXT</p>
            <h2 className="display">Twelve reasons to build with NXT.</h2>
          </Reveal>

          <Reasons reasons={REASONS} />

          {/* The NXT Promise */}
          <Reveal className="mt-14">
            <div className="rounded-[24px] bg-navy p-8 text-center md:p-12">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold">The NXT Promise</p>
              <p className="mx-auto mt-4 max-w-[640px] font-display text-2xl font-semibold leading-snug text-white md:text-3xl">
                Build a career worth having. Own a business worth keeping. Leave a legacy worth passing down.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section">
        <div className="container">
          <Reveal className="mb-12 max-w-[640px]">
            <p className="label-sm mb-5">Open positions</p>
            <h2 className="display">Current openings across the team.</h2>
          </Reveal>

          <Stagger as="ul" className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {POSITIONS.map((pos) => (
              <Item
                as="li"
                key={`${pos.title}-${pos.location}`}
                className="card flex flex-col justify-between rounded-[24px] p-8"
              >
                <div>
                  <span className="inline-block rounded-full bg-navy/8 px-3 py-1 text-[13px] font-semibold uppercase tracking-wider text-navy">{pos.dept}</span>
                  <h3 className="display-sm mt-3">{pos.title}</h3>
                  <p className="mt-2 text-[17px] text-ink-soft">
                    {pos.location} &middot; {pos.type}
                  </p>
                </div>
                <Link
                  href="/get-started"
                  className="btn btn-primary mt-6 w-fit"
                >
                  Apply now <ArrowRight size={16} />
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-stone">
        <div className="container max-w-[720px] text-center">
          <Reveal>
            <h2 className="display">Don&rsquo;t see your role?</h2>
            <p className="lead mt-5 text-ink-soft">
              We&rsquo;re always looking for talented people who share our
              commitment to helping clients plan with confidence. Reach out and
              tell us about yourself.
            </p>
            <Link href="/contact" className="btn btn-primary mt-9 inline-flex">
              Get in touch <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
