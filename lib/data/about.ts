export const aboutLore = [
  "I build production AI platforms that real teams ship on. My work sits at the intersection of senior backend engineering and applied LLMs — designing multi-agent architectures, wiring RAG pipelines, and standing up the SDKs and guardrails that let other engineers move fast in regulated environments.",
  "From early-stage real-time auctions to The New Yorker's personalization stack to Emirates NBD's enterprise AI platform — I've shipped at every scale. I care about systems that hold up under compliance, latency, and load; not just demos.",
]

export const aboutTraits = [
  { label: 'specializing in', value: 'AI INFRA',   variant: 'c' as const },
  { label: 'aligned with',    value: 'PRODUCTION', variant: 'g' as const },
  { label: 'obsessed with',   value: 'VELOCITY',   variant: 'a' as const },
]

/** Tokens rendered in <span class="<token>">text</span> inside a terminal row. */
export type TerminalToken = { cls?: 'p' | 'c' | 'a' | 'pi' | 'out' | 'blink'; text: string }

export const aboutTerminal = {
  title: '~/jakir — zsh — 80×24',
  rows: [
    [{ cls: 'c', text: 'jakir@dubai' }, { cls: 'out', text: ':' }, { cls: 'pi', text: '~' }, { cls: 'out', text: '$ ' }, { cls: 'out', text: 'whoami' }],
    [{ cls: 'out', text: 'senior full-stack & ai platform engineer' }],
    [{ cls: 'c', text: 'jakir@dubai' }, { cls: 'out', text: ':' }, { cls: 'pi', text: '~' }, { cls: 'out', text: '$ ' }, { cls: 'out', text: 'cat stack.yaml' }],
    [{ cls: 'a', text: 'runtime:' }, { cls: 'out', text: ' node, bun, typescript' }],
    [{ cls: 'a', text: 'ai:' },      { cls: 'out', text: ' langchain, langgraph, mcp, rag' }],
    [{ cls: 'a', text: 'data:' },    { cls: 'out', text: ' postgres, redis, vector dbs, elastic' }],
    [{ cls: 'a', text: 'cloud:' },   { cls: 'out', text: ' aws, kubernetes, openshift, terraform' }],
    [{ cls: 'c', text: 'jakir@dubai' }, { cls: 'out', text: ':' }, { cls: 'pi', text: '~' }, { cls: 'out', text: '$ ' }, { cls: 'out', text: 'uptime' }],
    [{ cls: 'p', text: '8+ yrs' },   { cls: 'out', text: ' — shipping production systems' }],
    [{ cls: 'c', text: 'jakir@dubai' }, { cls: 'out', text: ':' }, { cls: 'pi', text: '~' }, { cls: 'out', text: '$ ' }, { cls: 'out', text: 'status' }],
    [{ cls: 'p', text: '●' },        { cls: 'out', text: ' open · taking new quests' }, { cls: 'c', text: ' ▍' }],
  ] satisfies TerminalToken[][],
}

export const commsTerminal = {
  title: 'transmit.sh',
  rows: [
    [{ cls: 'c', text: '→' },  { cls: 'out', text: ' Channel: open' }],
    [{ cls: 'c', text: '→' },  { cls: 'out', text: ' Latency: low' }],
    [{ cls: 'c', text: '→' },  { cls: 'out', text: ' Encryption: enabled' }],
    [{ cls: 'p', text: '●' },  { cls: 'out', text: ' awaiting message' }, { cls: 'blink', text: '' }],
  ] satisfies TerminalToken[][],
}

export const commsIntro =
  'Open to senior engineering, AI platform, and full-stack opportunities — consulting and product collaborations welcome. Based in Dubai, working remote-friendly across timezones.'
