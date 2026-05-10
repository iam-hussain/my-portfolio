export type StatPill = {
  label: string
  value: string
  variant?: 'cyan' | 'green' | 'amber' | 'pink'
}

export const playerCard = {
  initials: 'JH',
  name: 'JAKIR HUSSAIN',
  className: 'CLASS · AI Platform Engineer / LV 08',
  stats: [
    { label: 'STR · Backend',      value: '96', variant: 'cyan'  },
    { label: 'INT · AI/LLM',       value: '94', variant: 'green' },
    { label: 'DEX · Frontend',     value: '88', variant: 'amber' },
    { label: 'WIS · Architecture', value: '92', variant: 'pink'  },
  ] satisfies StatPill[],
  counters: [
    { label: 'Years building',     value: '8+'  },
    { label: 'Shipped platforms',  value: '15+' },
    { label: 'Tech stack size',    value: '40+' },
    { label: 'Engineering roles',  value: '05'  },
  ],
  achievements: [
    '+27% engagement · The New Yorker',
    '−40% release cycles · Emirates NBD',
    '50K+ students served · Manipal',
  ],
}

export const hudStats = {
  level: '08',
  hpPercent: 96,
  expPercent: 74,
}

export const heroStrip = [
  { value: '08+', label: 'YEARS BUILDING',    variant: 'cyan'  },
  { value: '15+', label: 'PLATFORMS SHIPPED', variant: 'green' },
  { value: '40+', label: 'TECH MASTERED',     variant: 'amber' },
  { value: '3',   label: 'AI PLATFORMS LIVE', variant: 'pink'  },
] satisfies { value: string; label: string; variant: 'cyan' | 'green' | 'amber' | 'pink' }[]
