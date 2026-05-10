import { aboutTerminal } from '@/lib/data/about'
import { SectionHeader } from '@/components/ui/section-header'
import { Terminal } from '@/components/ui/terminal'
import { LoreCard } from './lore-card'

export function AboutSection() {
  return (
    <section id="about">
      <SectionHeader eyebrow="// 02 — origin story" title="About the Engineer" />
      <div className="about">
        <LoreCard />
        <Terminal title={aboutTerminal.title} rows={aboutTerminal.rows} decorative />
      </div>
    </section>
  )
}
