import type { LocalizedField } from '@/lib/utils/localized'

export type Category = 'rings' | 'earrings' | 'chains' | 'necklaces'
export type Collection = 'saray' | 'bosphorus' | 'mila'
export type Metal = '14k' | '18k' | '22k'

export type Product = {
  sku: string
  name: LocalizedField
  category: Category
  collection?: Collection
  metal: Metal
  weight: number
  sizes?: number[]
  priceUSD: number
  arReady: boolean
  images: string[]
  description: LocalizedField
  hallmark: 'Damga 916' | 'Damga 750' | 'Damga 585'
  inStock: boolean
}

const RING_SIZES = [14, 15, 16, 17, 18, 19, 20, 21, 22]

export const products: Product[] = [
  // Rings (8) — 4 classic, 2 saray, 2 bosphorus
  { sku: 'MG-R-001', name: { ru: 'Кольцо «Классика»', en: 'Classic Ring' }, category: 'rings', metal: '18k', weight: 3.2, sizes: RING_SIZES, priceUSD: 380, arReady: true, images: ['/photos/products/MG-R-001/1.jpg', '/photos/products/MG-R-001/2.jpg'], description: { ru: 'Тонкое классическое кольцо из 18-каратного золота.', en: 'Slim classic ring in 18k gold.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-R-002', name: { ru: 'Кольцо «Соло»', en: 'Solo Ring' }, category: 'rings', metal: '18k', weight: 4.1, sizes: RING_SIZES, priceUSD: 520, arReady: true, images: ['/photos/products/MG-R-002/1.jpg'], description: { ru: 'Кольцо с одним камнем.', en: 'Single-stone ring.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-R-003', name: { ru: 'Кольцо «Печатка»', en: 'Signet Ring' }, category: 'rings', metal: '22k', weight: 8.4, sizes: RING_SIZES, priceUSD: 1100, arReady: false, images: ['/photos/products/MG-R-003/1.jpg'], description: { ru: 'Мужское кольцо-печатка.', en: 'Men\'s signet ring.' }, hallmark: 'Damga 916', inStock: true },
  { sku: 'MG-R-004', name: { ru: 'Обручальное кольцо', en: 'Wedding Band' }, category: 'rings', metal: '18k', weight: 4.8, sizes: RING_SIZES, priceUSD: 420, arReady: true, images: ['/photos/products/MG-R-004/1.jpg'], description: { ru: 'Классическое обручальное кольцо.', en: 'Classic wedding band.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-R-005', name: { ru: 'Кольцо «Sultanahmet»', en: 'Sultanahmet Ring' }, category: 'rings', collection: 'saray', metal: '22k', weight: 6.7, sizes: RING_SIZES, priceUSD: 980, arReady: true, images: ['/photos/products/MG-R-005/1.jpg', '/photos/products/MG-R-005/2.jpg'], description: { ru: 'Кольцо из коллекции Saray с орнаментом.', en: 'Saray collection ring with ornament.' }, hallmark: 'Damga 916', inStock: true },
  { sku: 'MG-R-006', name: { ru: 'Кольцо «Topkapı»', en: 'Topkapı Ring' }, category: 'rings', collection: 'saray', metal: '22k', weight: 7.2, sizes: RING_SIZES, priceUSD: 1240, arReady: true, images: ['/photos/products/MG-R-006/1.jpg'], description: { ru: 'Кольцо в стиле османских султанов.', en: 'Ottoman sultan style ring.' }, hallmark: 'Damga 916', inStock: true },
  { sku: 'MG-R-007', name: { ru: 'Кольцо «Босфор»', en: 'Bosphorus Ring' }, category: 'rings', collection: 'bosphorus', metal: '18k', weight: 5.1, sizes: RING_SIZES, priceUSD: 640, arReady: false, images: ['/photos/products/MG-R-007/1.jpg'], description: { ru: 'Современная коллекция Bosphorus.', en: 'Modern Bosphorus collection.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-R-008', name: { ru: 'Кольцо «Galata»', en: 'Galata Ring' }, category: 'rings', collection: 'bosphorus', metal: '18k', weight: 4.5, sizes: RING_SIZES, priceUSD: 580, arReady: false, images: ['/photos/products/MG-R-008/1.jpg'], description: { ru: 'Минималистичный дизайн.', en: 'Minimalist design.' }, hallmark: 'Damga 750', inStock: false },

  // Earrings (8) — 4 classic, 2 saray, 2 mila
  { sku: 'MG-E-001', name: { ru: 'Серьги «Гвоздики»', en: 'Stud Earrings' }, category: 'earrings', metal: '18k', weight: 1.8, priceUSD: 220, arReady: true, images: ['/photos/products/MG-E-001/1.jpg'], description: { ru: 'Классические гвоздики.', en: 'Classic studs.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-E-002', name: { ru: 'Серьги «Кольца»', en: 'Hoop Earrings' }, category: 'earrings', metal: '18k', weight: 2.4, priceUSD: 340, arReady: true, images: ['/photos/products/MG-E-002/1.jpg', '/photos/products/MG-E-002/2.jpg'], description: { ru: 'Классические серьги-кольца.', en: 'Classic hoop earrings.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-E-003', name: { ru: 'Серьги «Капли»', en: 'Drop Earrings' }, category: 'earrings', metal: '18k', weight: 3.1, priceUSD: 460, arReady: true, images: ['/photos/products/MG-E-003/1.jpg'], description: { ru: 'Висячие серьги-капли.', en: 'Drop earrings.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-E-004', name: { ru: 'Серьги «Tektaş»', en: 'Tektaş Earrings' }, category: 'earrings', metal: '18k', weight: 1.6, priceUSD: 520, arReady: false, images: ['/photos/products/MG-E-004/1.jpg'], description: { ru: 'Серьги с одиночным камнем.', en: 'Single-stone earrings.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-E-005', name: { ru: 'Серьги «Saray»', en: 'Saray Earrings' }, category: 'earrings', collection: 'saray', metal: '22k', weight: 4.8, priceUSD: 880, arReady: true, images: ['/photos/products/MG-E-005/1.jpg'], description: { ru: 'Серьги из коллекции Saray.', en: 'Saray collection earrings.' }, hallmark: 'Damga 916', inStock: true },
  { sku: 'MG-E-006', name: { ru: 'Серьги «Süleyman»', en: 'Süleyman Earrings' }, category: 'earrings', collection: 'saray', metal: '22k', weight: 5.2, priceUSD: 940, arReady: true, images: ['/photos/products/MG-E-006/1.jpg'], description: { ru: 'Серьги в имперском стиле.', en: 'Imperial style earrings.' }, hallmark: 'Damga 916', inStock: true },
  { sku: 'MG-E-007', name: { ru: 'Серьги «Mila»', en: 'Mila Earrings' }, category: 'earrings', collection: 'mila', metal: '14k', weight: 1.2, priceUSD: 180, arReady: false, images: ['/photos/products/MG-E-007/1.jpg'], description: { ru: 'Авторская коллекция Mila.', en: 'Mila signature collection.' }, hallmark: 'Damga 585', inStock: true },
  { sku: 'MG-E-008', name: { ru: 'Серьги «Mila Mini»', en: 'Mila Mini Earrings' }, category: 'earrings', collection: 'mila', metal: '14k', weight: 0.8, priceUSD: 140, arReady: false, images: ['/photos/products/MG-E-008/1.jpg'], description: { ru: 'Мини-коллекция Mila.', en: 'Mila mini collection.' }, hallmark: 'Damga 585', inStock: true },

  // Chains (7) — 5 classic, 2 bosphorus
  { sku: 'MG-C-001', name: { ru: 'Цепь «Якорь»', en: 'Anchor Chain' }, category: 'chains', metal: '18k', weight: 8.5, priceUSD: 580, arReady: true, images: ['/photos/products/MG-C-001/1.jpg'], description: { ru: 'Классическая якорная цепь 50см.', en: '50cm classic anchor chain.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-C-002', name: { ru: 'Цепь «Бисмарк»', en: 'Bismarck Chain' }, category: 'chains', metal: '18k', weight: 12.4, priceUSD: 820, arReady: true, images: ['/photos/products/MG-C-002/1.jpg', '/photos/products/MG-C-002/2.jpg'], description: { ru: 'Плетение Бисмарк, 55см.', en: 'Bismarck weave, 55cm.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-C-003', name: { ru: 'Цепь «Венеция»', en: 'Venice Chain' }, category: 'chains', metal: '18k', weight: 6.8, priceUSD: 480, arReady: false, images: ['/photos/products/MG-C-003/1.jpg'], description: { ru: 'Венецианское плетение, 45см.', en: 'Venetian weave, 45cm.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-C-004', name: { ru: 'Цепь «Singapur»', en: 'Singapore Chain' }, category: 'chains', metal: '14k', weight: 4.2, priceUSD: 280, arReady: false, images: ['/photos/products/MG-C-004/1.jpg'], description: { ru: 'Сингапурское плетение, 50см.', en: 'Singapore weave, 50cm.' }, hallmark: 'Damga 585', inStock: true },
  { sku: 'MG-C-005', name: { ru: 'Цепь «Snake»', en: 'Snake Chain' }, category: 'chains', metal: '18k', weight: 5.1, priceUSD: 420, arReady: false, images: ['/photos/products/MG-C-005/1.jpg'], description: { ru: 'Цепь-змейка, 50см.', en: 'Snake chain, 50cm.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-C-006', name: { ru: 'Цепь «Bosphorus»', en: 'Bosphorus Chain' }, category: 'chains', collection: 'bosphorus', metal: '18k', weight: 7.6, priceUSD: 640, arReady: true, images: ['/photos/products/MG-C-006/1.jpg'], description: { ru: 'Цепь из коллекции Bosphorus.', en: 'Bosphorus collection chain.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-C-007', name: { ru: 'Цепь «Ortaköy»', en: 'Ortaköy Chain' }, category: 'chains', collection: 'bosphorus', metal: '14k', weight: 3.8, priceUSD: 320, arReady: false, images: ['/photos/products/MG-C-007/1.jpg'], description: { ru: 'Лёгкая цепь.', en: 'Light chain.' }, hallmark: 'Damga 585', inStock: true },

  // Necklaces (7) — 3 classic, 2 saray, 2 mila
  { sku: 'MG-N-001', name: { ru: 'Колье «Сердце»', en: 'Heart Necklace' }, category: 'necklaces', metal: '18k', weight: 4.6, priceUSD: 380, arReady: true, images: ['/photos/products/MG-N-001/1.jpg'], description: { ru: 'Колье с подвеской-сердцем.', en: 'Heart pendant necklace.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-N-002', name: { ru: 'Колье «Звезда»', en: 'Star Necklace' }, category: 'necklaces', metal: '18k', weight: 5.2, priceUSD: 440, arReady: true, images: ['/photos/products/MG-N-002/1.jpg', '/photos/products/MG-N-002/2.jpg'], description: { ru: 'Колье с подвеской-звездой.', en: 'Star pendant necklace.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-N-003', name: { ru: 'Колье «Капля»', en: 'Drop Necklace' }, category: 'necklaces', metal: '18k', weight: 3.8, priceUSD: 360, arReady: false, images: ['/photos/products/MG-N-003/1.jpg'], description: { ru: 'Колье с каплей.', en: 'Drop pendant necklace.' }, hallmark: 'Damga 750', inStock: true },
  { sku: 'MG-N-004', name: { ru: 'Колье «Saray Imperial»', en: 'Saray Imperial Necklace' }, category: 'necklaces', collection: 'saray', metal: '22k', weight: 14.8, priceUSD: 2400, arReady: true, images: ['/photos/products/MG-N-004/1.jpg', '/photos/products/MG-N-004/2.jpg'], description: { ru: 'Парадное колье из коллекции Saray.', en: 'Ceremonial necklace from Saray collection.' }, hallmark: 'Damga 916', inStock: true },
  { sku: 'MG-N-005', name: { ru: 'Колье «Hürrem»', en: 'Hürrem Necklace' }, category: 'necklaces', collection: 'saray', metal: '22k', weight: 12.4, priceUSD: 1980, arReady: true, images: ['/photos/products/MG-N-005/1.jpg'], description: { ru: 'Колье в честь Хюррем-султан.', en: 'In honour of Hürrem Sultan.' }, hallmark: 'Damga 916', inStock: true },
  { sku: 'MG-N-006', name: { ru: 'Колье «Mila»', en: 'Mila Necklace' }, category: 'necklaces', collection: 'mila', metal: '14k', weight: 2.8, priceUSD: 240, arReady: false, images: ['/photos/products/MG-N-006/1.jpg'], description: { ru: 'Авторская работа Mila.', en: 'Mila signature piece.' }, hallmark: 'Damga 585', inStock: true },
  { sku: 'MG-N-007', name: { ru: 'Колье «Mila Pearl»', en: 'Mila Pearl Necklace' }, category: 'necklaces', collection: 'mila', metal: '14k', weight: 3.4, priceUSD: 320, arReady: false, images: ['/photos/products/MG-N-007/1.jpg'], description: { ru: 'Колье с жемчугом.', en: 'Pearl necklace.' }, hallmark: 'Damga 585', inStock: true },
]

export function getProduct(sku: string): Product | undefined {
  return products.find((p) => p.sku === sku)
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductsByCollection(collection: Collection): Product[] {
  return products.filter((p) => p.collection === collection)
}
