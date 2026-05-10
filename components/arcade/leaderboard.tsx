import { leaderboardRows } from '@/lib/data/leaderboard'

function pad(n: number) {
  return String(n).padStart(4, '0')
}

type Props = {
  current: number
  hi: number
}

export function Leaderboard({ current, hi }: Props) {
  return (
    <div className="leaderboard">
      <h4>★ HALL OF FAME</h4>
      {leaderboardRows.map((row) => {
        let score = row.score
        if (row.dynamic === 'hi') {
          score = pad(Math.max(Number(row.score), hi))
        } else if (row.dynamic === 'current') {
          score = pad(current)
        }
        return (
          <div className="row" key={row.rank}>
            <span className="rank">{row.rank}</span>
            <span className="name">{row.name}</span>
            <span className="score">{score}</span>
          </div>
        )
      })}
    </div>
  )
}
