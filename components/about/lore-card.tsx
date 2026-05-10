import { aboutLore, aboutTraits } from '@/lib/data/about'

export function LoreCard() {
  return (
    <div className="lore">
      {aboutLore.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
      <div className="traits">
        {aboutTraits.map((t) => (
          <div key={t.label} className="t">
            <div className="n">{t.label}</div>
            <div className={`v ${t.variant}`}>{t.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
