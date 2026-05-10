'use client'

import { useEffect } from 'react'
import { useAchievement } from './achievement-toast'

const ACHIEVEMENTS: Record<string, string> = {
  about:    'LORE READ · 25%',
  skills:   'TREE EXPLORED · 50%',
  quests:   'QUEST LOG OPEN · 65%',
  trophies: 'TROPHY ROOM · 80%',
  arcade:   'BONUS LEVEL · 90%',
  comms:    'CHANNEL OPEN · 100%',
}

export function SectionAchievements() {
  const { fire } = useAchievement()

  useEffect(() => {
    const seen = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !seen.has(e.target.id)) {
            seen.add(e.target.id)
            const text = ACHIEVEMENTS[e.target.id]
            if (text) fire(text)
          }
        }
      },
      { threshold: 0.4 }
    )
    Object.keys(ACHIEVEMENTS).forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [fire])

  return null
}
