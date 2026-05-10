'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useAchievement } from '@/components/effects/achievement-toast'

const COLS = 20
const ROWS = 16
const CELL = 30

type Vec = { x: number; y: number }

const KEY_MAP: Record<string, Vec> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
  W: { x: 0, y: -1 },
  S: { x: 0, y: 1 },
  A: { x: -1, y: 0 },
  D: { x: 1, y: 0 },
}

function pad(n: number) {
  return String(n).padStart(4, '0')
}

type Props = {
  onScore: (score: number) => void
  onHi: (hi: number) => void
}

export function SnakeGame({ onScore, onHi }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { fire } = useAchievement()

  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [hi, setHi] = useState(0)
  const [overlay, setOverlay] = useState<{
    visible: boolean
    title: string
    body: string
    button: string
  }>({
    visible: true,
    title: 'BUG HUNTER',
    body: "Eat the bugs · don't crash into your own tail · arrow keys / WASD / on-screen pad",
    button: '▶ START',
  })

  // Game state lives in refs so the rAF loop sees latest values without re-creating the loop.
  const snakeRef = useRef<Vec[]>([])
  const dirRef = useRef<Vec>({ x: 1, y: 0 })
  const nextDirRef = useRef<Vec>({ x: 1, y: 0 })
  const foodRef = useRef<Vec>({ x: 5, y: 5 })
  const aliveRef = useRef(false)
  const tickMsRef = useRef(140)
  const lastRef = useRef(0)
  const rafRef = useRef(0)
  const scoreRef = useRef(0)
  const hiRef = useRef(0)

  // Notify parent of score / hi changes
  useEffect(() => onScore(score), [score, onScore])
  useEffect(() => onHi(hi), [hi, onHi])

  const placeFood = useCallback(() => {
    while (true) {
      const f = {
        x: Math.floor(Math.random() * COLS),
        y: Math.floor(Math.random() * ROWS),
      }
      if (!snakeRef.current.some((s) => s.x === f.x && s.y === f.y)) {
        foodRef.current = f
        return
      }
    }
  }, [])

  /** Reset only mutable refs; safe to call in a mount effect. */
  const initRefs = useCallback(() => {
    snakeRef.current = [
      { x: 10, y: 8 },
      { x: 9, y: 8 },
      { x: 8, y: 8 },
    ]
    dirRef.current = { x: 1, y: 0 }
    nextDirRef.current = dirRef.current
    scoreRef.current = 0
    tickMsRef.current = 140
    aliveRef.current = true
    placeFood()
  }, [placeFood])

  /** Full reset incl. visible state. Call from event handlers only. */
  const reset = useCallback(() => {
    initRefs()
    setScore(0)
    setLevel(1)
  }, [initRefs])

  const draw = useCallback(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#020410'
    ctx.fillRect(0, 0, cv.width, cv.height)
    ctx.strokeStyle = 'rgba(36,48,103,.3)'
    ctx.lineWidth = 1
    for (let x = 0; x <= COLS; x++) {
      ctx.beginPath()
      ctx.moveTo(x * CELL, 0)
      ctx.lineTo(x * CELL, cv.height)
      ctx.stroke()
    }
    for (let y = 0; y <= ROWS; y++) {
      ctx.beginPath()
      ctx.moveTo(0, y * CELL)
      ctx.lineTo(cv.width, y * CELL)
      ctx.stroke()
    }

    const food = foodRef.current
    const fx = food.x * CELL
    const fy = food.y * CELL
    ctx.fillStyle = '#ff3df0'
    ctx.shadowColor = '#ff3df0'
    ctx.shadowBlur = 18
    ctx.beginPath()
    ctx.arc(fx + CELL / 2, fy + CELL / 2, CELL * 0.32, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.arc(fx + CELL * 0.4, fy + CELL * 0.45, 2, 0, Math.PI * 2)
    ctx.arc(fx + CELL * 0.6, fy + CELL * 0.45, 2, 0, Math.PI * 2)
    ctx.fill()

    snakeRef.current.forEach((s, i) => {
      const t = i / snakeRef.current.length
      const r = Math.round(0 + (124 - 0) * t)
      const g = Math.round(240 + (255 - 240) * t)
      const b = Math.round(255 + (163 - 255) * t)
      ctx.fillStyle = `rgb(${r},${g},${b})`
      ctx.shadowColor = i === 0 ? '#00f0ff' : 'transparent'
      ctx.shadowBlur = i === 0 ? 14 : 0
      const segPad = i === 0 ? 2 : 4
      ctx.fillRect(
        s.x * CELL + segPad,
        s.y * CELL + segPad,
        CELL - segPad * 2,
        CELL - segPad * 2
      )
    })
    ctx.shadowBlur = 0
  }, [])

  const step = useCallback(() => {
    if (!aliveRef.current) return
    dirRef.current = nextDirRef.current
    const head = {
      x: snakeRef.current[0].x + dirRef.current.x,
      y: snakeRef.current[0].y + dirRef.current.y,
    }
    if (
      head.x < 0 ||
      head.x >= COLS ||
      head.y < 0 ||
      head.y >= ROWS ||
      snakeRef.current.some((s) => s.x === head.x && s.y === head.y)
    ) {
      aliveRef.current = false
      const finalScore = scoreRef.current
      const finalHi = hiRef.current
      if (finalScore > finalHi) {
        hiRef.current = finalScore
        setHi(finalScore)
        try { localStorage.setItem('jakir_hi', String(finalScore)) } catch { /* ignore */ }
        fire('NEW HI-SCORE!')
      }
      setOverlay({
        visible: true,
        title: 'GAME OVER',
        body: `Score ${pad(finalScore)} · Hi ${pad(Math.max(finalHi, finalScore))}`,
        button: '▶ TRY AGAIN',
      })
      return
    }
    snakeRef.current.unshift(head)
    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      const next = scoreRef.current + 10
      scoreRef.current = next
      setScore(next)
      if (next % 50 === 0) {
        setLevel((l) => l + 1)
        tickMsRef.current = Math.max(60, tickMsRef.current - 12)
      }
      placeFood()
    } else {
      snakeRef.current.pop()
    }
  }, [fire, placeFood])

  const tickRef = useRef<(t: number) => void>(() => undefined)

  useEffect(() => {
    tickRef.current = (t: number) => {
      if (!lastRef.current) lastRef.current = t
      if (t - lastRef.current >= tickMsRef.current) {
        step()
        lastRef.current = t
      }
      draw()
      rafRef.current = requestAnimationFrame(tickRef.current)
    }
  }, [draw, step])

  const startGame = useCallback(() => {
    reset()
    setOverlay((o) => ({ ...o, visible: false }))
    cancelAnimationFrame(rafRef.current)
    lastRef.current = 0
    rafRef.current = requestAnimationFrame(tickRef.current)
  }, [reset])

  // Mount: draw idle state, bind keyboard, hydrate hi-score from localStorage.
  useEffect(() => {
    initRefs()
    draw()
    try {
      const stored = Number(localStorage.getItem('jakir_hi') ?? '0')
      if (!Number.isNaN(stored) && stored > 0) {
        hiRef.current = stored
        // Hydrating from localStorage requires setState in mount effect.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHi(stored)
      }
    } catch {
      /* ignore */
    }
    const onKey = (e: KeyboardEvent) => {
      const v = KEY_MAP[e.key]
      if (!v) return
      if (v.x !== -dirRef.current.x || v.y !== -dirRef.current.y) {
        nextDirRef.current = v
        e.preventDefault()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      cancelAnimationFrame(rafRef.current)
    }
  }, [draw, initRefs])

  const press = (d: 'U' | 'D' | 'L' | 'R') => {
    const map: Record<string, Vec> = {
      U: { x: 0, y: -1 },
      D: { x: 0, y: 1 },
      L: { x: -1, y: 0 },
      R: { x: 1, y: 0 },
    }
    const v = map[d]
    if (v.x !== -dirRef.current.x || v.y !== -dirRef.current.y) {
      nextDirRef.current = v
    }
  }

  return (
    <div className="cabinet">
      <div className="screen">
        <canvas ref={canvasRef} width={COLS * CELL} height={ROWS * CELL} />
        <div className="crt" />
        <div className={`overlay${overlay.visible ? '' : ' hidden'}`}>
          <h4>{overlay.title}</h4>
          <p>{overlay.body}</p>
          <button type="button" onClick={startGame}>
            {overlay.button}
          </button>
        </div>
      </div>
      <div className="scoreboard">
        <div>SCORE <b>{pad(score)}</b></div>
        <div className="c">LV <b>{pad(level).slice(-2)}</b></div>
        <div className="g">HI <b>{pad(hi)}</b></div>
      </div>
      <div className="controls">
        <button type="button" className="u" aria-label="Up"    onClick={() => press('U')}>▲</button>
        <button type="button" className="l" aria-label="Left"  onClick={() => press('L')}>◀</button>
        <button type="button" className="r" aria-label="Right" onClick={() => press('R')}>▶</button>
        <button type="button" className="d" aria-label="Down"  onClick={() => press('D')}>▼</button>
      </div>
    </div>
  )
}
