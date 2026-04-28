import { montserrat, heritage } from './fonts'
import './globals.css'
import type { Metadata } from 'next'
import { LocaleSync } from '@/components/layout/LocaleSync'

export const metadata: Metadata = {
  title: 'Mila Gold — Istanbul Jewelry',
  description: 'Hand-crafted gold jewelry from the Grand Bazaar, Istanbul.',
}

const fouc = `(function(){try{var t=localStorage.getItem('milagold.theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}var l=localStorage.getItem('milagold.locale');if(l==='ru'||l==='en'||l==='tr'){document.documentElement.setAttribute('data-locale',l);}}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-theme="dark" data-locale="ru" className={`${montserrat.variable} ${heritage.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: fouc }} />
      </head>
      <body className="font-sans bg-bg text-ink antialiased min-h-screen">
        <LocaleSync />
        {children}
        <div className="grain-overlay" aria-hidden />
      </body>
    </html>
  )
}
