import Image from 'next/image'
import { allCarriers, whiteLogos } from '@/lib/carriers'

/** Two rows of carrier marks drifting in opposite directions. They pause when pointed at. */
export default function CarrierStream() {
  const marks = allCarriers.filter((c) => c.logo).slice(0, 28)
  const rows = [marks.filter((_, n) => n % 2 === 0), marks.filter((_, n) => n % 2 === 1)]
  return (
    <div className="ag-stream">
      {rows.map((row, r) => (
        <div key={r} className="ag-stream-row" data-back={r === 1 || undefined}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {row.map((c) => (
                <li key={c.slug}><Image src={c.logo as string} alt={copy === 0 ? c.name : ''} width={180} height={64} className={`h-auto max-h-[46px] w-auto max-w-[128px] object-contain${whiteLogos.has(c.slug) ? ' invert' : ''}`} unoptimized /></li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  )
}
