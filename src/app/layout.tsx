import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Layout } from '@/components/layout/Layout'
import { NuqsAdapter } from 'nuqs/adapters/next/app'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: {
    default: 'Udod Watch — онлайн-кинотеатр',
    template: '%s | Udod Watch'
  },
  description:
    'Смотрите фильмы онлайн в Udod Watch: выбирайте кино по настроению, открывайте новые истории и возвращайтесь к любимым фильмам.',
  applicationName: 'Udod Watch',
  keywords: [
    'Udod Watch',
    'онлайн-кинотеатр',
    'смотреть фильмы онлайн',
    'фильмы',
    'кино'
  ],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: 'Udod Watch',
    title: 'Udod Watch — онлайн-кинотеатр',
    description:
      'Выбирайте кино по настроению и открывайте новые истории в Udod Watch.'
  },
  twitter: {
    card: 'summary',
    title: 'Udod Watch — онлайн-кинотеатр',
    description:
      'Выбирайте кино по настроению и открывайте новые истории в Udod Watch.'
  },
  robots: {
    index: true,
    follow: true
  }
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='ru'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col'>
        <NuqsAdapter>
          <Layout>{children}</Layout>
        </NuqsAdapter>
      </body>
    </html>
  )
}
