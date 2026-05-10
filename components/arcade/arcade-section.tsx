'use client'

import { useState } from 'react'
import { SectionHeader } from '@/components/ui/section-header'
import { Leaderboard } from './leaderboard'
import { SnakeGame } from './snake-game'

export function ArcadeSection() {
  const [score, setScore] = useState(0)
  const [hi, setHi] = useState(0)

  return (
    <section id="arcade">
      <SectionHeader
        eyebrow="// 06 — bonus level · take a break"
        title="Mini Arcade"
      />
      <div className="arcade-cabinet">
        <SnakeGame onScore={setScore} onHi={setHi} />
        <div className="arcade-info">
          <h3>🐛 Bug Hunter — Snake, Reskinned</h3>
          <p>
            A little something I built into the page. Steer the agent, eat the bugs,
            level up. Every 5 bugs the runtime speeds up. Good engineers ship things —
            even silly ones.
          </p>
          <Leaderboard current={score} hi={hi} />
        </div>
      </div>
    </section>
  )
}
