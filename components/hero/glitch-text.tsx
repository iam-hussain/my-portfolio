type Props = { text: string }

export function GlitchText({ text }: Props) {
  return (
    <span className="glitch" data-text={text}>
      {text}
    </span>
  )
}
