export type NavItem = {
  href: string
  label: string
  mobileLabel: string
}

export const navItems: NavItem[] = [
  { href: '#hero',     label: '/start',    mobileLabel: '▶ START' },
  { href: '#about',    label: '/about',    mobileLabel: '◆ ABOUT' },
  { href: '#skills',   label: '/skills',   mobileLabel: '✦ SKILLS' },
  { href: '#quests',   label: '/quests',   mobileLabel: '★ QUESTS' },
  { href: '#trophies', label: '/trophies', mobileLabel: '♛ TROPHIES' },
  { href: '#arcade',   label: '/arcade',   mobileLabel: '🕹 ARCADE' },
  { href: '#comms',    label: '/comms',    mobileLabel: '✉ COMMS' },
]
