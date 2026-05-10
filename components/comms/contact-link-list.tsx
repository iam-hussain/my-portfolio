import { contactLinks } from '@/lib/data/contact-links'

export function ContactLinkList() {
  return (
    <div className="links">
      {contactLinks.map((link) => (
        <a
          key={link.label}
          className="link"
          href={link.href}
          {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <div className="ico">{link.icon}</div>
          <div>
            <div className="l">{link.label}</div>
            <div className="v">{link.value}</div>
          </div>
        </a>
      ))}
    </div>
  )
}
