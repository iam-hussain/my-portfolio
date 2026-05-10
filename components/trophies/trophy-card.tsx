'use client'

import type { Trophy } from '@/lib/data/trophies'
import { useTilt } from '@/lib/hooks/use-tilt'

export function TrophyCard({ trophy }: { trophy: Trophy }) {
  const ref = useTilt<HTMLElement>({ max: 5 })
  return (
    <article className="trophy" ref={ref}>
      <div className={`badge${trophy.badgeVariant === 'pink' ? ' p' : ''}`}>
        {trophy.badge}
      </div>
      <div className="icon">{trophy.icon}</div>
      <h3>{trophy.title}</h3>
      <div className="sub">{trophy.sub}</div>
      <p>{trophy.desc}</p>
      <ul className="bullets">
        {trophy.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
      <div className="stack">
        {trophy.stack.map((s) => (
          <span key={s} className="tag">{s}</span>
        ))}
      </div>
      <div className="reward">{trophy.reward}</div>
    </article>
  )
}
