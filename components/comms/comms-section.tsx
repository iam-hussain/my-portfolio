import { commsIntro, commsTerminal } from '@/lib/data/about'
import { SectionHeader } from '@/components/ui/section-header'
import { Terminal } from '@/components/ui/terminal'
import { ContactLinkList } from './contact-link-list'

export function CommsSection() {
  return (
    <section id="comms">
      <SectionHeader
        eyebrow="// 07 — comms · open transmission"
        title="Let's Build"
      />
      <div className="comms">
        <div className="pad">
          <p className="muted" style={{ margin: '0 0 14px', lineHeight: 1.7 }}>
            {commsIntro}
          </p>
          <Terminal title={commsTerminal.title} rows={commsTerminal.rows} />
        </div>
        <div className="pad">
          <ContactLinkList />
        </div>
      </div>
    </section>
  )
}
