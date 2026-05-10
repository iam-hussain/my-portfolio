'use client'

import { playerCard } from '@/lib/data/player'
import { useTilt } from '@/lib/hooks/use-tilt'

const variantClass: Record<string, string> = {
  cyan: '',
  green: 'b2',
  amber: 'b3',
  pink: 'b4',
}

export function PlayerCard() {
  const ref = useTilt<HTMLElement>({ max: 6 })
  return (
    <aside className="player-card" ref={ref}>
      <div className="pc-head">
        <div className="pc-avatar">{playerCard.initials}</div>
        <div>
          <div className="pc-name">{playerCard.name}</div>
          <div className="pc-class">{playerCard.className}</div>
        </div>
      </div>
      <div className="stats">
        {playerCard.stats.map((s) => (
          <div key={s.label} className="stat-pill">
            <label>{s.label}</label>
            <b className={variantClass[s.variant ?? 'cyan']}>{s.value}</b>
          </div>
        ))}
      </div>
      {playerCard.counters.map((c) => (
        <div key={c.label} className="pc-row">
          <span>{c.label}</span>
          <span>{c.value}</span>
        </div>
      ))}
      <div className="achv">
        {playerCard.achievements.map((text) => (
          <span key={text} className="a">{text}</span>
        ))}
      </div>
    </aside>
  )
}
