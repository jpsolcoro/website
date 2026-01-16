import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Brûlot | Studio de développement boutique à Montréal',
    template: '%s | Brûlot',
  },
  description: 'Brûlot est un studio de développement boutique à Montréal. Équipe senior, pragmatique, sans bullshit. On construit et modernise les logiciels dont votre entreprise a besoin.',
  keywords: 'développement logiciel, Montréal, studio boutique, modernisation, conseils technologiques, automatisation, IA',
  authors: [{ name: 'Brûlot' }],
  creator: 'Brûlot',
  metadataBase: new URL('https://brulot.ca'),
  themeColor: '#8B1E2F',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Brûlot | Studio de développement boutique à Montréal',
    description: 'Équipe senior, pragmatique, sans bullshit. On construit et modernise les logiciels dont votre entreprise a besoin.',
    url: 'https://brulot.ca',
    siteName: 'Brûlot',
    locale: 'fr_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brûlot | Studio de développement boutique à Montréal',
    description: 'Équipe senior, pragmatique, sans bullshit. On construit et modernise les logiciels dont votre entreprise a besoin.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/hed1chu.css" />
      </head>
      <body className="bg-bg text-text">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
