import { quests } from '@/lib/data/quests'
import { SectionHeader } from '@/components/ui/section-header'
import { QuestCard } from './quest-card'

export function QuestLog() {
  return (
    <section id="quests">
      <SectionHeader
        eyebrow="// 04 — quest log · timeline"
        title="Where I've Worked"
      />
      <div className="quests">
        {quests.map((q) => (
          <QuestCard key={q.title} quest={q} />
        ))}
      </div>
    </section>
  )
}
