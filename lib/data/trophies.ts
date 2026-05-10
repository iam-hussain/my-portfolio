export type Trophy = {
  id: string
  icon: string
  title: string
  sub: string
  badge: string
  badgeVariant?: 'green' | 'pink'
  desc: string
  bullets: string[]
  stack: string[]
  reward: string
}

export const trophies: Trophy[] = [
  {
    id: 'enterprise-ai-platform',
    icon: '★',
    title: 'Enterprise AI Platform',
    sub: 'Emirates NBD · Synechron',
    badge: 'EPIC',
    badgeVariant: 'green',
    desc: 'Centralized AI platform standardizing how the bank builds, deploys, and governs production LLM applications.',
    bullets: [
      'Centralized AI dev platform with multi-agent orchestration frameworks',
      'Shared AI SDKs and MCP-based tool infrastructure for enterprise integrations',
      'Enterprise guardrails: prompt safety, data masking, compliance validation',
      'Reusable agent frameworks adopted across treasury, analytics & operations',
    ],
    stack: ['LangChain', 'LangGraph', 'MCP', 'RAG', 'Node.js', 'TypeScript', 'Redis'],
    reward: '⚙ Accelerated AI adoption with standardized governance for regulated fintech.',
  },
  {
    id: 'treasury-copilot',
    icon: '⚔',
    title: 'Treasury AI Copilot',
    sub: 'Calypso Integration · Emirates NBD',
    badge: 'LEGENDARY',
    badgeVariant: 'pink',
    desc: 'Multi-agent AI assistant for real-time treasury insights with deterministic orchestration and auditable responses.',
    bullets: [
      'Multi-agent LLM system with LangGraph orchestration, retries, failure isolation',
      'RAG pipelines with vector embeddings for context-aware, sensitivity-filtered responses',
      'MCP tools for secure Calypso API invocation — treasury data retrieval & workflows',
      'Multi-LLM routing (OpenAI · Claude · LLaMA) with dynamic fallback strategies',
    ],
    stack: ['LangGraph', 'MCP', 'RAG', 'Redis', 'OpenAI', 'Claude', 'LLaMA'],
    reward: '⚙ Production AI assistant for regulated treasury operations.',
  },
  {
    id: 'new-yorker-personalization',
    icon: '☆',
    title: 'AI Personalization Engine',
    sub: 'The New Yorker · Condé Nast',
    badge: '+27% ENGAGEMENT',
    badgeVariant: 'green',
    desc: 'Full-stack AI-driven personalization platform — ML recommendations + React/Next.js dynamic rendering of editorial content.',
    bullets: [
      'ML-driven recommendation engine boosting user engagement by 27%',
      'Adaptive layouts connected to personalization APIs (server-driven UI)',
      'Kubernetes CronJobs for automated large-scale content ingestion',
      'Server-driven UI components reducing redundant layout logic by ~40%',
    ],
    stack: ['React', 'Next.js', 'GraphQL', 'Prisma', 'Kubernetes', 'Terraform', 'AWS'],
    reward: '⚙ Personalized editorial at media scale.',
  },
  {
    id: 'open-finance-platform',
    icon: '◆',
    title: 'Open Finance Platform',
    sub: 'Emirates NBD · UAE Central Bank',
    badge: '−40% RELEASE CYCLE',
    badgeVariant: 'pink',
    desc: "Backend architecture for Emirates NBD's Open Finance Platform under the UAE Central Bank “Compete & Comply” framework.",
    bullets: [
      'Node.js / TypeScript microservices with REST and GraphQL APIs',
      '3Scale API Gateway integration for regulated financial data exchange',
      'Automated CI/CD (Jenkins + OpenShift) cutting release cycles by ~40%',
      'Direct collaboration with UAE Central Bank regulators for compliance',
    ],
    stack: ['Node.js', 'Apollo GraphQL', 'MongoDB', 'Docker', 'Kubernetes', 'OpenShift', 'Jenkins'],
    reward: '⚙ Open Banking infrastructure cleared for production.',
  },
]
