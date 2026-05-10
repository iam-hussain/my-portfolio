import { GlitchText } from './glitch-text'
import { PlayerCard } from './player-card'

export function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div>
        <div className="id">
          PLAYER_001 <b>·</b> READY <b>·</b>{' '}
          <span className="mono">DUBAI / GMT+4</span>
        </div>
        <h1>
          <GlitchText text="JAKIR" />
          <br />
          <GlitchText text="HUSSAIN" />
        </h1>
        <div className="role">
          Senior <b>Full-Stack</b> &amp; <b>AI Platform</b> Engineer
        </div>
        <div className="meta">
          {'// builds '}
          <span>multi-agent LLMs</span> · <span>RAG pipelines</span> ·{' '}
          <span>cloud-native systems</span>
        </div>
        <div className="cta-row">
          <a className="btn primary" href="#trophies">
            ▶ VIEW TROPHIES <span className="kbd">⏎</span>
          </a>
          <a className="btn" href="#arcade">
            🕹 PLAY THE ARCADE
          </a>
          <a className="btn" href="#comms">
            ✉ SEND TRANSMISSION
          </a>
        </div>
      </div>
      <PlayerCard />
    </section>
  )
}
