import { Montserrat, Allura } from 'next/font/google'

export const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

// TODO: Replace Allura with Miama Nueva (next/font/local) once client provides woff2 file.
// Allura is a free Google Fonts cursive that visually approximates Miama Nueva for the prototype.
export const heritage = Allura({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
})
