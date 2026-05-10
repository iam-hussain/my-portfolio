import { siteConfig } from '@/src/config/site'

export type ContactLink = {
  label: string
  value: string
  href: string
  icon: string
  external?: boolean
}

export const contactLinks: ContactLink[] = [
  {
    label: 'EMAIL',
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    icon: '@',
  },
  {
    label: 'LINKEDIN',
    value: '/in/iam-hussain',
    href: siteConfig.links.linkedin,
    icon: 'in',
    external: true,
  },
  {
    label: 'GITHUB',
    value: '/iam-hussain',
    href: siteConfig.links.github,
    icon: '{}',
    external: true,
  },
  {
    label: 'PHONE',
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`,
    icon: '☎',
  },
]
