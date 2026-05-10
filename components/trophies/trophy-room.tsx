import { trophies } from '@/lib/data/trophies'
import { SectionHeader } from '@/components/ui/section-header'
import { TrophyCard } from './trophy-card'

export function TrophyRoom() {
  return (
    <section id="trophies">
      <SectionHeader
        eyebrow="// 05 — trophy room · featured builds"
        title="Boss Battles"
      />
      <div className="trophies">
        {trophies.map((t) => (
          <TrophyCard key={t.id} trophy={t} />
        ))}
      </div>
    </section>
  )
}
