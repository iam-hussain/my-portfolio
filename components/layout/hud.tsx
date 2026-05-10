'use client'

import { useEffect, useState } from 'react'
import { navItems } from '@/lib/data/nav-items'
import { hudStats } from '@/lib/data/player'
import { siteConfig } from '@/src/config/site'
import { MobileNav } from './mobile-nav'

export function Hud() {
  const [activeId, setActiveId] = useState<string>('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => !!el)

    const onScroll = () => {
      const y = window.scrollY + 120
      let active = sections[0]?.id
      for (const s of sections) {
        if (s.offsetTop <= y) active = s.id
      }
      if (active) setActiveId(active)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className="hud">
        <div className="hud-inner">
          <div className="logo">
            <span className="led" />
            JAKIR.EXE
          </div>
          <div className="stat">
            <label>LV</label>
            <b>{hudStats.level}</b>
          </div>
          <div className="stat">
            <label>HP</label>
            <div className="bar">
              <i style={{ width: `${hudStats.hpPercent}%` }} />
            </div>
          </div>
          <div className="stat">
            <label>EXP</label>
            <div className="bar">
              <i style={{ width: `${hudStats.expPercent}%` }} />
            </div>
          </div>
          <nav className="nav" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeId === item.href.slice(1) ? 'active' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="resume"
            href={siteConfig.links.resumeUrl}
            target="_blank"
            rel="noopener"
          >
            ▶ RESUME
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            ≡
          </button>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
