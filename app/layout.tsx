import type { Metadata } from 'next'
import { Press_Start_2P, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { siteConfig } from '@/src/config/site'
import { metadataConfig } from '@/src/config/metadata'
import { getStructuredDataGraph } from '@/lib/seo/structured-data'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
})

const pressStart2P = Press_Start_2P({
  variable: '--font-press-start-2p',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.links.website),
  title: {
    default: metadataConfig.title.default,
    template: metadataConfig.title.template,
  },
  description: metadataConfig.description,
  keywords: [...metadataConfig.keywords],
  authors: [{ name: metadataConfig.author, url: siteConfig.links.website }],
  creator: metadataConfig.author,
  publisher: metadataConfig.author,
  applicationName: `${siteConfig.personal.fullName} Portfolio`,
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
  openGraph: metadataConfig.openGraph,
  twitter: metadataConfig.twitter,
  robots: metadataConfig.robots,
  icons: {
    icon: [
      // app/favicon.ico is auto-served at /favicon.ico, but declaring sizes helps crawlers.
      { url: '/favicon.ico',  sizes: 'any',     type: 'image/x-icon'    },
      { url: '/favicon.svg',  type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png'       },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png'       },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: metadataConfig.canonical,
  },
  category: 'Portfolio',
  classification: 'Personal Portfolio',
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  other: {
    'profile:first_name': 'Jakir',
    'profile:last_name': 'Hussain',
    'article:author': siteConfig.links.linkedin,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = getStructuredDataGraph()

  return (
    <html lang="en-US" suppressHydrationWarning>
      <head>
        {/* AI/LLM discovery */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context (Summary)" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Context (Full)" />
        <meta property="ai:llms_txt"      content={`${siteConfig.links.website}/llms.txt`} />
        <meta property="ai:llms_full_txt" content={`${siteConfig.links.website}/llms-full.txt`} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} ${pressStart2P.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
