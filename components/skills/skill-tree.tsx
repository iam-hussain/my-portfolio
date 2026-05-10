'use client'

import { useEffect, useRef, useState } from 'react'
import { skillCategoryColors, skillLegend, skillNodes } from '@/lib/data/skill-tree'
import { SectionHeader } from '@/components/ui/section-header'

export function SkillTree() {
  const treeRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = treeRef.current
    if (!el) return
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const positions: Record<string, { x: number; y: number }> = {}
  for (const n of skillNodes) {
    positions[n.id] = { x: n.x * size.w, y: n.y * size.h }
  }
  const core = positions.core ?? { x: 0, y: 0 }

  return (
    <section id="skills">
      <SectionHeader
        eyebrow="// 03 — skill tree · branches unlocked"
        title="Abilities"
      />
      <div className="tree-wrap">
        <div className="tree" ref={treeRef}>
          <svg viewBox={`0 0 ${size.w} ${size.h}`} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <radialGradient id="skill-tree-core-glow">
                <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            {size.w > 0 &&
              skillNodes.map((n) => {
                if (!n.from) return null
                const a = positions[n.from]
                const b = positions[n.id]
                if (!a || !b) return null
                return (
                  <line
                    key={n.id}
                    className="tree-line"
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={skillCategoryColors[n.cls]}
                    strokeOpacity={0.35}
                    strokeWidth={1.3}
                    strokeDasharray="4 4"
                  />
                )
              })}
            {size.w > 0 && (
              <circle
                cx={core.x}
                cy={core.y}
                r={80}
                fill="url(#skill-tree-core-glow)"
              />
            )}
          </svg>

          {skillNodes.map((n) => (
            <div
              key={n.id}
              className={`node ${n.cls}`}
              style={{
                left: `${n.x * 100}%`,
                top: `${n.y * 100}%`,
              }}
            >
              <div className="b">{n.label}</div>
            </div>
          ))}
        </div>

        <div className="legend">
          {skillLegend.map((item) => (
            <div key={item.label} className="l">
              <span className="sw" style={{ background: item.color }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
