import type { TerminalToken } from '@/lib/data/about'

type Props = {
  title: string
  rows: TerminalToken[][]
  /** When true, hides from screen readers (purely decorative). */
  decorative?: boolean
}

export function Terminal({ title, rows, decorative }: Props) {
  return (
    <div className="terminal" aria-hidden={decorative}>
      <div className="top">
        <span className="dot d1" />
        <span className="dot d2" />
        <span className="dot d3" />
        <span className="title">{title}</span>
      </div>
      <div className="body">
        {rows.map((row, i) => (
          <div className="row" key={i}>
            {row.map((tok, j) =>
              tok.cls === 'blink' ? (
                <span key={j} className="blink" />
              ) : (
                <span key={j} className={tok.cls}>
                  {tok.text}
                </span>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
