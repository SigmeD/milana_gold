import { montserrat, heritage } from './fonts'
import './globals.css'

export const metadata = { title: 'Mila Gold — Istanbul Jewelry' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-theme="dark" className={`${montserrat.variable} ${heritage.variable}`}>
      <body className="font-sans bg-bg text-ink antialiased">{children}</body>
    </html>
  )
}
