import type { CSSProperties } from 'react'
import { Linkedin } from 'lucide-react'
import { siFacebook, siInstagram, siTiktok, siX, siYoutube } from 'simple-icons'
import type { AgentSocials } from '@/lib/agent-page'

// LinkedIn is not in the simple-icons set, so its mark comes from the icon set the rest of the site uses.
const NETWORKS = [
  { key: 'facebook', label: 'Facebook', hex: siFacebook.hex, path: siFacebook.path },
  { key: 'instagram', label: 'Instagram', hex: siInstagram.hex, path: siInstagram.path },
  { key: 'linkedin', label: 'LinkedIn', hex: '0A66C2', path: '' },
  { key: 'x', label: 'X', hex: siX.hex, path: siX.path },
  { key: 'youtube', label: 'YouTube', hex: siYoutube.hex, path: siYoutube.path },
  { key: 'tiktok', label: 'TikTok', hex: siTiktok.hex, path: siTiktok.path },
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
        const black = n.hex === '000000'
        return (
          <li key={n.key}>
            <a href={socials[n.key]} target="_blank" rel="noopener noreferrer me" aria-label={`${name} on ${n.label}`} title={n.label}
              style={{ '--brand': black ? (tone === 'dark' ? '#ffffff' : '#000000') : `#${n.hex}`, '--on-brand': black && tone === 'dark' ? '#000000' : '#ffffff' } as CSSProperties}>
              {n.path
                ? <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d={n.path} /></svg>
                : <Linkedin size={20} aria-hidden="true" fill="currentColor" strokeWidth={0} />}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
