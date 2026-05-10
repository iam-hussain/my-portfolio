type Props = {
  /** e.g. "// 02 — origin story" */
  eyebrow: string
  /** Section title (h2 body) */
  title: string
}

export function SectionHeader({ eyebrow, title }: Props) {
  return (
    <div className="sec-head">
      <div>
        <h2>
          <small>{eyebrow}</small>
          {title}
        </h2>
      </div>
    </div>
  )
}
