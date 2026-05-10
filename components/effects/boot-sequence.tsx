'use client'

import { useEffect, useState } from 'react'
import { bootLines } from '@/lib/data/boot'
import { useAchievement } from './achievement-toast'

export function BootSequence() {
  const [hidden, setHidden] = useState(false)
  const { fire } = useAchievement()

  useEffect(() => {
    if (hidden) return
    const fallback = setTimeout(() => setHidden(true), 6000)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') setHidden(true)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(fallback)
      document.removeEventListener('keydown', onKey)
    }
  }, [hidden])

  useEffect(() => {
    if (!hidden) return
    const t = setTimeout(() => fire('SYSTEM ONLINE'), 600)
    return () => clearTimeout(t)
  }, [hidden, fire])

  return (
    <div className={`boot${hidden ? ' hidden' : ''}`} aria-hidden={hidden}>
      <div className="console">
        {bootLines.map((line, i) => (
          <div key={i}>
            {line.map((seg, j) =>
              seg.cls === 'b' ? (
                <b key={j}>{seg.text}</b>
              ) : seg.cls === 'ok' ? (
                <span key={j} className="ok">{seg.text}</span>
              ) : seg.cls === 'warn' ? (
                <span key={j} className="warn">{seg.text}</span>
              ) : (
                <span key={j}>{seg.text}</span>
              )
            )}
          </div>
        ))}
        <div className="blink">&nbsp;</div>
      </div>
      <button
        type="button"
        className="start"
        onClick={() => setHidden(true)}
        aria-label="Start"
      >
        ▶ PRESS START
      </button>
    </div>
  )
}
