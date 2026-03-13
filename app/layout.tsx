import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Ascending Intelligence | 백성진 (Tong)',
  description: 'Vibe Coder: AI와 함께 코딩의 경계를 넓히는 백성진입니다. 10년의 IT 경력과 AI 협업 기술을 바탕으로 혁신적인 웹 솔루션을 구축합니다.',
  keywords: ['Vibe Coding', 'AI 개발', '웹 개발', '백성진', 'The Ascending Intelligence'],
  authors: [{ name: '백성진 (Tong)' }],
  openGraph: {
    title: 'The Ascending Intelligence | 백성진 (Tong)',
    description: '10년의 IT 경력과 AI 협업 기술을 바탕으로 혁신적인 웹 솔루션을 구축합니다.',
    type: 'website',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#0D0F14',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
