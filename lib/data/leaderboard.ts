export type LeaderboardRow = {
  rank: string
  name: string
  /** Score as a string padded to 4 digits, or 'live:hi'/'live:current' for dynamic rows. */
  score: string
  dynamic?: 'hi' | 'current'
}

export const leaderboardRows: LeaderboardRow[] = [
  { rank: '01', name: 'JAK', score: '0420', dynamic: 'hi'      },
  { rank: '02', name: 'CPU', score: '0240' },
  { rank: '03', name: 'RAG', score: '0180' },
  { rank: '04', name: 'MCP', score: '0120' },
  { rank: '05', name: 'YOU', score: '0000', dynamic: 'current' },
]
