import type { Metadata } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { JsonLd } from '@/components/json-ld'
import { siteConfig } from '@/lib/config'
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo'
import './globals.css'

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: '--font-fraunces',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.outinasia.com'),
  title: 'Gay Group Tours in Asia & Private Trips | Out in Asia',
  description: 'Discover gay group tours and bespoke private trips across Southeast Asia with Out in Asia. Explore Bali, Thailand, Vietnam and more with expert guides.',
  verification: {
    google: 'zHWIfFlcCM-8SJl83A2XFMg5Hzxs04bH6BtFwFvQP0s',
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: 'summary_large_image' },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  description: 'Gay group tours and private trips across Southeast Asia for the LGBTQ+ community.',
  email: siteConfig.social.email,
  founder: siteConfig.founders.map((founder) => ({ '@type': 'Person', name: founder.name })),
  areaServed: ['Thailand', 'Vietnam', 'Indonesia'],
  sameAs: ['https://instagram.com/outinasia.travel', 'https://facebook.com/outinasia'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen">
        <JsonLd data={organizationJsonLd} />
        {/* forcedTheme="light" locks the site to light mode — no dark mode toggle exists in the UI */}
        <ThemeProvider attribute="class" forcedTheme="light">
          <div className="pb-32 md:pb-0">
            {children}
          </div>
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
