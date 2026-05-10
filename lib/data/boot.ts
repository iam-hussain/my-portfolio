/** Lines rendered inside the BIOS boot console. */
export type BootSegment = { cls?: 'b' | 'ok' | 'warn' | 'plain'; text: string }

export const bootLines: BootSegment[][] = [
  [
    { text: 'JAKIR.OS v8.2 ' },
    { cls: 'warn', text: '[ neon-build ]' },
  ],
  [
    { text: 'BIOS check . . . ' },
    { cls: 'ok', text: 'OK' },
  ],
  [
    { text: 'mounting ' },
    { cls: 'b', text: '/skills' },
    { text: ' . . . ' },
    { cls: 'ok', text: 'OK' },
    { text: '   mounting ' },
    { cls: 'b', text: '/projects' },
    { text: ' . . . ' },
    { cls: 'ok', text: 'OK' },
  ],
  [
    { text: 'loading agent kernel ' },
    { cls: 'b', text: 'langchain·langgraph·mcp' },
    { text: ' . . . ' },
    { cls: 'ok', text: 'OK' },
  ],
  [
    { text: 'spawning multi-agent runtime [ openai · claude · llama ] ' },
    { cls: 'ok', text: 'READY' },
  ],
  [
    { text: 'uplink: ' },
    { cls: 'ok', text: 'DUBAI · GMT+4' },
    { text: '   status: ' },
    { cls: 'ok', text: 'OPEN TO QUESTS' },
  ],
]
