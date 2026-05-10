'use client'

import { useEffect, useRef } from 'react'

export function CursorTrail() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return
    if (typeof window !== 'undefined' && window.matchMedia('(pointer:coarse)').matches) {
      return
    }

    let cx = 0
    let cy = 0
    let tx = 0
    let ty = 0
    let raf = 0

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('a, button, .trophy, .quest, .tree .node')) {
        cursor.classList.add('hot')
      } else {
        cursor.classList.remove('hot')
      }
    }

    const loop = () => {
      cx += (tx - cx) * 0.22
      cy += (ty - cy) * 0.22
      cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    raf = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div id="cursor" ref={cursorRef} aria-hidden="true" />
}
