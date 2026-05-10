export type Quest = {
  title: string
  role: string
  meta: string
  live?: boolean
  badge?: string
  bullets: string[]
  stack: string[]
}

export const quests: Quest[] = [
  {
    title: 'Synechron Technologies LLC',
    role: 'Lead — Technology  ·  Client: Emirates NBD',
    meta: 'DEC 2024 — PRESENT  ·  Dubai, UAE',
    live: true,
    badge: 'CURRENT QUEST',
    bullets: [
      "Leading architecture of Emirates NBD's enterprise AI platform — standardizing how engineering teams build, deploy, and govern production LLM applications across the bank.",
      'Designing reusable multi-agent orchestration frameworks (Node.js, TS, LangChain, LangGraph) for treasury, analytics & operations workloads.',
      'Building shared AI SDKs and MCP-based tool infrastructure for secure integration with internal enterprise systems and Calypso treasury APIs.',
      'Establishing enterprise AI governance — prompt safety, authorization, data masking, compliance validation aligned with banking regulations.',
    ],
    stack: ['Node.js', 'TypeScript', 'LangChain', 'LangGraph', 'MCP', 'Multi-Agent', 'RAG', 'OpenAI', 'Claude', 'LLaMA', 'Redis'],
  },
  {
    title: 'Condé Nast Technology Lab',
    role: 'Software Engineer II',
    meta: 'JUN 2021 — NOV 2024  ·  Bangalore, India',
    bullets: [
      "Built a full-stack AI personalization platform for The New Yorker — ML-driven recommendations + dynamic React/Next rendering, lifting engagement +27%.",
      'Delivered server-driven UI architecture cutting redundant frontend layout logic by ~40% across editorial products.',
      'Implemented Kubernetes CronJobs for automated content ingestion and continuous synchronization at scale.',
      'Improved reliability through Datadog monitoring and frontend performance instrumentation on high-traffic editorial endpoints.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'GraphQL', 'Node.js', 'Prisma', 'MongoDB', 'Kubernetes', 'Terraform', 'AWS', 'Datadog', 'Fastly'],
  },
  {
    title: 'HTC Global Services',
    role: 'Software Developer  ·  Manipal Education & Lead Mgmt',
    meta: 'FEB 2020 — JUN 2021  ·  Chennai, India',
    bullets: [
      "Built microservice-based Node.js REST APIs supporting 50K+ students on Manipal University's online education platform.",
      'Developed serverless data pipelines using AWS Lambda, SQS, and DynamoDB — improving lead processing speed by 60%.',
      'Integrated Elasticsearch for search and analytics across student records and lead data.',
    ],
    stack: ['Node.js', 'Express.js', 'TypeScript', 'DynamoDB', 'Elasticsearch', 'Lambda', 'SQS', 'Docker', 'EC2'],
  },
  {
    title: 'Develop Script LLC',
    role: 'Node JS Developer  ·  Mazzady · Sothebi · PreRio · SlotCycle',
    meta: 'DEC 2018 — JAN 2020  ·  Chennai, India',
    bullets: [
      'Engineered real-time auction APIs with Node.js / Express and WebSocket communication via Socket.IO.',
      'Managed Redis Pub/Sub for instant bidding synchronization across concurrent users.',
      'Integrated payment gateways, logistics, and notification services to create complete e-commerce workflows.',
    ],
    stack: ['Node.js', 'Express.js', 'React', 'Socket.IO', 'Redis', 'MySQL'],
  },
]
