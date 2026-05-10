import type { Quest } from '@/lib/data/quests'

export function QuestCard({ quest }: { quest: Quest }) {
  return (
    <article className={`quest${quest.live ? ' live' : ''}`}>
      <div className="qtitle">
        <h3>{quest.title}</h3>
        {quest.badge ? <span className="qbadge">{quest.badge}</span> : null}
      </div>
      <div className="qmeta">
        <b>{quest.role}</b>
        <span className="mono">{quest.meta}</span>
      </div>
      <div className="qbody">
        <ul>
          {quest.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="qstack">
        {quest.stack.map((s) => (
          <span key={s} className="tag">{s}</span>
        ))}
      </div>
    </article>
  )
}
