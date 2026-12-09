import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', weight: ['600', '700', '800'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://bridgexb2b.com'),
  title: 'BridgeX B2B | B2B Lead Generation & Appointment Setting in Egypt',
  description:
    'BridgeX B2B delivers 100–400+ qualified B2B appointments a year with Egyptian decision-makers through omnichannel outbound: cold email, calling, LinkedIn and WhatsApp.',
  keywords: [
    'B2B lead generation Egypt',
    'appointment setting Egypt',
    'outsourced SDR Cairo',
    'cold email Egypt',
    'LinkedIn lead generation Egypt',
  ],
  openGraph: {
    title: 'BridgeX B2B — Double Your B2B Sales Pipeline in Egypt',
    description: 'Qualified meetings with Egyptian decision-makers, first results in 30 days.',
    url: 'https://bridgexb2b.com',
    siteName: 'BridgeX B2B',
    type: 'website',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1b2b38',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
