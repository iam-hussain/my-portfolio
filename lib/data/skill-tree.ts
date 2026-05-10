export type SkillNode = {
  id: string
  /** 0..1 — relative to tree box */
  x: number
  y: number
  label: string
  cls: 'core' | 't1' | 't2' | 't3' | 't4' | 't5'
  from?: string
}

export const skillNodes: SkillNode[] = [
  { id: 'core',  x: 0.50, y: 0.50, label: 'JAKIR.EXE',           cls: 'core' },

  // AI / LLM (cyan, t1) — top
  { id: 'ai',    x: 0.50, y: 0.18, label: 'AI / LLM',            cls: 't1', from: 'core' },
  { id: 'lang',  x: 0.34, y: 0.08, label: 'LangChain·LangGraph', cls: 't1', from: 'ai' },
  { id: 'mcp',   x: 0.50, y: 0.04, label: 'MCP Tools',           cls: 't1', from: 'ai' },
  { id: 'rag',   x: 0.66, y: 0.08, label: 'RAG · Vectors',       cls: 't1', from: 'ai' },
  { id: 'agent', x: 0.78, y: 0.18, label: 'Multi-Agent',         cls: 't1', from: 'ai' },

  // Backend (green, t2) — left
  { id: 'be',    x: 0.18, y: 0.42, label: 'Backend',             cls: 't2', from: 'core' },
  { id: 'node',  x: 0.05, y: 0.32, label: 'Node.js · Bun',       cls: 't2', from: 'be' },
  { id: 'ts',    x: 0.05, y: 0.50, label: 'TypeScript',          cls: 't2', from: 'be' },
  { id: 'api',   x: 0.16, y: 0.62, label: 'GraphQL · REST',      cls: 't2', from: 'be' },

  // Frontend (amber, t3) — right
  { id: 'fe',    x: 0.82, y: 0.42, label: 'Frontend',            cls: 't3', from: 'core' },
  { id: 'rct',   x: 0.95, y: 0.32, label: 'React · Next.js',     cls: 't3', from: 'fe' },
  { id: 'tw',    x: 0.95, y: 0.50, label: 'Tailwind · MUI',      cls: 't3', from: 'fe' },
  { id: 'mob',   x: 0.84, y: 0.62, label: 'React Native',        cls: 't3', from: 'fe' },

  // Data (pink, t4) — bottom-left
  { id: 'data',  x: 0.32, y: 0.82, label: 'Data',                cls: 't4', from: 'core' },
  { id: 'pg',    x: 0.16, y: 0.92, label: 'Postgres · Mongo',    cls: 't4', from: 'data' },
  { id: 'rd',    x: 0.32, y: 0.96, label: 'Redis · Elastic',     cls: 't4', from: 'data' },

  // Cloud (violet, t5) — bottom-right
  { id: 'cl',    x: 0.68, y: 0.82, label: 'Cloud / DevOps',      cls: 't5', from: 'core' },
  { id: 'aws',   x: 0.68, y: 0.96, label: 'AWS · K8s',           cls: 't5', from: 'cl' },
  { id: 'tf',    x: 0.84, y: 0.92, label: 'Terraform · CI/CD',   cls: 't5', from: 'cl' },
]

export const skillCategoryColors: Record<SkillNode['cls'], string> = {
  core: '#ffffff',
  t1: '#00f0ff',
  t2: '#7cffa3',
  t3: '#ffc24a',
  t4: '#ff3df0',
  t5: '#a972ff',
}

export const skillLegend = [
  { color: '#00f0ff', label: 'AI / LLM' },
  { color: '#7cffa3', label: 'Backend / APIs' },
  { color: '#ffc24a', label: 'Frontend / UX' },
  { color: '#ff3df0', label: 'Data / Search' },
  { color: '#a972ff', label: 'Cloud / DevOps' },
]
