import type { CSSProperties } from 'react'
import { siFacebook, siInstagram, siTiktok, siX } from 'simple-icons'
import type { AgentSocials } from '@/lib/agent-page'

const NETWORKS = [
  { key: 'facebook', label: 'Facebook', icon: siFacebook },
  { key: 'instagram', label: 'Instagram', icon: siInstagram },
  { key: 'x', label: 'X', icon: siX },
  { key: 'tiktok', label: 'TikTok', icon: siTiktok },
] as const

/**
 * Round buttons for the advisor's social profiles. Only the networks the advisor has added are drawn;
 * with none, nothing is drawn at all. Each button takes its network's own colour when pointed at.
 */
export default function SocialLinks({ socials, name, tone = 'dark', className = '' }: { socials: AgentSocials; name: string; tone?: 'dark' | 'light'; className?: string }) {
  const shown = NETWORKS.filter((n) => socials[n.key])
  if (shown.length === 0) return null
  return (
    <ul className={`ag-social ${className}`} data-tone={tone} aria-label={`${name} on social media`}>
      {shown.map((n) => {
        const black = n.icon.hex === '000000'
        return (
          <li key={n.key}>
            <a href={socials[n.key]} target="_blank" rel="noopener noreferrer me" aria-label={`${name} on ${n.label}`} title={n.label}
              style={{ '--brand': black ? (tone === 'dark' ? '#ffffff' : '#000000') : `#${n.icon.hex}`, '--on-brand': black && tone === 'dark' ? '#000000' : '#ffffff' } as CSSProperties}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d={n.icon.path} /></svg>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
