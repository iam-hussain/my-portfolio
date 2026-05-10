'use client'

import { navItems } from '@/lib/data/nav-items'

type Props = {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: Props) {
  return (
    <div
      className={`mobile-nav${open ? ' open' : ''}`}
      role="dialog"
      aria-label="Navigation"
      aria-hidden={!open}
    >
      <button
        type="button"
        className="close"
        aria-label="Close menu"
        onClick={onClose}
      >
        ✕
      </button>
      {navItems.map((item) => (
        <a key={item.href} href={item.href} onClick={onClose}>
          {item.mobileLabel}
        </a>
      ))}
    </div>
  )
}
