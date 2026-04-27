import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Marketplace Bénin - Achetez et vendez facilement au Bénin',
  description: 'Marketplace multi-vendeurs pour le Bénin. Vendez des produits, services et ebooks. Paiements MTN MoMo, Moov Money, Celtiis Cash.',
  keywords: 'marketplace bénin, vendre acheter cotonou, ecommerce bénin, mtn momo, moov money',
  authors: [{ name: 'Marketplace Bénin' }],
  openGraph: {
    title: 'Marketplace Bénin',
    description: 'Achetez et vendez facilement au Bénin',
    type: 'website',
    locale: 'fr_BJ',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marketplace Bénin',
    description: 'Achetez et vendez facilement au Bénin',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
