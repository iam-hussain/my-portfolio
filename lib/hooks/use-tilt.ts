'use client'

import { useEffect, useRef } from 'react'

type Options = {
  /** Max rotation in degrees on each axis. */
  max?: number
  /** Lift on Y on hover (px). */
  lift?: number
}

/**
 * Adds 3D mouse-tilt + spotlight CSS variables to the returned ref's element.
 * Sets `--mx` and `--my` (0..100%) for radial spotlight backgrounds.
 */
export function useTilt<T extends HTMLElement>({ max = 6, lift = 2 }: Options = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-${lift}px)`
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }

    const onLeave = () => {
      el.style.transform = ''
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [max, lift])

  return ref
}
