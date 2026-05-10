import type { Metadata } from 'next'
import { Inter, Syne, Space_Grotesk } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Weblino – Software Solutions & Digital Transformation',
  description: 'Weblino helps businesses go online with cutting-edge software solutions, web development, mobile apps, and digital strategy. Transform your business today.',
  keywords: 'software solutions, web development, mobile apps, digital transformation, business online, Weblino',
  openGraph: {
    title: 'Weblino – Software Solutions & Digital Transformation',
    description: 'Transform your business with Weblino\'s cutting-edge software solutions.',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${syne.variable} ${spaceGrotesk.variable} font-body bg-dark-900 text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
