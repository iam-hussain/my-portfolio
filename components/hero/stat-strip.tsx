import { heroStrip } from '@/lib/data/player'

const variantClass: Record<string, string> = {
  cyan: '',
  green: 'g',
  amber: 'a',
  pink: 'p',
}

export function StatStrip() {
  return (
    <div className="strip">
      {heroStrip.map((stat) => (
        <div key={stat.label} className="card">
          <div className={`num ${variantClass[stat.variant]}`}>{stat.value}</div>
          <div className="lbl">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
