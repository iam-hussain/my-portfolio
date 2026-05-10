import { AboutSection } from '@/components/about/about-section'
import { ArcadeSection } from '@/components/arcade/arcade-section'
import { CommsSection } from '@/components/comms/comms-section'
import { AchievementProvider } from '@/components/effects/achievement-toast'
import { BackgroundFx } from '@/components/effects/background-fx'
import { BootSequence } from '@/components/effects/boot-sequence'
import { CursorTrail } from '@/components/effects/cursor-trail'
import { SectionAchievements } from '@/components/effects/section-achievements'
import { HeroSection } from '@/components/hero/hero-section'
import { StatStrip } from '@/components/hero/stat-strip'
import { Hud } from '@/components/layout/hud'
import { SiteFooter } from '@/components/layout/site-footer'
import { QuestLog } from '@/components/quests/quest-log'
import { SkillTree } from '@/components/skills/skill-tree'
import { TrophyRoom } from '@/components/trophies/trophy-room'

export default function Home() {
  return (
    <AchievementProvider>
      <BackgroundFx />
      <CursorTrail />
      <BootSequence />
      <SectionAchievements />
      <Hud />
      <main className="wrap">
        <HeroSection />
        <StatStrip />
        <AboutSection />
        <SkillTree />
        <QuestLog />
        <TrophyRoom />
        <ArcadeSection />
        <CommsSection />
      </main>
      <SiteFooter />
    </AchievementProvider>
  )
}
