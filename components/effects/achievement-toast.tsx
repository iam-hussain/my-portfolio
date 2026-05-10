'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

type AchievementContextValue = {
  fire: (text: string) => void
}

const AchievementContext = createContext<AchievementContextValue | null>(null)

export function useAchievement() {
  const ctx = useContext(AchievementContext)
  if (!ctx) throw new Error('useAchievement must be used within <AchievementProvider>')
  return ctx
}

export function AchievementProvider({ children }: { children: React.ReactNode }) {
  const [text, setText] = useState('EXPLORER · 100%')
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const fire = useCallback((next: string) => {
    setText(next)
    setVisible(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), 2800)
  }, [])

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  return (
    <AchievementContext.Provider value={{ fire }}>
      {children}
      <div className={`toast${visible ? ' show' : ''}`} role="status" aria-live="polite">
        <div className="ic">★</div>
        <div>
          <div className="lab">ACHIEVEMENT UNLOCKED</div>
          <div className="txt">{text}</div>
        </div>
      </div>
    </AchievementContext.Provider>
  )
}
