// An advisor's public page. The words, photo and contact details are kept in the NXT back office,
// where the advisor writes them and an admin approves them. This site only reads the approved copy.

export const CRM = (process.env.CRM_URL ?? 'https://crm.nxtfinancialgroup.com').replace(/\/$/, '')

export type AgentSocials = Partial<Record<'facebook' | 'instagram' | 'x' | 'tiktok' | 'youtube' | 'linkedin', string>>

export interface AgentPage {
  slug: string
  name: string
  firstName: string
  title: string
  city: string
  bio: string
  email: string
  phone: string
  photoUrl: string
  joinUrl: string
  contactUrl: string
  /** Only the networks the advisor has added. */
  socials: AgentSocials
}

// Belt and braces: the back office already checks these, but nothing is linked from this site unless it is an https address on the network itself.
const SOCIAL_HOSTS: Record<string, string[]> = { facebook: ['facebook.com', 'fb.com'], instagram: ['instagram.com'], x: ['x.com', 'twitter.com'], tiktok: ['tiktok.com'], youtube: ['youtube.com'], linkedin: ['linkedin.com'] }
function cleanSocials(raw: unknown): AgentSocials {
  const out: AgentSocials = {}
  if (!raw || typeof raw !== 'object') return out
  for (const key of Object.keys(SOCIAL_HOSTS) as (keyof AgentSocials)[]) {
    const v = (raw as Record<string, unknown>)[key]
    if (typeof v !== 'string') continue
    try { const u = new URL(v); if (u.protocol === 'https:' && SOCIAL_HOSTS[key].some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`))) out[key] = u.toString() } catch { /* not a link: leave it out */ }
  }
  return out
}

/** The approved page for this address, or null when there is none (not approved yet, switched off, or no such advisor). */
export async function getAgentPage(slug: string): Promise<AgentPage | null> {
  if (!/^[a-z0-9-]{2,60}$/.test(slug)) return null
  try {
    // Always asked fresh, never kept: when an admin switches a page off it must disappear at once.
    const res = await fetch(`${CRM}/api/public/agent-page/${slug}`, { cache: 'no-store' })
    if (!res.ok) return null
    const d = await res.json()
    if (!d?.name || !d?.bio) return null
    return {
      slug: d.slug, name: d.name, firstName: d.firstName || String(d.name).split(' ')[0], title: d.title || '', city: d.city || '', bio: d.bio,
      email: d.email || '', phone: d.phone || '',
      socials: cleanSocials(d.socials),
      photoUrl: d.photoPath ? `${CRM}${d.photoPath}` : '', joinUrl: `${CRM}${d.joinPath || '/join'}`, contactUrl: `${CRM}${d.contactPath}`,
    }
  } catch { return null }
}
