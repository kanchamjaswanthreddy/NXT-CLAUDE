// The case for building a business with NXT, from the Business Opportunity Meeting deck
// (slides 15, 16 and 23). One place for the words, so the Careers page sections stay in step.

export interface Reason { title: string; desc: string; proof: string; photo: string; focus?: string }

/**
 * Twelve reasons to build with NXT (deck slide 23). `photo` is a name under /media.
 * Four photographs are from Unsplash (free licence, no credit required), kept here for the record:
 *   handshake     unsplash.com/photos/9h8Nhj8fy_E
 *   unity         unsplash.com/photos/Y5bvRlcCx8k
 *   learning      unsplash.com/photos/AHfRjkk8QcE
 *   ground-floor  unsplash.com/photos/0DzlPvWFpgY
 */
export const REASONS: Reason[] = [
  { title: 'Own your book of business', desc: 'Your clients, your relationships, your asset. Everything you build belongs to you, not to a captive contract.', proof: 'Your clients stay yours', photo: 'family-advisor' },
  { title: 'Ownership opportunities', desc: 'Leaders who qualify can hold a real ownership stake in the company they help grow, with dividends for Senior Financial Directors and above.', proof: 'For leaders who qualify', photo: 'handshake', focus: '50% 40%' },
  { title: 'Contracts up to 120% with bonus up to 130%', desc: 'Start at 75% and climb. Personal contracts reach 120%, and bonus takes the top rate to 130%.', proof: '75% to 120%, bonus to 130%', photo: 'advisors' },
  { title: '8 generations of overrides up to 30%', desc: 'When you build a team you earn on its sales, up to eight generations deep and 30% in total.', proof: '8 generations, 30% total', photo: 'team' },
  { title: 'Renewal income that keeps coming', desc: 'Policies renew every year. Trail income starts in month 13 and keeps arriving while you serve new families.', proof: 'Renewals from month 13', photo: 'retirement' },
  { title: '4+ income streams per client', desc: 'Life, health, wealth, Medicare and legacy planning. One relationship can be served, and paid, in several ways.', proof: 'Life, health, wealth, Medicare, legacy', photo: 'health' },
  { title: 'Legacy and transfer rights', desc: 'Build something you can pass on. If you retire, become disabled or pass away, your agency can keep paying you or the loved ones you choose.', proof: 'An agency you can pass on', photo: 'family', focus: '50% 62%' },
  { title: '100% virtual, no desk fees', desc: 'Work from anywhere. No office to rent, no desk fees and no commute. Your office is wherever you are.', proof: '$0 desk fees', photo: 'professional' },
  { title: 'Profit sharing opportunities', desc: 'As the company grows, leaders who qualify share in the result of what they helped build.', proof: 'For leaders who qualify', photo: 'unity', focus: '50% 62%' },
  { title: '70+ top-rated carriers', desc: 'A captive agent can offer one company. You shop more than 70 carriers for every client, on one platform.', proof: '70+ carriers, one platform', photo: 'knot' },
  { title: 'NXT University training 24/7', desc: 'Licensing prep, product training, sales skills and leadership development, on demand whenever you need it.', proof: 'On demand, day or night', photo: 'learning', focus: '50% 18%' },
  { title: 'Ground-floor opportunities', desc: 'NXT is building state by state. The people who start now help shape what the company becomes.', proof: 'Building state by state', photo: 'ground-floor', focus: '50% 25%' },
]

export interface Model { name: string; kept: string; left: string; photo: string }

/** Four real models, and what NXT keeps from each (deck slide 15). */
export const MODELS: Model[] = [
  { name: 'Captive career companies', kept: 'Strong training, support and brand', left: 'One product shelf, no ownership', photo: 'atrium' },
  { name: 'Independent brokerages', kept: 'Many carriers, own your clients', left: 'Working alone, no system', photo: 'professional' },
  { name: 'Team-building organizations', kept: 'Overrides and national expansion', left: 'Top-heavy pay, uneven training', photo: 'team-meeting' },
  { name: 'Banks and wirehouses', kept: 'Credibility and investment platforms', left: 'Salary caps, quotas, no equity', photo: 'advisors' },
]

export interface Stream { name: string; line: string; more: string; photo: string }

/** One platform, five ways to earn (deck slide 16). The last one is ownership. */
export const STREAMS: Stream[] = [
  { name: 'Personal sales', line: 'Commission on every policy', more: 'Paid weekly, on contracts from 75% to 120%.', photo: 'health' },
  { name: 'Team overrides', line: 'Earn on your team’s sales', more: 'Up to eight generations deep, 30% in total.', photo: 'team' },
  { name: 'Renewals', line: 'Trail income from month 13', more: 'Policies that stay in force keep paying, year after year.', photo: 'retirement' },
  { name: 'Volume bonus', line: 'Rewards for total production', more: 'The more your agency places, the more the bonus adds.', photo: 'advisors' },
  { name: 'Ownership', line: 'Dividends for qualifying leaders', more: 'For Senior Financial Directors and above.', photo: 'atrium' },
]

export const FINE_PRINT =
  'Bonus, profit sharing and ownership programs have qualification rules. Equity and ownership programs are subject to board approval and written agreements, and are not an offer of securities. Compensation varies by carrier, product and contract. Nothing here is a promise or guarantee of earnings.'
