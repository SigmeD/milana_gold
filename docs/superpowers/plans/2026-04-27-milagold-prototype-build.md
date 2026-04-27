# Mila Gold Prototype — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Собрать кликабельный Next.js 14 прототип ювелирного магазина Mila Gold (10 экранов RU/EN, mock-данные, AR-модалка, темизация) и задеплоить на Vercel preview для демо клиенту.

**Architecture:** App Router с Server Components как дефолт, точечные `'use client'` для интерактивных частей (фильтры, корзина, AR-модалка, переключатели темы/языка). Состояние корзины — Zustand + persist в localStorage. i18n через два статических зеркала маршрутов (`/` и `/en/`) с типизированными переводами в `lib/i18n/{ru,en}.ts`. Дизайн — editorial luxury (тёмный графит + золото из брендбука), heritage-акценты на Saray-коллекции через Miama Nueva.

**Tech Stack:** Next.js 14 (App Router) · TypeScript 5 · Tailwind CSS 3 · Zustand 4 · framer-motion 11 · lucide-react · next/font · Vercel.

**Spec:** `docs/superpowers/specs/2026-04-27-milagold-prototype-design.md`

---

## Phase 0 — Project Setup

### Task 0.1: Инициализация Next.js проекта

**Files:** Создаются автоматически create-next-app

- [ ] **Step 1:** Из `D:/Projects/milana_gold/` запустить:
```bash
npx create-next-app@14 . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --use-npm --eslint
```
Если папка непустая — ответить `y` на «continue».

- [ ] **Step 2:** Удалить дефолтный контент: содержимое `app/page.tsx`, `app/globals.css` (кроме директив @tailwind), `public/*.svg` (vercel.svg, next.svg).

- [ ] **Step 3:** Проверить запуск: `npm run dev` → открыть `http://localhost:3000` → должна открыться пустая страница без ошибок.

- [ ] **Step 4:** Commit:
```bash
git add -A
git commit -m "chore: scaffold Next.js 14 + TS + Tailwind"
```

### Task 0.2: Установка зависимостей

**Files:** `package.json`

- [ ] **Step 1:** Установить runtime-зависимости:
```bash
npm install zustand framer-motion lucide-react clsx tailwind-merge
```

- [ ] **Step 2:** Установить dev-зависимости:
```bash
npm install -D @types/node prettier prettier-plugin-tailwindcss
```

- [ ] **Step 3:** Создать `.prettierrc.json`:
```json
{
  "semi": false,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

- [ ] **Step 4:** Commit: `git commit -am "chore: install runtime + dev deps"`

### Task 0.3: Шрифты — Montserrat + Miama Nueva

**Files:** `app/layout.tsx`, `public/fonts/MiamaNueva.woff2`, `app/fonts.ts`

- [ ] **Step 1:** Получить `MiamaNueva.woff2`. Источники в порядке предпочтения:
  - Если у клиента есть лицензия — спросить файл
  - Иначе fallback: `'Allura', cursive` (Google Fonts) — визуально близкий рукописный шрифт
  - Положить файл в `public/fonts/MiamaNueva.woff2` либо пометить TODO в коде, использовать Allura

- [ ] **Step 2:** Создать `app/fonts.ts`:
```typescript
import { Montserrat, Allura } from 'next/font/google'
import localFont from 'next/font/local'

export const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

// Если есть лицензионный Miama Nueva — использовать localFont, иначе Allura
export const heritage = Allura({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
})

// Когда получим Miama Nueva, заменить на:
// export const heritage = localFont({
//   src: '../public/fonts/MiamaNueva.woff2',
//   variable: '--font-script',
//   display: 'swap',
// })
```

- [ ] **Step 3:** Подключить в `app/layout.tsx`:
```tsx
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
```

- [ ] **Step 4:** Commit: `git commit -am "feat: configure Montserrat + heritage script fonts"`

### Task 0.4: Tailwind theme — токены из брендбука

**Files:** `tailwind.config.ts`, `app/globals.css`

- [ ] **Step 1:** Заменить `tailwind.config.ts`:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        'bg-elev': 'var(--bg-elev)',
        'bg-warm': 'var(--bg-warm)',
        ink: 'var(--ink)',
        'ink-dim': 'var(--ink-dim)',
        'ink-mute': 'var(--ink-mute)',
        gold: 'var(--gold)',
        'gold-light': 'var(--gold-light)',
        'gold-dim': 'var(--gold-dim)',
        line: 'var(--line)',
        success: 'var(--success)',
        danger: 'var(--danger)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      letterSpacing: { caps: '0.12em', display: '0.02em', section: '0.08em' },
      maxWidth: { content: '1440px' },
      transitionTimingFunction: { editorial: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    },
  },
  plugins: [],
}
export default config
```

- [ ] **Step 2:** Заменить `app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root, [data-theme='dark'] {
  --bg: #0A0907;
  --bg-elev: #14110D;
  --bg-warm: #1C1812;
  --ink: #F5EFE3;
  --ink-dim: #A89F8C;
  --ink-mute: #6B6354;
  --gold: #F0BB53;
  --gold-light: #FFD47E;
  --gold-dim: #8C6E32;
  --line: #2A241B;
  --success: #A8C99A;
  --danger: #C97B68;
}

[data-theme='light'] {
  --bg: #FAF6EE;
  --bg-elev: #FFFFFF;
  --bg-warm: #F0EAD9;
  --ink: #1A1612;
  --ink-dim: #6B6354;
  --ink-mute: #8A8175;
  --gold: #B89030;
  --gold-light: #D6A847;
  --gold-dim: #8C6E32;
  --line: #E5DDC8;
}

html { scroll-behavior: smooth; }
body { font-feature-settings: 'liga', 'kern'; }

/* Editorial: квадратные углы по умолчанию */
button, input, textarea, select, .card { border-radius: 0; }

/* Hairline разделитель */
.hairline { height: 1px; background: var(--line); }
.hairline-gold { height: 1px; background: var(--gold-dim); }
```

- [ ] **Step 3:** Smoke-проверка: запустить `npm run dev`, в `app/page.tsx` временно вставить `<h1 className="text-gold font-script text-9xl">Saray</h1>` — убедиться что золотой цвет и script-шрифт применяются.

- [ ] **Step 4:** Откатить смок-вставку, commit: `git commit -am "feat: brand tokens (dark theme + gold palette)"`

### Task 0.5: Helper утилиты

**Files:** `lib/utils/cn.ts`, `lib/utils/format.ts`

- [ ] **Step 1:** Создать `lib/utils/cn.ts`:
```typescript
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 2:** Создать `lib/utils/format.ts`:
```typescript
export function formatPrice(usd: number, locale: 'ru' | 'en' = 'en'): string {
  if (locale === 'ru') {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
      .format(usd * 95) // mock-курс
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
    .format(usd)
}

export function formatRingSize(size: number): string {
  return `RU ${size}`
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat: cn() and price formatters"`

---

## Phase 1 — Foundation: i18n, Layout, Theme

### Task 1.1: i18n типы и базовые переводы

**Files:** `lib/i18n/types.ts`, `lib/i18n/ru.ts`, `lib/i18n/en.ts`

- [ ] **Step 1:** `lib/i18n/types.ts`:
```typescript
export type Locale = 'ru' | 'en'

export type Translations = {
  nav: {
    catalog: string
    saray: string
    gift: string
    about: string
    account: string
    cart: string
    search: string
  }
  hero: { title: string; subtitle: string; ctaAR: string; ctaCatalog: string }
  categories: { rings: string; earrings: string; chains: string; necklaces: string; viewAll: string }
  saray: { teaserTitle: string; teaserSubtitle: string; teaserCTA: string; pageSubtitle: string; storyHeadline: string; ctaCatalog: string }
  arPromo: { title: string; subtitle: string; mockNote: string }
  editorialStory: { madeIn: { title: string; body: string }; crafted: { title: string; body: string }; delivered: { title: string; body: string } }
  product: {
    addToBag: string
    tryAR: string
    sizeGuide: string
    inStock: string
    outOfStock: string
    sku: string
    description: string
    specifications: string
    madeInIstanbul: string
    deliveryReturns: string
    youMightLike: string
    arBadge: string
  }
  catalog: { title: string; filterTitle: string; sortBy: string; sortCurated: string; sortNew: string; sortPriceAsc: string; sortPriceDesc: string; arOnly: string; metal: string; weight: string; size: string; price: string; collection: string; clearAll: string; resultsCount: (n: number) => string }
  ar: { title: string; statusNote: string; takePhoto: string; addToCart: string }
  cart: { title: string; empty: string; emptyCTA: string; subtotal: string; shipping: string; shippingFree: string; total: string; checkout: string; remove: string }
  checkout: { title: string; address: string; delivery: string; payment: string; placeOrder: string; orderSuccessHeading: string; orderSuccessBody: (orderId: string) => string; continueShopping: string }
  account: { title: string; orders: string; addresses: string; wishlist: string; settings: string; orderId: string; orderDate: string; orderStatus: string; statusProcessing: string; statusShipped: string; statusDelivered: string; viewDetails: string; loginAsMaria: string }
  gift: { title: string; step1: string; step2: string; step3: string; for: { wife: string; mother: string; daughter: string; friend: string; self: string }; budget: string; occasion: { anniversary: string; birthday: string; wedding: string; justBecause: string }; seeSuggestions: string; next: string; back: string }
  about: { title: string; lead: string; visitUs: string; address: string }
  footer: { rights: string; lang: string; theme: string }
  common: { close: string; loading: string; error: string }
}
```

- [ ] **Step 2:** `lib/i18n/ru.ts` — заполнить все строки:
```typescript
import type { Translations } from './types'

export const ru: Translations = {
  nav: { catalog: 'Каталог', saray: 'Saray', gift: 'Подарок', about: 'О бренде', account: 'Кабинет', cart: 'Корзина', search: 'Поиск' },
  hero: {
    title: 'Стамбульское золото\nу вас дома',
    subtitle: 'Ручная работа из мастерской Гранд-базара',
    ctaAR: 'Примерить в AR',
    ctaCatalog: 'Смотреть каталог',
  },
  categories: { rings: 'Кольца', earrings: 'Серьги', chains: 'Цепи', necklaces: 'Колье', viewAll: 'Смотреть всё' },
  saray: {
    teaserTitle: 'Saray',
    teaserSubtitle: 'Османское наследие',
    teaserCTA: 'Открыть коллекцию',
    pageSubtitle: 'An Ottoman Heritage',
    storyHeadline: 'Османская империя оставила нам не только дворцы',
    ctaCatalog: 'Носить наследие',
  },
  arPromo: {
    title: 'Примерьте до покупки',
    subtitle: 'Камера. Без приложения.',
    mockNote: 'Демо: реальный AR — в MVP',
  },
  editorialStory: {
    madeIn: { title: 'Сделано в Стамбуле', body: 'Каждое изделие — из мастерской на Гранд-базаре, проба Damga.' },
    crafted: { title: 'Ручная работа', body: 'Мастера с опытом 20+ лет. Никакой штамповки.' },
    delivered: { title: 'Доставка по миру', body: 'Застрахованная отправка в РФ за 7-14 дней.' },
  },
  product: {
    addToBag: 'В корзину',
    tryAR: 'Примерить в AR',
    sizeGuide: 'Подобрать размер',
    inStock: 'В наличии',
    outOfStock: 'Нет в наличии',
    sku: 'Артикул',
    description: 'Описание',
    specifications: 'Характеристики',
    madeInIstanbul: 'Сделано в Стамбуле',
    deliveryReturns: 'Доставка и возврат',
    youMightLike: 'Вам также может понравиться',
    arBadge: 'AR Ready',
  },
  catalog: {
    title: 'Каталог',
    filterTitle: 'Фильтры',
    sortBy: 'Сортировка',
    sortCurated: 'Подборка',
    sortNew: 'Новинки',
    sortPriceAsc: 'Цена ↑',
    sortPriceDesc: 'Цена ↓',
    arOnly: 'Только с AR',
    metal: 'Металл',
    weight: 'Вес, г',
    size: 'Размер',
    price: 'Цена',
    collection: 'Коллекция',
    clearAll: 'Сбросить',
    resultsCount: (n) => `${n} ${n === 1 ? 'изделие' : n < 5 ? 'изделия' : 'изделий'}`,
  },
  ar: {
    title: 'AR-примерка',
    statusNote: 'Прототип — реальная примерка появится в MVP',
    takePhoto: 'Сделать фото',
    addToCart: 'В корзину',
  },
  cart: {
    title: 'Корзина',
    empty: 'Ваша корзина пуста',
    emptyCTA: 'Перейти в каталог',
    subtotal: 'Подытог',
    shipping: 'Доставка',
    shippingFree: 'Бесплатно',
    total: 'Итого',
    checkout: 'Оформить заказ',
    remove: 'Удалить',
  },
  checkout: {
    title: 'Оформление',
    address: 'Адрес доставки',
    delivery: 'Способ доставки',
    payment: 'Оплата',
    placeOrder: 'Подтвердить заказ',
    orderSuccessHeading: 'Teşekkürler',
    orderSuccessBody: (id) => `Заказ ${id} принят и собирается в Стамбуле`,
    continueShopping: 'Продолжить покупки',
  },
  account: {
    title: 'Личный кабинет',
    orders: 'Заказы',
    addresses: 'Адреса',
    wishlist: 'Избранное',
    settings: 'Настройки',
    orderId: 'Заказ',
    orderDate: 'Дата',
    orderStatus: 'Статус',
    statusProcessing: 'В обработке',
    statusShipped: 'Отправлен',
    statusDelivered: 'Доставлен',
    viewDetails: 'Подробнее',
    loginAsMaria: 'Войти как Мария',
  },
  gift: {
    title: 'Подбор подарка',
    step1: 'Кому',
    step2: 'Бюджет',
    step3: 'Повод',
    for: { wife: 'Жене', mother: 'Маме', daughter: 'Дочери', friend: 'Подруге', self: 'Себе' },
    budget: 'Бюджет, $',
    occasion: { anniversary: 'Годовщина', birthday: 'День рождения', wedding: 'Свадьба', justBecause: 'Без повода' },
    seeSuggestions: 'Подобрать',
    next: 'Далее',
    back: 'Назад',
  },
  about: {
    title: 'Сделано в Стамбуле',
    lead: 'Mila Gold — это семейная мастерская в самом сердце Гранд-базара, где украшения создаются вручную уже три поколения подряд.',
    visitUs: 'Приходите в гости',
    address: 'Kapalıçarşı, Kuyumcular Sokağı 16, Fatih, İstanbul',
  },
  footer: { rights: '© 2026 Mila Gold. Все права защищены.', lang: 'Язык', theme: 'Тема' },
  common: { close: 'Закрыть', loading: 'Загрузка', error: 'Ошибка' },
}
```

- [ ] **Step 3:** `lib/i18n/en.ts` — английский эквивалент того же интерфейса (тот же ключевой набор, заменены строки):
```typescript
import type { Translations } from './types'

export const en: Translations = {
  nav: { catalog: 'Catalog', saray: 'Saray', gift: 'Gift', about: 'About', account: 'Account', cart: 'Cart', search: 'Search' },
  hero: {
    title: 'Istanbul Gold,\nWorn at Home',
    subtitle: 'Hand-crafted at the Grand Bazaar',
    ctaAR: 'Try in AR',
    ctaCatalog: 'Browse the catalog',
  },
  categories: { rings: 'Rings', earrings: 'Earrings', chains: 'Chains', necklaces: 'Necklaces', viewAll: 'View all' },
  saray: {
    teaserTitle: 'Saray',
    teaserSubtitle: 'An Ottoman Heritage',
    teaserCTA: 'Discover the collection',
    pageSubtitle: 'An Ottoman Heritage',
    storyHeadline: 'The Ottoman Empire left more than palaces',
    ctaCatalog: 'Wear the heritage',
  },
  arPromo: { title: 'Try before you buy', subtitle: 'Camera. No app.', mockNote: 'Demo — real AR coming in MVP' },
  editorialStory: {
    madeIn: { title: 'Made in Istanbul', body: 'Every piece is crafted at our Grand Bazaar workshop with Damga hallmarks.' },
    crafted: { title: 'Crafted by hand', body: 'Our masters have 20+ years of experience. No mass production.' },
    delivered: { title: 'Delivered worldwide', body: 'Insured shipping. 7-14 days to Russia, faster elsewhere.' },
  },
  product: {
    addToBag: 'Add to bag',
    tryAR: 'Try in AR',
    sizeGuide: 'Size guide',
    inStock: 'In stock',
    outOfStock: 'Out of stock',
    sku: 'SKU',
    description: 'Description',
    specifications: 'Specifications',
    madeInIstanbul: 'Made in Istanbul',
    deliveryReturns: 'Delivery & Returns',
    youMightLike: 'You might also like',
    arBadge: 'AR Ready',
  },
  catalog: {
    title: 'Catalog',
    filterTitle: 'Filters',
    sortBy: 'Sort by',
    sortCurated: 'Curated',
    sortNew: 'New',
    sortPriceAsc: 'Price ↑',
    sortPriceDesc: 'Price ↓',
    arOnly: 'AR only',
    metal: 'Metal',
    weight: 'Weight, g',
    size: 'Size',
    price: 'Price',
    collection: 'Collection',
    clearAll: 'Clear all',
    resultsCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
  },
  ar: { title: 'AR Try-on', statusNote: 'Prototype — real try-on coming in MVP', takePhoto: 'Take photo', addToCart: 'Add to cart' },
  cart: { title: 'Cart', empty: 'Your bag is empty', emptyCTA: 'Browse the collection', subtotal: 'Subtotal', shipping: 'Shipping', shippingFree: 'Free', total: 'Total', checkout: 'Checkout', remove: 'Remove' },
  checkout: {
    title: 'Checkout',
    address: 'Shipping address',
    delivery: 'Delivery',
    payment: 'Payment',
    placeOrder: 'Place order',
    orderSuccessHeading: 'Teşekkürler',
    orderSuccessBody: (id) => `Your order ${id} is being prepared in Istanbul`,
    continueShopping: 'Continue shopping',
  },
  account: {
    title: 'Account',
    orders: 'Orders',
    addresses: 'Addresses',
    wishlist: 'Wishlist',
    settings: 'Settings',
    orderId: 'Order',
    orderDate: 'Date',
    orderStatus: 'Status',
    statusProcessing: 'Processing',
    statusShipped: 'Shipped',
    statusDelivered: 'Delivered',
    viewDetails: 'View details',
    loginAsMaria: 'Sign in as Maria',
  },
  gift: {
    title: 'Gift Finder',
    step1: 'For whom',
    step2: 'Budget',
    step3: 'Occasion',
    for: { wife: 'Wife', mother: 'Mother', daughter: 'Daughter', friend: 'Friend', self: 'Self' },
    budget: 'Budget, $',
    occasion: { anniversary: 'Anniversary', birthday: 'Birthday', wedding: 'Wedding', justBecause: 'Just because' },
    seeSuggestions: 'See suggestions',
    next: 'Next',
    back: 'Back',
  },
  about: {
    title: 'Crafted in Istanbul',
    lead: 'Mila Gold is a family workshop in the heart of the Grand Bazaar, where every piece has been hand-crafted for three generations.',
    visitUs: 'Visit us',
    address: 'Kapalıçarşı, Kuyumcular Sokağı 16, Fatih, İstanbul',
  },
  footer: { rights: '© 2026 Mila Gold. All rights reserved.', lang: 'Language', theme: 'Theme' },
  common: { close: 'Close', loading: 'Loading', error: 'Error' },
}
```

- [ ] **Step 4:** Commit: `git commit -am "feat(i18n): RU + EN translations skeleton"`

### Task 1.2: Mock-данные товаров

**Files:** `lib/mocks/products.ts`

- [ ] **Step 1:** Создать тип и 30 товаров. Создать `lib/mocks/products.ts`:
```typescript
export type Category = 'rings' | 'earrings' | 'chains' | 'necklaces'
export type Collection = 'saray' | 'bosphorus' | 'mila'
export type Metal = '14k' | '18k' | '22k'

export type Product = {
  sku: string
  name: { ru: string; en: string }
  category: Category
  collection?: Collection
  metal: Metal
  weight: number
  sizes?: number[]
  priceUSD: number
  arReady: boolean
  images: string[]
  description: { ru: string; en: string }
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
```

- [ ] **Step 2:** Commit: `git commit -am "feat(mocks): 30 products across 4 categories"`

### Task 1.3: Mock-данные заказов и юзера

**Files:** `lib/mocks/orders.ts`, `lib/mocks/user.ts`

- [ ] **Step 1:** `lib/mocks/orders.ts`:
```typescript
export type OrderStatus = 'processing' | 'shipped' | 'delivered'
export type DeliveryService = 'CDEK' | 'DHL' | 'Boxberry'

export type Order = {
  id: string
  date: string
  status: OrderStatus
  items: { sku: string; qty: number; size?: number }[]
  totalUSD: number
  trackingNumber?: string
  deliveryService?: DeliveryService
}

export const orders: Order[] = [
  {
    id: 'MG-00041',
    date: '2026-04-12',
    status: 'delivered',
    items: [{ sku: 'MG-R-001', qty: 1, size: 17 }, { sku: 'MG-E-001', qty: 1 }],
    totalUSD: 600,
    trackingNumber: '1234567890',
    deliveryService: 'CDEK',
  },
  {
    id: 'MG-00040',
    date: '2026-04-22',
    status: 'shipped',
    items: [{ sku: 'MG-N-002', qty: 1 }],
    totalUSD: 440,
    trackingNumber: 'DHL5559876',
    deliveryService: 'DHL',
  },
  {
    id: 'MG-00039',
    date: '2026-04-26',
    status: 'processing',
    items: [{ sku: 'MG-R-005', qty: 1, size: 16 }, { sku: 'MG-C-002', qty: 1 }],
    totalUSD: 1800,
  },
]
```

- [ ] **Step 2:** `lib/mocks/user.ts`:
```typescript
export type MockUser = { name: string; email: string; loggedIn: boolean }

export const mockUser: MockUser = {
  name: 'Мария',
  email: 'maria@example.com',
  loggedIn: false,
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat(mocks): orders + mock user"`

### Task 1.4: Zustand cart store с persist

**Files:** `lib/store/cart.ts`

- [ ] **Step 1:** Создать `lib/store/cart.ts`:
```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { products } from '@/lib/mocks/products'

export type CartItem = { sku: string; qty: number; size?: number }

type CartStore = {
  items: CartItem[]
  add: (item: CartItem) => void
  remove: (sku: string, size?: number) => void
  updateQty: (sku: string, size: number | undefined, qty: number) => void
  clear: () => void
  totalCount: () => number
  totalUSD: () => number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.sku === item.sku && i.size === item.size)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.sku === item.sku && i.size === item.size ? { ...i, qty: i.qty + item.qty } : i,
              ),
            }
          }
          return { items: [...state.items, item] }
        }),
      remove: (sku, size) =>
        set((state) => ({ items: state.items.filter((i) => !(i.sku === sku && i.size === size)) })),
      updateQty: (sku, size, qty) =>
        set((state) => ({
          items: qty <= 0
            ? state.items.filter((i) => !(i.sku === sku && i.size === size))
            : state.items.map((i) => (i.sku === sku && i.size === size ? { ...i, qty } : i)),
        })),
      clear: () => set({ items: [] }),
      totalCount: () => get().items.reduce((sum, i) => sum + i.qty, 0),
      totalUSD: () =>
        get().items.reduce((sum, i) => {
          const product = products.find((p) => p.sku === i.sku)
          return sum + (product?.priceUSD ?? 0) * i.qty
        }, 0),
    }),
    { name: 'milagold-cart' },
  ),
)
```

- [ ] **Step 2:** Commit: `git commit -am "feat(store): zustand cart with localStorage persist"`

### Task 1.5: i18n hook + контекст локали

**Files:** `lib/i18n/useT.ts`

- [ ] **Step 1:** Поскольку у нас два статических зеркала (`/` RU и `/en/...` EN), переводы выбираются по props на уровне страницы. Хук — обёртка над передаваемым набором:
```typescript
'use client'
import { ru } from './ru'
import { en } from './en'
import type { Locale, Translations } from './types'

export function getTranslations(locale: Locale): Translations {
  return locale === 'ru' ? ru : en
}

// Хук для клиентских компонентов: читает data-locale с <html>
export function useLocale(): Locale {
  if (typeof document === 'undefined') return 'ru'
  return (document.documentElement.dataset.locale as Locale) ?? 'ru'
}
```

- [ ] **Step 2:** Commit: `git commit -am "feat(i18n): translation accessor + locale hook"`

### Task 1.6: Root layout с FOUC-скриптом темы и локали

**Files:** `app/layout.tsx`, `app/page.tsx`

- [ ] **Step 1:** Заменить `app/layout.tsx`:
```tsx
import { montserrat, heritage } from './fonts'
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mila Gold — Istanbul Jewelry',
  description: 'Hand-crafted gold jewelry from the Grand Bazaar, Istanbul.',
}

const fouc = `(function(){try{var t=localStorage.getItem('milagold.theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}var l=localStorage.getItem('milagold.locale');if(l==='ru'||l==='en'){document.documentElement.setAttribute('data-locale',l);}}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-theme="dark" data-locale="ru" className={`${montserrat.variable} ${heritage.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: fouc }} />
      </head>
      <body className="font-sans bg-bg text-ink antialiased min-h-screen">{children}</body>
    </html>
  )
}
```

- [ ] **Step 2:** Smoke-проверить: `npm run dev`, открыть `/`, в DevTools → Application → Local Storage установить `milagold.theme=light`, перезагрузить — фон должен стать кремовым (даже если страница пуста).

- [ ] **Step 3:** Commit: `git commit -am "feat: root layout with FOUC script for theme + locale"`

### Task 1.7: NavSection (десктопный header)

**Files:** `components/layout/NavSection.tsx`, `components/layout/CartIndicator.tsx`, `components/layout/LanguageSwitch.tsx`, `components/layout/ThemeSwitch.tsx`

- [ ] **Step 1:** `components/layout/CartIndicator.tsx`:
```tsx
'use client'
import Link from 'next/link'
import { useCart } from '@/lib/store/cart'
import { ShoppingBag } from 'lucide-react'

export function CartIndicator({ href, label }: { href: string; label: string }) {
  const count = useCart((s) => s.totalCount())
  return (
    <Link href={href} className="relative inline-flex items-center gap-2 hover:text-gold transition-colors duration-300" aria-label={label}>
      <ShoppingBag className="w-4 h-4" strokeWidth={1} />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 text-[10px] tracking-caps rounded-full bg-gold text-bg flex items-center justify-center">{count}</span>
      )}
    </Link>
  )
}
```

- [ ] **Step 2:** `components/layout/LanguageSwitch.tsx`:
```tsx
'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function LanguageSwitch() {
  const pathname = usePathname()
  const [locale, setLocale] = useState<'ru' | 'en'>('ru')
  useEffect(() => {
    setLocale(pathname.startsWith('/en') ? 'en' : 'ru')
  }, [pathname])
  const otherLocale = locale === 'ru' ? 'en' : 'ru'
  const otherPath = locale === 'ru' ? `/en${pathname}` : pathname.replace(/^\/en/, '') || '/'
  return (
    <div className="text-[12px] tracking-caps uppercase">
      <span className={locale === 'ru' ? 'text-gold' : 'text-ink-dim'}>RU</span>
      <span className="mx-2 text-ink-mute">/</span>
      <Link href={otherPath} onClick={() => { try { localStorage.setItem('milagold.locale', otherLocale) } catch {} }} className={locale === 'en' ? 'text-gold' : 'text-ink-dim hover:text-gold transition-colors'}>EN</Link>
    </div>
  )
}
```

- [ ] **Step 3:** `components/layout/ThemeSwitch.tsx`:
```tsx
'use client'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeSwitch() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  useEffect(() => {
    const t = (document.documentElement.dataset.theme as 'dark' | 'light') ?? 'dark'
    setTheme(t)
  }, [])
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('milagold.theme', next) } catch {}
    setTheme(next)
  }
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="text-ink-dim hover:text-gold transition-colors duration-300">
      {theme === 'dark' ? <Sun className="w-4 h-4" strokeWidth={1} /> : <Moon className="w-4 h-4" strokeWidth={1} />}
    </button>
  )
}
```

- [ ] **Step 4:** `components/layout/NavSection.tsx`:
```tsx
import Link from 'next/link'
import type { Translations, Locale } from '@/lib/i18n/types'
import { CartIndicator } from './CartIndicator'
import { LanguageSwitch } from './LanguageSwitch'
import { ThemeSwitch } from './ThemeSwitch'

export function NavSection({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-line">
      <nav className="max-w-content mx-auto px-5 md:px-8 lg:px-16 h-16 md:h-20 flex items-center justify-between">
        <Link href={`${prefix}/`} className="font-script text-3xl text-gold leading-none" aria-label="Mila Gold home">
          Mila Gold
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-[12px] tracking-caps uppercase text-ink-dim">
          <li><Link href={`${prefix}/catalog`} className="hover:text-gold transition-colors">{t.nav.catalog}</Link></li>
          <li><Link href={`${prefix}/collections/saray`} className="hover:text-gold transition-colors">{t.nav.saray}</Link></li>
          <li><Link href={`${prefix}/gift`} className="hover:text-gold transition-colors">{t.nav.gift}</Link></li>
          <li><Link href={`${prefix}/about`} className="hover:text-gold transition-colors">{t.nav.about}</Link></li>
        </ul>
        <div className="flex items-center gap-5">
          <LanguageSwitch />
          <ThemeSwitch />
          <Link href={`${prefix}/account`} className="text-ink-dim hover:text-gold transition-colors text-[12px] tracking-caps uppercase hidden sm:inline">{t.nav.account}</Link>
          <CartIndicator href={`${prefix}/cart`} label={t.nav.cart} />
        </div>
      </nav>
    </header>
  )
}
```

- [ ] **Step 5:** Commit: `git commit -am "feat(layout): nav with language + theme switches and cart indicator"`

### Task 1.8: FooterSection

**Files:** `components/layout/FooterSection.tsx`

- [ ] **Step 1:** Создать:
```tsx
import Link from 'next/link'
import type { Translations, Locale } from '@/lib/i18n/types'

export function FooterSection({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <footer className="mt-24 border-t border-line">
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-16 grid grid-cols-2 md:grid-cols-4 gap-12">
        <div>
          <div className="font-script text-3xl text-gold mb-4">Mila Gold</div>
          <p className="text-ink-dim text-[13px] leading-relaxed">{t.about.address}</p>
        </div>
        <div>
          <h4 className="text-[12px] tracking-caps uppercase text-ink-mute mb-4">{t.nav.catalog}</h4>
          <ul className="space-y-2 text-[13px]">
            <li><Link href={`${prefix}/catalog?category=rings`} className="hover:text-gold transition-colors">{t.categories.rings}</Link></li>
            <li><Link href={`${prefix}/catalog?category=earrings`} className="hover:text-gold transition-colors">{t.categories.earrings}</Link></li>
            <li><Link href={`${prefix}/catalog?category=chains`} className="hover:text-gold transition-colors">{t.categories.chains}</Link></li>
            <li><Link href={`${prefix}/catalog?category=necklaces`} className="hover:text-gold transition-colors">{t.categories.necklaces}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[12px] tracking-caps uppercase text-ink-mute mb-4">{t.nav.about}</h4>
          <ul className="space-y-2 text-[13px]">
            <li><Link href={`${prefix}/about`} className="hover:text-gold transition-colors">{t.about.title}</Link></li>
            <li><Link href={`${prefix}/collections/saray`} className="hover:text-gold transition-colors">Saray</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[12px] tracking-caps uppercase text-ink-mute mb-4">Contact</h4>
          <ul className="space-y-2 text-[13px] text-ink-dim">
            <li>hello@milagold.com</li>
            <li>+90 212 555 0142</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 px-5 md:px-8 lg:px-16 text-[11px] tracking-caps uppercase text-ink-mute text-center">
        {t.footer.rights}
      </div>
    </footer>
  )
}
```

- [ ] **Step 2:** Commit: `git commit -am "feat(layout): footer section"`

---

## Phase 2 — Design System Primitives

### Task 2.1: Button компонент

**Files:** `components/ui/Button.tsx`

- [ ] **Step 1:** Создать:
```tsx
import { cn } from '@/lib/utils/cn'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'filled' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  children: ReactNode
}

export function Button({ variant = 'filled', size = 'md', fullWidth, className, children, ...rest }: Props) {
  const base = 'inline-flex items-center justify-center gap-2 text-[12px] tracking-caps uppercase font-medium transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
  const variants: Record<Variant, string> = {
    filled: 'bg-gold text-bg hover:bg-gold-light',
    outline: 'border border-gold text-gold hover:border-gold-light hover:text-gold-light',
    ghost: 'text-gold hover:text-gold-light underline-offset-4 hover:underline',
  }
  const sizes: Record<Size, string> = {
    sm: 'h-9 px-4',
    md: 'h-12 px-6',
    lg: 'h-14 px-8 text-[13px]',
  }
  return (
    <button className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)} {...rest}>
      {children}
    </button>
  )
}
```

- [ ] **Step 2:** Commit: `git commit -am "feat(ui): Button component (filled/outline/ghost)"`

### Task 2.2: Modal и Drawer компоненты

**Files:** `components/ui/Modal.tsx`, `components/ui/Drawer.tsx`

- [ ] **Step 1:** `components/ui/Modal.tsx`:
```tsx
'use client'
import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type Props = { open: boolean; onClose: () => void; children: React.ReactNode; className?: string; ariaLabel?: string }

export function Modal({ open, onClose, children, className, ariaLabel }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div role="dialog" aria-modal="true" aria-label={ariaLabel} className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-bg/85 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div className={cn('relative bg-bg-elev border border-line max-w-3xl w-[92vw] max-h-[88vh] overflow-y-auto', className)}>
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-ink-dim hover:text-gold transition-colors z-10">
          <X className="w-5 h-5" strokeWidth={1} />
        </button>
        {children}
      </div>
    </div>
  )
}
```

- [ ] **Step 2:** `components/ui/Drawer.tsx` — боковая панель справа:
```tsx
'use client'
import { useEffect } from 'react'
import { X } from 'lucide-react'

type Props = { open: boolean; onClose: () => void; title?: string; children: React.ReactNode }

export function Drawer({ open, onClose, title, children }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])
  return (
    <>
      <div className={`fixed inset-0 z-50 bg-bg/70 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} aria-hidden />
      <aside className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-bg-elev border-l border-line transition-transform duration-300 ease-editorial overflow-y-auto ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="sticky top-0 bg-bg-elev border-b border-line px-6 py-4 flex items-center justify-between">
          <h3 className="text-[14px] tracking-caps uppercase">{title}</h3>
          <button onClick={onClose} aria-label="Close"><X className="w-5 h-5 text-ink-dim hover:text-gold transition-colors" strokeWidth={1} /></button>
        </div>
        <div className="p-6">{children}</div>
      </aside>
    </>
  )
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat(ui): Modal + Drawer primitives"`

### Task 2.3: Badge, ChipFilter, HairlineDivider

**Files:** `components/ui/Badge.tsx`, `components/ui/ChipFilter.tsx`, `components/ui/HairlineDivider.tsx`

- [ ] **Step 1:** `components/ui/Badge.tsx`:
```tsx
import { cn } from '@/lib/utils/cn'

type Variant = 'gold' | 'success' | 'danger' | 'mute'

export function Badge({ children, variant = 'gold', className }: { children: React.ReactNode; variant?: Variant; className?: string }) {
  const variants: Record<Variant, string> = {
    gold: 'border-gold text-gold',
    success: 'border-success text-success',
    danger: 'border-danger text-danger',
    mute: 'border-ink-mute text-ink-mute',
  }
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 h-6 text-[10px] tracking-caps uppercase border bg-transparent', variants[variant], className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', variant === 'gold' && 'bg-gold', variant === 'success' && 'bg-success', variant === 'danger' && 'bg-danger', variant === 'mute' && 'bg-ink-mute')} />
      {children}
    </span>
  )
}
```

- [ ] **Step 2:** `components/ui/ChipFilter.tsx`:
```tsx
'use client'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type Props = { active?: boolean; onClick?: () => void; onRemove?: () => void; children: React.ReactNode }

export function ChipFilter({ active, onClick, onRemove, children }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 px-3 h-8 text-[11px] tracking-caps uppercase border transition-colors duration-300',
        active ? 'border-gold text-gold' : 'border-line text-ink-dim hover:border-gold-dim hover:text-ink',
      )}
    >
      {children}
      {onRemove && <X className="w-3 h-3" strokeWidth={1.5} onClick={(e) => { e.stopPropagation(); onRemove() }} />}
    </button>
  )
}
```

- [ ] **Step 3:** `components/ui/HairlineDivider.tsx`:
```tsx
import { cn } from '@/lib/utils/cn'

export function HairlineDivider({ withDiamond, className }: { withDiamond?: boolean; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 my-12', className)}>
      <div className="flex-1 h-px bg-gold-dim" />
      {withDiamond && <span className="w-2 h-2 rotate-45 bg-gold" />}
      <div className="flex-1 h-px bg-gold-dim" />
    </div>
  )
}
```

- [ ] **Step 4:** Commit: `git commit -am "feat(ui): Badge + ChipFilter + HairlineDivider"`

### Task 2.4: Input компонент

**Files:** `components/ui/Input.tsx`

- [ ] **Step 1:** Создать:
```tsx
import { cn } from '@/lib/utils/cn'
import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }

export function Input({ label, error, className, id, ...rest }: Props) {
  const inputId = id ?? rest.name
  return (
    <div className="flex flex-col gap-2">
      {label && <label htmlFor={inputId} className="text-[11px] tracking-caps uppercase text-ink-dim">{label}</label>}
      <input
        id={inputId}
        className={cn(
          'h-12 px-4 bg-transparent border border-line text-ink placeholder:text-ink-mute focus:outline-none focus:border-gold transition-colors duration-300',
          error && 'border-danger',
          className,
        )}
        {...rest}
      />
      {error && <span className="text-[11px] text-danger">{error}</span>}
    </div>
  )
}
```

- [ ] **Step 2:** Commit: `git commit -am "feat(ui): Input component"`

---

## Phase 3 — Home Page

### Task 3.1: HeroSection

**Files:** `components/sections/HeroSection.tsx`

- [ ] **Step 1:** Положить в `public/photos/hero/` 3 видео-loop с Pexels или Coverr (теги: «luxury jewelry», «istanbul»). Файлы: `hero-1.mp4`, `hero-2.mp4`, `hero-3.mp4` — 1080p, 5-8 сек каждый, без звука. Если нет видео — fallback на статичный jpg `hero-1.jpg` (отметить в Step 2).

- [ ] **Step 2:** Создать `components/sections/HeroSection.tsx`:
```tsx
import Link from 'next/link'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Button } from '@/components/ui/Button'

export function HeroSection({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay muted loop playsInline preload="auto"
        poster="/photos/hero/hero-1.jpg"
      >
        <source src="/photos/hero/hero-1.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/20" />
      <div className="relative h-full max-w-content mx-auto px-5 md:px-8 lg:px-16 flex flex-col justify-end pb-24">
        <h1 className="font-sans font-light tracking-display text-[clamp(48px,8vw,120px)] leading-[0.95] text-ink whitespace-pre-line max-w-3xl">
          {t.hero.title}
        </h1>
        <p className="mt-6 text-ink-dim text-[clamp(14px,1.6vw,18px)] italic max-w-xl">{t.hero.subtitle}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={`${prefix}/catalog?ar=true`}><Button variant="outline" size="lg">{t.hero.ctaAR}</Button></Link>
          <Link href={`${prefix}/catalog`}><Button variant="ghost" size="lg">{t.hero.ctaCatalog}</Button></Link>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-10 bg-gold animate-pulse" aria-hidden />
    </section>
  )
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat(home): hero section with video loop and CTAs"`

### Task 3.2: CategoriesStrip

**Files:** `components/sections/CategoriesStrip.tsx`

- [ ] **Step 1:** Положить 4 фото 1:1 (квадрат, 800×800) в `public/photos/categories/`: `rings.jpg`, `earrings.jpg`, `chains.jpg`, `necklaces.jpg`. Источник — Atasay/SOKOLOV product shots.

- [ ] **Step 2:** Создать:
```tsx
import Link from 'next/link'
import Image from 'next/image'
import type { Translations, Locale } from '@/lib/i18n/types'

const ITEMS = [
  { key: 'rings', img: '/photos/categories/rings.jpg' },
  { key: 'earrings', img: '/photos/categories/earrings.jpg' },
  { key: 'chains', img: '/photos/categories/chains.jpg' },
  { key: 'necklaces', img: '/photos/categories/necklaces.jpg' },
] as const

export function CategoriesStrip({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <section className="py-24 max-w-content mx-auto px-5 md:px-8 lg:px-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line">
        {ITEMS.map((item) => (
          <Link key={item.key} href={`${prefix}/catalog?category=${item.key}`} className="group relative aspect-square bg-bg-elev overflow-hidden">
            <Image src={item.img} alt={t.categories[item.key]} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="block w-0 h-px bg-gold transition-all duration-500 group-hover:w-12 mb-3" />
              <h3 className="text-[14px] tracking-caps uppercase">{t.categories[item.key]}</h3>
              <p className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[11px] tracking-caps text-gold mt-1">{t.categories.viewAll}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat(home): categories strip with hover hairline reveal"`

### Task 3.3: SarayTeaser, ARPromoBlock, EditorialStory

**Files:** `components/sections/SarayTeaser.tsx`, `components/sections/ARPromoBlock.tsx`, `components/sections/EditorialStory.tsx`

- [ ] **Step 1:** Положить `public/photos/saray/teaser.jpg` (фото с дворцовым интерьером, 1600×1200) и `public/photos/ottoman-pattern.svg` (декоративный паттерн).

- [ ] **Step 2:** `components/sections/SarayTeaser.tsx`:
```tsx
import Link from 'next/link'
import Image from 'next/image'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Button } from '@/components/ui/Button'

export function SarayTeaser({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <section className="relative bg-bg-warm overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "url('/photos/ottoman-pattern.svg')", backgroundSize: '320px' }} aria-hidden />
      <div className="relative max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative aspect-[4/5] order-2 md:order-1">
          <Image src="/photos/saray/teaser.jpg" alt="Saray collection" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="order-1 md:order-2">
          <p className="text-[12px] tracking-caps uppercase text-gold mb-4">{t.saray.teaserSubtitle}</p>
          <h2 className="font-script text-[clamp(80px,12vw,160px)] text-gold leading-none">{t.saray.teaserTitle}</h2>
          <p className="mt-6 max-w-md text-ink-dim leading-relaxed">{t.saray.storyHeadline}</p>
          <div className="mt-10">
            <Link href={`${prefix}/collections/saray`}><Button variant="outline" size="lg">{t.saray.teaserCTA}</Button></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3:** `components/sections/ARPromoBlock.tsx`:
```tsx
import type { Translations } from '@/lib/i18n/types'

export function ARPromoBlock({ t }: { t: Translations }) {
  return (
    <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24">
      <div className="border border-line p-8 md:p-16 grid md:grid-cols-2 gap-12 items-center bg-bg-elev">
        <div className="aspect-video bg-bg-warm border border-line flex items-center justify-center">
          <span className="text-ink-mute text-[11px] tracking-caps uppercase">AR DEMO MOCK</span>
        </div>
        <div>
          <h2 className="font-light text-[clamp(28px,3.5vw,48px)] tracking-display leading-tight">{t.arPromo.title}</h2>
          <p className="mt-4 text-ink-dim italic text-lg">{t.arPromo.subtitle}</p>
          <p className="mt-8 text-[11px] tracking-caps uppercase text-gold-dim">{t.arPromo.mockNote}</p>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4:** `components/sections/EditorialStory.tsx`:
```tsx
import { Hammer, MapPin, Plane } from 'lucide-react'
import type { Translations } from '@/lib/i18n/types'

export function EditorialStory({ t }: { t: Translations }) {
  const items = [
    { icon: MapPin, ...t.editorialStory.madeIn },
    { icon: Hammer, ...t.editorialStory.crafted },
    { icon: Plane, ...t.editorialStory.delivered },
  ]
  return (
    <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24 grid md:grid-cols-3 gap-12 border-t border-line">
      {items.map((item, idx) => (
        <div key={idx} className="flex flex-col items-start gap-5">
          <item.icon className="w-7 h-7 text-gold" strokeWidth={1} />
          <h3 className="text-[13px] tracking-caps uppercase">{item.title}</h3>
          <p className="text-ink-dim text-[14px] leading-relaxed">{item.body}</p>
        </div>
      ))}
    </section>
  )
}
```

- [ ] **Step 5:** Commit: `git commit -am "feat(home): saray teaser, AR promo, editorial story"`

### Task 3.4: Сборка главной страницы (RU)

**Files:** `app/page.tsx`

- [ ] **Step 1:** Заменить:
```tsx
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { CategoriesStrip } from '@/components/sections/CategoriesStrip'
import { SarayTeaser } from '@/components/sections/SarayTeaser'
import { ARPromoBlock } from '@/components/sections/ARPromoBlock'
import { EditorialStory } from '@/components/sections/EditorialStory'

export default function HomeRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <HeroSection t={ru} locale="ru" />
        <CategoriesStrip t={ru} locale="ru" />
        <SarayTeaser t={ru} locale="ru" />
        <ARPromoBlock t={ru} />
        <EditorialStory t={ru} />
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 2:** Запустить `npm run dev`, проверить `/`. Все секции должны рендериться без ошибок (картинки могут быть placeholder если ещё не положили).

- [ ] **Step 3:** Commit: `git commit -am "feat: assemble home page (RU)"`

---

## Phase 4 — Catalog + Product (Golden Path 1)

### Task 4.1: ProductCard

**Files:** `components/catalog/ProductCard.tsx`

- [ ] **Step 1:** Создать:
```tsx
import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/mocks/products'
import type { Locale } from '@/lib/i18n/types'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils/format'

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  const primary = product.images[0] ?? '/photos/placeholder.jpg'
  const secondary = product.images[1] ?? primary
  return (
    <Link href={`${prefix}/catalog/${product.sku}`} className="group block">
      <div className="relative aspect-[3/4] bg-bg-elev overflow-hidden">
        <Image src={primary} alt={product.name[locale]} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition-opacity duration-500 group-hover:opacity-0" />
        <Image src={secondary} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {product.arReady && <div className="absolute top-3 right-3"><Badge variant="gold">AR</Badge></div>}
        {!product.inStock && <div className="absolute inset-0 bg-bg/60 flex items-center justify-center"><span className="text-[11px] tracking-caps uppercase text-ink-dim">Out of stock</span></div>}
      </div>
      <div className="pt-4 pb-2">
        <h3 className="text-[14px] text-ink group-hover:text-gold transition-colors duration-300">{product.name[locale]}</h3>
        <p className="mt-1 text-[12px] tracking-caps uppercase text-gold">{formatPrice(product.priceUSD, locale)}</p>
      </div>
    </Link>
  )
}
```

- [ ] **Step 2:** Commit: `git commit -am "feat(catalog): ProductCard with hover image swap"`

### Task 4.2: FilterRail

**Files:** `components/catalog/FilterRail.tsx`, `components/catalog/SortDropdown.tsx`

- [ ] **Step 1:** Подход — фильтры через searchParams URL. Создать `components/catalog/FilterRail.tsx`:
```tsx
'use client'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback } from 'react'
import type { Translations } from '@/lib/i18n/types'

const METALS = ['14k', '18k', '22k'] as const
const COLLECTIONS = ['saray', 'bosphorus', 'mila'] as const
const CATEGORIES = ['rings', 'earrings', 'chains', 'necklaces'] as const

export function FilterRail({ t }: { t: Translations }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()

  const update = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString())
      if (value === null || next.get(key) === value) next.delete(key)
      else next.set(key, value)
      router.replace(`${pathname}?${next.toString()}`)
    },
    [params, pathname, router],
  )

  const toggle = useCallback(
    (key: string, value: string) => {
      const current = params.get(key)
      update(key, current === value ? null : value)
    },
    [params, update],
  )

  const isActive = (k: string, v: string) => params.get(k) === v
  const arOnly = params.get('ar') === 'true'

  return (
    <aside className="space-y-8 sticky top-24">
      <div>
        <h3 className="text-[12px] tracking-caps uppercase text-ink-mute mb-3">{t.catalog.filterTitle}</h3>
        <button onClick={() => router.replace(pathname)} className="text-[11px] tracking-caps uppercase text-gold hover:text-gold-light transition-colors">{t.catalog.clearAll}</button>
      </div>
      <div>
        <h4 className="text-[11px] tracking-caps uppercase text-ink-dim mb-3">{t.nav.catalog}</h4>
        <ul className="space-y-2">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button onClick={() => toggle('category', c)} className={`text-[13px] hover:text-gold transition-colors ${isActive('category', c) ? 'text-gold' : 'text-ink-dim'}`}>
                {t.categories[c]}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-[11px] tracking-caps uppercase text-ink-dim mb-3">{t.catalog.metal}</h4>
        <ul className="space-y-2">
          {METALS.map((m) => (
            <li key={m}>
              <button onClick={() => toggle('metal', m)} className={`text-[13px] hover:text-gold transition-colors ${isActive('metal', m) ? 'text-gold' : 'text-ink-dim'}`}>{m}</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-[11px] tracking-caps uppercase text-ink-dim mb-3">{t.catalog.collection}</h4>
        <ul className="space-y-2">
          {COLLECTIONS.map((c) => (
            <li key={c}>
              <button onClick={() => toggle('collection', c)} className={`text-[13px] capitalize hover:text-gold transition-colors ${isActive('collection', c) ? 'text-gold' : 'text-ink-dim'}`}>{c}</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <label className="flex items-center gap-3 cursor-pointer text-[13px]">
          <input type="checkbox" checked={arOnly} onChange={() => update('ar', arOnly ? null : 'true')} className="appearance-none w-4 h-4 border border-line checked:bg-gold checked:border-gold" />
          <span className={arOnly ? 'text-gold' : 'text-ink-dim'}>{t.catalog.arOnly}</span>
        </label>
      </div>
    </aside>
  )
}
```

- [ ] **Step 2:** `components/catalog/SortDropdown.tsx`:
```tsx
'use client'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import type { Translations } from '@/lib/i18n/types'

export function SortDropdown({ t }: { t: Translations }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const value = params.get('sort') ?? 'curated'
  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = new URLSearchParams(params.toString())
    if (e.target.value === 'curated') next.delete('sort')
    else next.set('sort', e.target.value)
    router.replace(`${pathname}?${next.toString()}`)
  }
  return (
    <label className="inline-flex items-center gap-3 text-[12px] tracking-caps uppercase text-ink-dim">
      {t.catalog.sortBy}
      <select value={value} onChange={onChange} className="bg-transparent border border-line h-9 px-3 focus:outline-none focus:border-gold">
        <option value="curated">{t.catalog.sortCurated}</option>
        <option value="new">{t.catalog.sortNew}</option>
        <option value="price-asc">{t.catalog.sortPriceAsc}</option>
        <option value="price-desc">{t.catalog.sortPriceDesc}</option>
      </select>
    </label>
  )
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat(catalog): FilterRail + SortDropdown via searchParams"`

### Task 4.3: Catalog page

**Files:** `app/catalog/page.tsx`, `lib/utils/filterProducts.ts`

- [ ] **Step 1:** Хелпер `lib/utils/filterProducts.ts`:
```typescript
import type { Product, Category, Collection, Metal } from '@/lib/mocks/products'

export type CatalogFilters = {
  category?: Category
  metal?: Metal
  collection?: Collection
  ar?: boolean
}

export type SortKey = 'curated' | 'new' | 'price-asc' | 'price-desc'

export function applyFilters(items: Product[], f: CatalogFilters): Product[] {
  return items.filter((p) => {
    if (f.category && p.category !== f.category) return false
    if (f.metal && p.metal !== f.metal) return false
    if (f.collection && p.collection !== f.collection) return false
    if (f.ar && !p.arReady) return false
    return true
  })
}

export function applySort(items: Product[], key: SortKey): Product[] {
  const arr = [...items]
  switch (key) {
    case 'price-asc': return arr.sort((a, b) => a.priceUSD - b.priceUSD)
    case 'price-desc': return arr.sort((a, b) => b.priceUSD - a.priceUSD)
    case 'new': return arr.reverse()
    default: return arr
  }
}
```

- [ ] **Step 2:** `app/catalog/page.tsx`:
```tsx
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { ProductCard } from '@/components/catalog/ProductCard'
import { FilterRail } from '@/components/catalog/FilterRail'
import { SortDropdown } from '@/components/catalog/SortDropdown'
import { products, type Category, type Collection, type Metal } from '@/lib/mocks/products'
import { applyFilters, applySort, type SortKey } from '@/lib/utils/filterProducts'

type Search = { category?: string; metal?: string; collection?: string; ar?: string; sort?: string }

export default function CatalogRU({ searchParams }: { searchParams: Search }) {
  const filtered = applyFilters(products, {
    category: searchParams.category as Category | undefined,
    metal: searchParams.metal as Metal | undefined,
    collection: searchParams.collection as Collection | undefined,
    ar: searchParams.ar === 'true',
  })
  const sorted = applySort(filtered, (searchParams.sort as SortKey) ?? 'curated')
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <header className="mb-12 flex items-end justify-between gap-6 flex-wrap">
          <div>
            <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display">{ru.catalog.title}</h1>
            <p className="mt-2 text-[12px] tracking-caps uppercase text-ink-dim">{ru.catalog.resultsCount(sorted.length)}</p>
          </div>
          <SortDropdown t={ru} />
        </header>
        <div className="grid grid-cols-12 gap-8">
          <div className="hidden lg:block lg:col-span-3"><FilterRail t={ru} /></div>
          <div className="col-span-12 lg:col-span-9 grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {sorted.map((p) => <ProductCard key={p.sku} product={p} locale="ru" />)}
          </div>
        </div>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 3:** Smoke: открыть `/catalog`, `/catalog?category=rings`, `/catalog?ar=true` — проверить что фильтры применяются.

- [ ] **Step 4:** Commit: `git commit -am "feat(catalog): catalog page with filters and sorting"`

### Task 4.4: Product page — Gallery + Info panel

**Files:** `app/catalog/[sku]/page.tsx`, `components/product/Gallery.tsx`, `components/product/SizeSelector.tsx`, `components/product/SizeGuideDrawer.tsx`, `components/product/AddToCartButton.tsx`, `components/product/ARButton.tsx`, `components/product/ProductInfoAccordions.tsx`

- [ ] **Step 1:** `components/product/Gallery.tsx`:
```tsx
'use client'
import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils/cn'

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState(0)
  const list = images.length > 0 ? images : ['/photos/placeholder.jpg']
  return (
    <div className="flex gap-4 lg:gap-6">
      <div className="hidden lg:flex flex-col gap-3">
        {list.map((src, i) => (
          <button key={src + i} onClick={() => setIdx(i)} className={cn('relative w-20 aspect-[4/5] border', idx === i ? 'border-gold' : 'border-line hover:border-gold-dim')}>
            <Image src={src} alt={`${alt} ${i + 1}`} fill sizes="80px" className="object-cover" />
          </button>
        ))}
        <div className="w-20 aspect-[4/5] border border-line flex items-center justify-center text-[10px] tracking-caps uppercase text-ink-mute">360°</div>
      </div>
      <div className="relative flex-1 aspect-[4/5] bg-bg-elev">
        <Image src={list[idx]} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
      </div>
    </div>
  )
}
```

- [ ] **Step 2:** `components/product/SizeSelector.tsx`:
```tsx
'use client'
import { cn } from '@/lib/utils/cn'

export function SizeSelector({ sizes, value, onChange }: { sizes: number[]; value: number | null; onChange: (size: number) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((s) => (
        <button
          key={s}
          onClick={() => onChange(s)}
          className={cn(
            'h-10 min-w-[44px] px-3 text-[12px] tracking-caps uppercase border transition-colors duration-300',
            value === s ? 'bg-gold text-bg border-gold' : 'border-gold-dim text-ink hover:border-gold',
          )}
        >
          {s}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 3:** `components/product/SizeGuideDrawer.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { Drawer } from '@/components/ui/Drawer'
import { Input } from '@/components/ui/Input'
import type { Translations } from '@/lib/i18n/types'

export function SizeGuideDrawer({ t }: { t: Translations }) {
  const [open, setOpen] = useState(false)
  const [diameter, setDiameter] = useState('')
  const ringSize = diameter ? Math.round(parseFloat(diameter) * Math.PI - 38) : null
  return (
    <>
      <button onClick={() => setOpen(true)} className="text-[12px] tracking-caps uppercase text-gold underline underline-offset-4 hover:text-gold-light transition-colors">
        {t.product.sizeGuide}
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} title={t.product.sizeGuide}>
        <div className="space-y-6">
          <p className="text-[13px] text-ink-dim leading-relaxed">Измерьте диаметр внутреннего кольца в миллиметрах с помощью линейки или штангенциркуля.</p>
          <Input label="Диаметр, мм" type="number" step="0.1" value={diameter} onChange={(e) => setDiameter(e.target.value)} />
          {ringSize !== null && ringSize > 0 && (
            <div className="border border-gold-dim p-4">
              <p className="text-[11px] tracking-caps uppercase text-ink-dim mb-1">Ваш размер</p>
              <p className="text-3xl text-gold font-light">RU {ringSize}</p>
            </div>
          )}
        </div>
      </Drawer>
    </>
  )
}
```

- [ ] **Step 4:** `components/product/AddToCartButton.tsx`:
```tsx
'use client'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/lib/store/cart'
import type { Translations } from '@/lib/i18n/types'

export function AddToCartButton({ sku, size, t, requireSize }: { sku: string; size: number | null; t: Translations; requireSize: boolean }) {
  const add = useCart((s) => s.add)
  const disabled = requireSize && size === null
  function onClick() {
    add({ sku, qty: 1, size: size ?? undefined })
  }
  return (
    <Button onClick={onClick} disabled={disabled} fullWidth size="lg">{t.product.addToBag}</Button>
  )
}
```

- [ ] **Step 5:** `components/product/ProductInfoAccordions.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import type { Translations } from '@/lib/i18n/types'
import type { Product } from '@/lib/mocks/products'
import type { Locale } from '@/lib/i18n/types'

export function ProductInfoAccordions({ product, t, locale }: { product: Product; t: Translations; locale: Locale }) {
  const sections = [
    { key: 'desc', title: t.product.description, body: product.description[locale] },
    { key: 'spec', title: t.product.specifications, body: `${t.catalog.metal}: ${product.metal} · ${t.catalog.weight}: ${product.weight}g · Hallmark: ${product.hallmark}` },
    { key: 'origin', title: t.product.madeInIstanbul, body: 'Все изделия сделаны вручную в нашей мастерской на Гранд-базаре. Каждое изделие проходит контроль качества и получает сертификат подлинности.' },
    { key: 'delivery', title: t.product.deliveryReturns, body: 'Бесплатная застрахованная доставка от $200. Возврат в течение 14 дней через российский ПВЗ.' },
  ]
  const [openKey, setOpenKey] = useState<string | null>('desc')
  return (
    <div className="border-t border-line">
      {sections.map((s) => (
        <div key={s.key} className="border-b border-line">
          <button onClick={() => setOpenKey(openKey === s.key ? null : s.key)} className="w-full py-4 flex items-center justify-between text-[12px] tracking-caps uppercase">
            <span>{s.title}</span>
            {openKey === s.key ? <Minus className="w-4 h-4" strokeWidth={1} /> : <Plus className="w-4 h-4" strokeWidth={1} />}
          </button>
          {openKey === s.key && <div className="pb-4 text-[13px] text-ink-dim leading-relaxed">{s.body}</div>}
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 6:** Commit: `git commit -am "feat(product): gallery, size selector, size guide, add to cart, accordions"`

### Task 4.5: AR Modal (mock)

**Files:** `components/ar/ARModal.tsx`, `components/product/ARButton.tsx`

- [ ] **Step 1:** Положить `public/photos/ar-mock/ring-on-hand.jpg` (composite-фото руки с кольцом, можно временно взять стоковое из Unsplash «hand with ring»). Для earrings и necklaces можно использовать одно общее изображение или подготовить отдельные.

- [ ] **Step 2:** `components/ar/ARModal.tsx`:
```tsx
'use client'
import Image from 'next/image'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/lib/store/cart'
import type { Translations } from '@/lib/i18n/types'
import type { Product } from '@/lib/mocks/products'

export function ARModal({ open, onClose, product, t, selectedSize }: { open: boolean; onClose: () => void; product: Product; t: Translations; selectedSize: number | null }) {
  const add = useCart((s) => s.add)
  const mockImage = product.category === 'earrings' ? '/photos/ar-mock/earring-on-ear.jpg' : product.category === 'rings' ? '/photos/ar-mock/ring-on-hand.jpg' : '/photos/ar-mock/chain-on-neck.jpg'
  function addToCart() {
    add({ sku: product.sku, qty: 1, size: selectedSize ?? undefined })
    onClose()
  }
  return (
    <Modal open={open} onClose={onClose} ariaLabel={t.ar.title} className="max-w-5xl">
      <div className="relative aspect-video bg-bg-warm">
        <Image src={mockImage} alt="AR mock" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-12 border border-gold/60 animate-pulse pointer-events-none">
          <span className="absolute -top-px -left-px w-6 h-6 border-l border-t border-gold" />
          <span className="absolute -top-px -right-px w-6 h-6 border-r border-t border-gold" />
          <span className="absolute -bottom-px -left-px w-6 h-6 border-l border-b border-gold" />
          <span className="absolute -bottom-px -right-px w-6 h-6 border-r border-b border-gold" />
        </div>
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-bg/80 border border-gold-dim text-[10px] tracking-caps uppercase text-gold">
          {t.ar.statusNote}
        </div>
      </div>
      <div className="p-6 flex flex-col sm:flex-row gap-4">
        <Button variant="outline" onClick={() => alert('Mock photo capture')} fullWidth>{t.ar.takePhoto}</Button>
        <Button onClick={addToCart} fullWidth>{t.ar.addToCart}</Button>
      </div>
    </Modal>
  )
}
```

- [ ] **Step 3:** `components/product/ARButton.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { Camera } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ARModal } from '@/components/ar/ARModal'
import type { Translations } from '@/lib/i18n/types'
import type { Product } from '@/lib/mocks/products'

export function ARButton({ product, t, selectedSize }: { product: Product; t: Translations; selectedSize: number | null }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" size="lg" fullWidth onClick={() => setOpen(true)}>
        <Camera className="w-4 h-4" strokeWidth={1} /> {t.product.tryAR}
      </Button>
      <ARModal open={open} onClose={() => setOpen(false)} product={product} t={t} selectedSize={selectedSize} />
    </>
  )
}
```

- [ ] **Step 4:** Commit: `git commit -am "feat(ar): mock AR modal with composite photo and pulsing scan frame"`

### Task 4.6: Product page — сборка

**Files:** `app/catalog/[sku]/page.tsx`, `components/product/ProductDetail.tsx`

- [ ] **Step 1:** Состояние размера живёт в клиентской обёртке. `components/product/ProductDetail.tsx`:
```tsx
'use client'
import { useState } from 'react'
import type { Product } from '@/lib/mocks/products'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Gallery } from './Gallery'
import { SizeSelector } from './SizeSelector'
import { SizeGuideDrawer } from './SizeGuideDrawer'
import { AddToCartButton } from './AddToCartButton'
import { ARButton } from './ARButton'
import { ProductInfoAccordions } from './ProductInfoAccordions'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils/format'

export function ProductDetail({ product, t, locale }: { product: Product; t: Translations; locale: Locale }) {
  const [size, setSize] = useState<number | null>(null)
  const requireSize = !!product.sizes && product.sizes.length > 0
  return (
    <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-7">
        <Gallery images={product.images} alt={product.name[locale]} />
      </div>
      <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
        <p className="text-[11px] tracking-caps uppercase text-ink-dim">{t.product.sku}: {product.sku}</p>
        <h1 className="mt-3 font-light text-[clamp(28px,3.5vw,40px)] tracking-display leading-tight">{product.name[locale]}</h1>
        <div className="mt-5 flex items-center gap-3">
          <p className="text-[24px] text-gold font-medium tracking-caps">{formatPrice(product.priceUSD, locale)}</p>
          {product.arReady && <Badge variant="gold">{t.product.arBadge}</Badge>}
          {product.inStock ? <Badge variant="success">{t.product.inStock}</Badge> : <Badge variant="danger">{t.product.outOfStock}</Badge>}
        </div>

        {requireSize && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] tracking-caps uppercase text-ink-dim">{t.catalog.size}</span>
              <SizeGuideDrawer t={t} />
            </div>
            <SizeSelector sizes={product.sizes!} value={size} onChange={setSize} />
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3">
          <AddToCartButton sku={product.sku} size={size} t={t} requireSize={requireSize} />
          <ARButton product={product} t={t} selectedSize={size} />
        </div>

        <div className="mt-12">
          <ProductInfoAccordions product={product} t={t} locale={locale} />
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2:** `app/catalog/[sku]/page.tsx`:
```tsx
import { notFound } from 'next/navigation'
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { ProductDetail } from '@/components/product/ProductDetail'
import { ProductCard } from '@/components/catalog/ProductCard'
import { getProduct, products } from '@/lib/mocks/products'

export function generateStaticParams() {
  return products.map((p) => ({ sku: p.sku }))
}

export default function ProductPageRU({ params }: { params: { sku: string } }) {
  const product = getProduct(params.sku)
  if (!product) notFound()
  const related = products.filter((p) => p.category === product.category && p.sku !== product.sku).slice(0, 4)
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <ProductDetail product={product} t={ru} locale="ru" />
        <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-16 border-t border-line">
          <h2 className="text-[12px] tracking-caps uppercase text-ink-dim mb-8">{ru.product.youMightLike}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {related.map((p) => <ProductCard key={p.sku} product={p} locale="ru" />)}
          </div>
        </section>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 3:** Smoke: открыть `/catalog/MG-R-001` — карточка должна рендериться, селектор размера менять состояние, AR-кнопка открывать модалку, Add to cart обновлять счётчик в шапке.

- [ ] **Step 4:** Commit: `git commit -am "feat(product): assembled product page with sticky info panel + related"`

---

## Phase 5 — Cart + Checkout (Golden Path 1 finish)

### Task 5.1: Cart page

**Files:** `app/cart/page.tsx`, `components/cart/CartList.tsx`, `components/cart/OrderSummary.tsx`

- [ ] **Step 1:** `components/cart/OrderSummary.tsx`:
```tsx
'use client'
import Link from 'next/link'
import { useCart } from '@/lib/store/cart'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils/format'
import type { Translations, Locale } from '@/lib/i18n/types'

export function OrderSummary({ t, locale, ctaHref, ctaLabel }: { t: Translations; locale: Locale; ctaHref?: string; ctaLabel?: string }) {
  const subtotal = useCart((s) => s.totalUSD())
  const free = subtotal >= 200
  const shipping = free ? 0 : 25
  const total = subtotal + shipping
  return (
    <aside className="border border-line bg-bg-elev p-6 sticky top-24 space-y-4">
      <div className="flex justify-between text-[13px]">
        <span className="text-ink-dim">{t.cart.subtotal}</span>
        <span>{formatPrice(subtotal, locale)}</span>
      </div>
      <div className="flex justify-between text-[13px]">
        <span className="text-ink-dim">{t.cart.shipping}</span>
        <span className={free ? 'text-success' : ''}>{free ? t.cart.shippingFree : formatPrice(shipping, locale)}</span>
      </div>
      <div className="border-t border-line pt-4 flex justify-between text-[14px] tracking-caps uppercase">
        <span>{t.cart.total}</span>
        <span className="text-gold">{formatPrice(total, locale)}</span>
      </div>
      {ctaHref && ctaLabel && (
        <Link href={ctaHref}><Button fullWidth size="lg">{ctaLabel}</Button></Link>
      )}
    </aside>
  )
}
```

- [ ] **Step 2:** `components/cart/CartList.tsx`:
```tsx
'use client'
import Image from 'next/image'
import { Minus, Plus, X } from 'lucide-react'
import { useCart } from '@/lib/store/cart'
import { products } from '@/lib/mocks/products'
import { formatPrice } from '@/lib/utils/format'
import type { Translations, Locale } from '@/lib/i18n/types'

export function CartList({ t, locale }: { t: Translations; locale: Locale }) {
  const items = useCart((s) => s.items)
  const update = useCart((s) => s.updateQty)
  const remove = useCart((s) => s.remove)
  if (items.length === 0) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-script text-[clamp(48px,7vw,96px)] text-gold">{t.cart.empty}</h2>
        <a href={locale === 'en' ? '/en/catalog' : '/catalog'} className="mt-8 inline-block text-[12px] tracking-caps uppercase text-gold underline underline-offset-4 hover:text-gold-light transition-colors">{t.cart.emptyCTA}</a>
      </div>
    )
  }
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => {
        const product = products.find((p) => p.sku === item.sku)
        if (!product) return null
        return (
          <li key={`${item.sku}-${item.size ?? 'one'}`} className="py-6 flex gap-6">
            <div className="relative w-24 h-32 bg-bg-elev shrink-0">
              <Image src={product.images[0] ?? '/photos/placeholder.jpg'} alt={product.name[locale]} fill sizes="96px" className="object-cover" />
            </div>
            <div className="flex-1 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[14px]">{product.name[locale]}</h3>
                  <p className="text-[11px] tracking-caps uppercase text-ink-dim mt-1">{product.sku}{item.size ? ` · ${t.catalog.size} ${item.size}` : ''}</p>
                </div>
                <button onClick={() => remove(item.sku, item.size)} aria-label={t.cart.remove} className="text-ink-mute hover:text-danger transition-colors"><X className="w-4 h-4" strokeWidth={1} /></button>
              </div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center border border-line">
                  <button onClick={() => update(item.sku, item.size, item.qty - 1)} aria-label="Decrease" className="w-9 h-9 flex items-center justify-center hover:text-gold transition-colors"><Minus className="w-3 h-3" strokeWidth={1.5} /></button>
                  <span className="w-9 text-center text-[13px]">{item.qty}</span>
                  <button onClick={() => update(item.sku, item.size, item.qty + 1)} aria-label="Increase" className="w-9 h-9 flex items-center justify-center hover:text-gold transition-colors"><Plus className="w-3 h-3" strokeWidth={1.5} /></button>
                </div>
                <span className="text-gold tracking-caps">{formatPrice(product.priceUSD * item.qty, locale)}</span>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
```

- [ ] **Step 3:** `app/cart/page.tsx`:
```tsx
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { CartList } from '@/components/cart/CartList'
import { OrderSummary } from '@/components/cart/OrderSummary'

export default function CartPageRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display mb-12">{ru.cart.title}</h1>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8"><CartList t={ru} locale="ru" /></div>
          <div className="lg:col-span-4"><OrderSummary t={ru} locale="ru" ctaHref="/checkout" ctaLabel={ru.cart.checkout} /></div>
        </div>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 4:** Smoke: добавить товар на странице товара → перейти в `/cart` → проверить что qty stepper работает, remove работает, итог пересчитывается.

- [ ] **Step 5:** Commit: `git commit -am "feat(cart): cart page with list and order summary"`

### Task 5.2: Checkout page (form + success state)

**Files:** `app/checkout/page.tsx`, `components/checkout/CheckoutFlow.tsx`

- [ ] **Step 1:** `components/checkout/CheckoutFlow.tsx` — клиентский компонент с двумя состояниями (form / success):
```tsx
'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { OrderSummary } from '@/components/cart/OrderSummary'
import { useCart } from '@/lib/store/cart'
import type { Translations, Locale } from '@/lib/i18n/types'

const DELIVERY = [
  { id: 'cdek', label: 'CDEK', sub: '7–14 days · Russia' },
  { id: 'dhl', label: 'DHL Express', sub: '3–5 days · Worldwide' },
  { id: 'boxberry', label: 'Boxberry', sub: '10–14 days · Russia' },
]
const PAYMENT = [
  { id: 'card', label: 'Card / Mir' },
  { id: 'sbp', label: 'SBP' },
]

function generateOrderId() {
  return 'MG-' + String(Math.floor(40000 + Math.random() * 9999)).padStart(5, '0')
}

export function CheckoutFlow({ t, locale }: { t: Translations; locale: Locale }) {
  const [delivery, setDelivery] = useState('cdek')
  const [payment, setPayment] = useState('card')
  const [orderId, setOrderId] = useState<string | null>(null)
  const clear = useCart((s) => s.clear)

  function placeOrder(e: React.FormEvent) {
    e.preventDefault()
    const id = generateOrderId()
    setOrderId(id)
    clear()
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (orderId) {
    return (
      <div className="py-24 text-center max-w-2xl mx-auto">
        <h2 className="font-script text-[clamp(64px,9vw,120px)] text-gold leading-none">{t.checkout.orderSuccessHeading}</h2>
        <p className="mt-8 text-ink text-lg">{t.checkout.orderSuccessBody(orderId)}</p>
        <div className="mt-12 inline-flex flex-col gap-2 border border-gold-dim px-8 py-6 text-left">
          <span className="text-[11px] tracking-caps uppercase text-ink-dim">{t.account.orderStatus}</span>
          <span className="text-gold tracking-caps text-[14px]">{t.account.statusProcessing}</span>
        </div>
        <div className="mt-12">
          <Link href={locale === 'en' ? '/en/catalog' : '/catalog'}><Button variant="outline" size="lg">{t.checkout.continueShopping}</Button></Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={placeOrder} className="grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-8 space-y-12">
        <section>
          <h2 className="text-[14px] tracking-caps uppercase text-ink-dim mb-6">{t.checkout.address}</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Name" name="name" required />
            <Input label="Phone" name="phone" required />
            <Input label="City" name="city" required />
            <Input label="Postal" name="postal" required />
            <div className="col-span-2"><Input label="Address" name="address" required /></div>
          </div>
        </section>
        <section>
          <h2 className="text-[14px] tracking-caps uppercase text-ink-dim mb-6">{t.checkout.delivery}</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {DELIVERY.map((d) => (
              <label key={d.id} className={`cursor-pointer border p-4 transition-colors ${delivery === d.id ? 'border-gold' : 'border-line hover:border-gold-dim'}`}>
                <input type="radio" name="delivery" value={d.id} checked={delivery === d.id} onChange={() => setDelivery(d.id)} className="sr-only" />
                <span className={`block text-[13px] tracking-caps uppercase ${delivery === d.id ? 'text-gold' : ''}`}>{d.label}</span>
                <span className="block text-[11px] text-ink-dim mt-1">{d.sub}</span>
              </label>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-[14px] tracking-caps uppercase text-ink-dim mb-6">{t.checkout.payment}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {PAYMENT.map((p) => (
              <label key={p.id} className={`cursor-pointer border p-4 transition-colors ${payment === p.id ? 'border-gold' : 'border-line hover:border-gold-dim'}`}>
                <input type="radio" name="payment" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} className="sr-only" />
                <span className={`text-[13px] tracking-caps uppercase ${payment === p.id ? 'text-gold' : ''}`}>{p.label}</span>
              </label>
            ))}
          </div>
        </section>
        <Button type="submit" size="lg" fullWidth>{t.checkout.placeOrder}</Button>
      </div>
      <div className="lg:col-span-4"><OrderSummary t={t} locale={locale} /></div>
    </form>
  )
}
```

- [ ] **Step 2:** `app/checkout/page.tsx`:
```tsx
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { CheckoutFlow } from '@/components/checkout/CheckoutFlow'

export default function CheckoutRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display mb-12">{ru.checkout.title}</h1>
        <CheckoutFlow t={ru} locale="ru" />
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 3:** Smoke: пройти полный путь Home → Catalog → Product → Add to cart → Cart → Checkout → Place order → success-state «Teşekkürler».

- [ ] **Step 4:** Commit: `git commit -am "feat(checkout): one-page checkout with form -> success state"`

---

## Phase 6 — Heritage Layer

### Task 6.1: Saray Collection page

**Files:** `app/collections/saray/page.tsx`, `components/saray/HeritageScrollSection.tsx`

- [ ] **Step 1:** Положить в `public/photos/saray/` 6+ фото: `palace-hero.jpg` (1920×1080), `quote-1.jpg`, `quote-2.jpg`, `interior.jpg`, `craft.jpg` (1200×800).

- [ ] **Step 2:** `components/saray/HeritageScrollSection.tsx`:
```tsx
import Image from 'next/image'
import { HairlineDivider } from '@/components/ui/HairlineDivider'

type Section = { quote: string; body: string; image: string; align: 'left' | 'right' }

export function HeritageScrollSection({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-24">
      {sections.map((s, idx) => (
        <div key={idx}>
          <div className={`grid md:grid-cols-2 gap-12 items-center ${s.align === 'right' ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <div className="relative aspect-[4/5]">
              <Image src={s.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div>
              <p className="font-script text-[clamp(40px,5vw,80px)] text-gold leading-tight">«{s.quote}»</p>
              <p className="mt-8 text-ink-dim leading-relaxed text-[15px]">{s.body}</p>
            </div>
          </div>
          {idx < sections.length - 1 && <HairlineDivider withDiamond />}
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 3:** `app/collections/saray/page.tsx`:
```tsx
import Image from 'next/image'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { ProductCard } from '@/components/catalog/ProductCard'
import { HeritageScrollSection } from '@/components/saray/HeritageScrollSection'
import { Button } from '@/components/ui/Button'
import { getProductsByCollection } from '@/lib/mocks/products'

export default function SarayRU() {
  const items = getProductsByCollection('saray')
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <section className="relative h-[88vh] min-h-[600px] overflow-hidden">
          <Image src="/photos/saray/palace-hero.jpg" alt="Saray collection" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/30 to-bg" />
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "url('/photos/ottoman-pattern.svg')", backgroundSize: '320px' }} aria-hidden />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
            <p className="text-[12px] tracking-caps uppercase text-gold mb-6">{ru.saray.pageSubtitle}</p>
            <h1 className="font-script text-[clamp(96px,18vw,240px)] text-gold leading-none">{ru.saray.teaserTitle}</h1>
          </div>
        </section>

        <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24">
          <HeritageScrollSection
            sections={[
              { quote: 'Османская империя оставила нам не только дворцы', body: 'Каждое изделие коллекции Saray вдохновлено орнаментами Топкапы и Долмабахче. Мы переосмысливаем эти узоры в современном языке.', image: '/photos/saray/interior.jpg', align: 'left' },
              { quote: 'Ручная работа на Гранд-базаре', body: 'Наши мастера используют традиционные техники чеканки и филиграни. На каждое изделие уходит от трёх до десяти дней.', image: '/photos/saray/craft.jpg', align: 'right' },
              { quote: 'Только золото 22 ayar', body: 'Saray — это самая высокая проба турецкого золота. Глубокий тёплый оттенок, мягкость материала, особая аура.', image: '/photos/saray/quote-1.jpg', align: 'left' },
            ]}
          />
        </section>

        <section className="bg-bg-warm py-24">
          <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16">
            <h2 className="font-light text-[clamp(28px,4vw,48px)] tracking-display mb-12 text-center">Изделия коллекции</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12">
              {items.map((p, idx) => (
                <div key={p.sku} className={idx % 2 === 1 ? 'lg:translate-y-12' : ''}>
                  <ProductCard product={p} locale="ru" />
                </div>
              ))}
            </div>
            <div className="mt-16 text-center">
              <Link href="/catalog?collection=saray"><Button variant="outline" size="lg">{ru.saray.ctaCatalog}</Button></Link>
            </div>
          </div>
        </section>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 4:** Commit: `git commit -am "feat(saray): heritage collection page with parallax storytelling"`

### Task 6.2: About page

**Files:** `app/about/page.tsx`

- [ ] **Step 1:** Положить `public/photos/about/workshop.jpg`, `master.jpg`, `bazaar.jpg`.

- [ ] **Step 2:** Создать:
```tsx
import Image from 'next/image'
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { HairlineDivider } from '@/components/ui/HairlineDivider'

export default function AboutRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <Image src="/photos/about/workshop.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/30 to-bg" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h1 className="font-script text-[clamp(64px,10vw,144px)] text-gold leading-none">{ru.about.title}</h1>
          </div>
        </section>
        <section className="max-w-2xl mx-auto px-6 py-24 text-center">
          <p className="text-ink leading-relaxed text-[18px]">{ru.about.lead}</p>
        </section>
        <HairlineDivider withDiamond className="max-w-2xl mx-auto" />
        <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5]"><Image src="/photos/about/master.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
          <div>
            <p className="font-script text-[clamp(40px,5vw,80px)] text-gold leading-tight">«Каждое украшение — это история, которая живёт дольше нас»</p>
            <p className="mt-6 text-[12px] tracking-caps uppercase text-ink-dim">— Mehmet Usta, мастер с 30-летним опытом</p>
          </div>
        </section>
        <section className="bg-bg-warm py-24 text-center">
          <h2 className="font-light text-[clamp(28px,4vw,48px)] tracking-display">{ru.about.visitUs}</h2>
          <p className="mt-6 text-ink-dim">{ru.about.address}</p>
          <div className="mt-12 max-w-3xl mx-auto px-6">
            <div className="relative aspect-[16/9]"><Image src="/photos/about/bazaar.jpg" alt="Grand Bazaar" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" /></div>
          </div>
        </section>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat(about): heritage longread with quote and visit info"`

---

## Phase 7 — Gift Finder + Account

### Task 7.1: Gift Finder quiz

**Files:** `app/gift/page.tsx`, `components/gift/GiftQuiz.tsx`

- [ ] **Step 1:** `components/gift/GiftQuiz.tsx`:
```tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import type { Translations, Locale } from '@/lib/i18n/types'

const FOR_OPTIONS = [
  { id: 'wife', img: '/photos/gift/wife.jpg' },
  { id: 'mother', img: '/photos/gift/mother.jpg' },
  { id: 'daughter', img: '/photos/gift/daughter.jpg' },
  { id: 'friend', img: '/photos/gift/friend.jpg' },
  { id: 'self', img: '/photos/gift/self.jpg' },
] as const
const BUDGETS = [
  { id: 'low', label: '< $300', filter: 'maxPrice=300' },
  { id: 'mid', label: '$300–800', filter: 'maxPrice=800' },
  { id: 'high', label: '$800–1500', filter: 'maxPrice=1500' },
  { id: 'lux', label: '$1500+', filter: 'minPrice=1500' },
] as const
const OCCASIONS = ['anniversary', 'birthday', 'wedding', 'justBecause'] as const

type ForKey = typeof FOR_OPTIONS[number]['id']
type OccKey = typeof OCCASIONS[number]

export function GiftQuiz({ t, locale }: { t: Translations; locale: Locale }) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [forKey, setForKey] = useState<ForKey | null>(null)
  const [budget, setBudget] = useState<typeof BUDGETS[number]['id'] | null>(null)
  const [occasion, setOccasion] = useState<OccKey | null>(null)

  function finish() {
    const params = new URLSearchParams({ gift: 'true' })
    if (forKey) params.set('for', forKey)
    if (occasion) params.set('occasion', occasion)
    const prefix = locale === 'en' ? '/en' : ''
    router.push(`${prefix}/catalog?${params.toString()}`)
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="h-px bg-line relative mb-12">
        <div className="absolute top-0 left-0 h-px bg-gold transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
      </div>
      <p className="text-[11px] tracking-caps uppercase text-ink-dim text-center mb-8">{step}/3</p>

      {step === 1 && (
        <>
          <h2 className="font-light text-[clamp(28px,4vw,40px)] tracking-display text-center mb-12">{t.gift.step1}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {FOR_OPTIONS.map((f) => (
              <button key={f.id} onClick={() => { setForKey(f.id); setStep(2) }} className={`aspect-[3/4] border transition-colors ${forKey === f.id ? 'border-gold' : 'border-line hover:border-gold-dim'}`}>
                <span className="text-[13px] tracking-caps uppercase">{t.gift.for[f.id]}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="font-light text-[clamp(28px,4vw,40px)] tracking-display text-center mb-12">{t.gift.step2}</h2>
          <div className="grid grid-cols-2 gap-4">
            {BUDGETS.map((b) => (
              <button key={b.id} onClick={() => { setBudget(b.id); setStep(3) }} className={`h-16 border text-[13px] tracking-caps uppercase transition-colors ${budget === b.id ? 'border-gold text-gold' : 'border-line hover:border-gold-dim'}`}>
                {b.label}
              </button>
            ))}
          </div>
          <div className="mt-12 flex justify-between">
            <Button variant="ghost" onClick={() => setStep(1)}>{t.gift.back}</Button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 className="font-light text-[clamp(28px,4vw,40px)] tracking-display text-center mb-12">{t.gift.step3}</h2>
          <div className="grid grid-cols-2 gap-4">
            {OCCASIONS.map((o) => (
              <button key={o} onClick={() => setOccasion(o)} className={`h-16 border text-[13px] tracking-caps uppercase transition-colors ${occasion === o ? 'border-gold text-gold' : 'border-line hover:border-gold-dim'}`}>
                {t.gift.occasion[o]}
              </button>
            ))}
          </div>
          <div className="mt-12 flex justify-between gap-4">
            <Button variant="ghost" onClick={() => setStep(2)}>{t.gift.back}</Button>
            <Button onClick={finish} disabled={!occasion}>{t.gift.seeSuggestions}</Button>
          </div>
        </>
      )}
    </div>
  )
}
```

- [ ] **Step 2:** `app/gift/page.tsx`:
```tsx
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { GiftQuiz } from '@/components/gift/GiftQuiz'

export default function GiftRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <section className="text-center py-16 px-6">
          <h1 className="font-script text-[clamp(64px,10vw,144px)] text-gold leading-none">{ru.gift.title}</h1>
        </section>
        <GiftQuiz t={ru} locale="ru" />
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat(gift): 3-step quiz with progress and redirect to filtered catalog"`

### Task 7.2: Account page

**Files:** `app/account/page.tsx`, `components/account/AccountSidebar.tsx`, `components/account/OrderListItem.tsx`

- [ ] **Step 1:** `components/account/AccountSidebar.tsx`:
```tsx
import type { Translations } from '@/lib/i18n/types'

const ITEMS: (keyof Translations['account'])[] = ['orders', 'addresses', 'wishlist', 'settings']

export function AccountSidebar({ t, active }: { t: Translations; active: typeof ITEMS[number] }) {
  return (
    <aside className="space-y-3">
      {ITEMS.map((key) => (
        <button key={key} className={`block w-full text-left text-[12px] tracking-caps uppercase transition-colors ${active === key ? 'text-gold' : 'text-ink-dim hover:text-ink'}`} disabled={key !== 'orders'}>
          {t.account[key]}
        </button>
      ))}
    </aside>
  )
}
```

- [ ] **Step 2:** `components/account/OrderListItem.tsx`:
```tsx
import Image from 'next/image'
import { products } from '@/lib/mocks/products'
import type { Order } from '@/lib/mocks/orders'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils/format'

const STATUS_VARIANT = { processing: 'gold', shipped: 'mute', delivered: 'success' } as const

export function OrderListItem({ order, t, locale }: { order: Order; t: Translations; locale: Locale }) {
  const first = products.find((p) => p.sku === order.items[0]?.sku)
  const statusLabel = t.account[`status${order.status[0].toUpperCase()}${order.status.slice(1)}` as keyof Translations['account']] as string
  return (
    <article className="border border-line p-6 flex flex-col sm:flex-row gap-6">
      <div className="relative w-24 h-32 bg-bg-elev shrink-0">
        {first && <Image src={first.images[0] ?? '/photos/placeholder.jpg'} alt="" fill sizes="96px" className="object-cover" />}
      </div>
      <div className="flex-1">
        <div className="flex flex-wrap gap-3 items-center">
          <h3 className="text-[14px] tracking-caps uppercase">{t.account.orderId} {order.id}</h3>
          <Badge variant={STATUS_VARIANT[order.status]}>{statusLabel}</Badge>
        </div>
        <p className="mt-1 text-[12px] tracking-caps uppercase text-ink-dim">{order.date} · {order.items.length} {t.catalog.resultsCount(order.items.length).split(' ').slice(1).join(' ')}</p>
        <p className="mt-3 text-gold tracking-caps">{formatPrice(order.totalUSD, locale)}</p>
      </div>
    </article>
  )
}
```

- [ ] **Step 3:** `app/account/page.tsx`:
```tsx
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { AccountSidebar } from '@/components/account/AccountSidebar'
import { OrderListItem } from '@/components/account/OrderListItem'
import { orders } from '@/lib/mocks/orders'
import { mockUser } from '@/lib/mocks/user'

export default function AccountRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <header className="mb-12">
          <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display">{ru.account.title}</h1>
          <p className="mt-2 text-[12px] tracking-caps uppercase text-ink-dim">{mockUser.name} · {mockUser.email}</p>
        </header>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3"><AccountSidebar t={ru} active="orders" /></div>
          <div className="lg:col-span-9 space-y-6">
            {orders.map((o) => <OrderListItem key={o.id} order={o} t={ru} locale="ru" />)}
          </div>
        </div>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
```

- [ ] **Step 4:** Commit: `git commit -am "feat(account): orders list view (mocked)"`

---

## Phase 8 — EN Mirror

### Task 8.1: Зеркальные EN-маршруты

**Files:** `app/en/layout.tsx`, `app/en/page.tsx`, `app/en/catalog/page.tsx`, `app/en/catalog/[sku]/page.tsx`, `app/en/collections/saray/page.tsx`, `app/en/cart/page.tsx`, `app/en/checkout/page.tsx`, `app/en/account/page.tsx`, `app/en/about/page.tsx`, `app/en/gift/page.tsx`

- [ ] **Step 1:** `app/en/layout.tsx` — переключить `data-locale` через скрипт. Проще не делать отдельный layout, а передавать `locale="en"` в Nav/Footer/translations en. Тогда отдельный layout не нужен.

- [ ] **Step 2:** Для каждого RU-page создать аналог под `/en/...` который импортирует `en` вместо `ru` и передаёт `locale="en"`. Примеры:

`app/en/page.tsx`:
```tsx
import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { CategoriesStrip } from '@/components/sections/CategoriesStrip'
import { SarayTeaser } from '@/components/sections/SarayTeaser'
import { ARPromoBlock } from '@/components/sections/ARPromoBlock'
import { EditorialStory } from '@/components/sections/EditorialStory'

export default function HomeEN() {
  return (
    <>
      <NavSection t={en} locale="en" />
      <main>
        <HeroSection t={en} locale="en" />
        <CategoriesStrip t={en} locale="en" />
        <SarayTeaser t={en} locale="en" />
        <ARPromoBlock t={en} />
        <EditorialStory t={en} />
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
```

Аналогично для остальных EN-маршрутов — копируем RU и заменяем 2 строки: импорт `en` и `locale="en"`. Маршрут продукта `app/en/catalog/[sku]/page.tsx` точно так же — `getProduct(params.sku)` и `locale="en"`.

- [ ] **Step 3:** Smoke: открыть `/en`, `/en/catalog`, `/en/catalog/MG-R-001`, `/en/cart`, `/en/checkout`, `/en/about`, `/en/collections/saray`, `/en/gift`, `/en/account` — все должны рендериться на английском, переключатель языка в Nav должен работать.

- [ ] **Step 4:** Commit: `git commit -am "feat(i18n): EN mirror routes for all 10 screens"`

### Task 8.2: Установить `data-locale` через скрипт при навигации

**Files:** `components/layout/LocaleSync.tsx`, `app/layout.tsx`

- [ ] **Step 1:** При SSR `data-locale` фиксирован, но при клиентской навигации между `/` и `/en` нужно синхронизировать. Создать `components/layout/LocaleSync.tsx`:
```tsx
'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export function LocaleSync() {
  const pathname = usePathname()
  useEffect(() => {
    const locale = pathname.startsWith('/en') ? 'en' : 'ru'
    document.documentElement.dataset.locale = locale
    document.documentElement.lang = locale
    try { localStorage.setItem('milagold.locale', locale) } catch {}
  }, [pathname])
  return null
}
```

- [ ] **Step 2:** Вставить в `app/layout.tsx` сразу после `<body>`:
```tsx
import { LocaleSync } from '@/components/layout/LocaleSync'
// ...
<body className="font-sans bg-bg text-ink antialiased min-h-screen">
  <LocaleSync />
  {children}
</body>
```

- [ ] **Step 3:** Commit: `git commit -am "feat(i18n): client-side locale sync on route change"`

---

## Phase 9 — Polish, Deploy, Docs

### Task 9.1: framer-motion fade-in для секций

**Files:** `components/ui/FadeIn.tsx`, точечные обёртки в секциях

- [ ] **Step 1:** Создать `components/ui/FadeIn.tsx`:
```tsx
'use client'
import { motion } from 'framer-motion'

export function FadeIn({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 2:** Обернуть `SarayTeaser`, `ARPromoBlock`, `EditorialStory`, секции продуктов в Saray/About — подменить корневой элемент на `<FadeIn>`. Не оборачивать Hero (он сразу виден) и Catalog grid (фейд-каскад на 30 карточках — overkill).

- [ ] **Step 3:** Smoke: проверить что секции появляются с лёгким fade при скролле.

- [ ] **Step 4:** Commit: `git commit -am "feat(polish): fade-in on scroll for editorial sections"`

### Task 9.2: notFound + placeholder и error-страницы

**Files:** `app/not-found.tsx`, `public/photos/placeholder.jpg`

- [ ] **Step 1:** Если ещё нет — положить `public/photos/placeholder.jpg` (тёмное фото-заглушка с текстом «Image coming soon» или просто тёмно-серый прямоугольник 800×1000).

- [ ] **Step 2:** `app/not-found.tsx`:
```tsx
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="font-script text-[clamp(96px,14vw,200px)] text-gold leading-none">404</h1>
      <p className="mt-6 text-ink-dim">Page not found</p>
      <Link href="/" className="mt-12"><Button variant="outline" size="lg">Go home</Button></Link>
    </main>
  )
}
```

- [ ] **Step 3:** Commit: `git commit -am "feat: 404 page + placeholder image"`

### Task 9.3: README.md

**Files:** `README.md`

- [ ] **Step 1:** Создать:
```markdown
# Mila Gold — Prototype

Кликабельный прототип ювелирного интернет-магазина Mila Gold для демо клиенту.

**Live preview:** https://milagold-prototype.vercel.app

## Стек

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Zustand (cart) + framer-motion (animations) + lucide-react (icons)
- Шрифты: Montserrat (next/font/google) + Allura (heritage script, временный fallback на Miama Nueva)
- Деплой: Vercel preview

## Команды

\`\`\`bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # запуск production-сборки локально
\`\`\`

## Скоуп прототипа

10 экранов, два языка (RU/EN), mock-данные на 30 товаров. AR — mock-модалка (реальный AR в MVP).
Подробности: `docs/superpowers/specs/2026-04-27-milagold-prototype-design.md`.

## Структура

См. спеку в `docs/superpowers/specs/`.
```

- [ ] **Step 2:** Commit: `git commit -am "docs: README"`

### Task 9.4: CLAUDE.md адаптированный из erohin-m.pro

**Files:** `CLAUDE.md`

- [ ] **Step 1:** Создать `CLAUDE.md` с правилами проекта (брать как основу erohin-m.pro CLAUDE.md, адаптировать под прототип):
```markdown
# CLAUDE.md — Mila Gold · Prototype

## Проект

Кликабельный прототип интернет-магазина Mila Gold для демо клиенту. Mock-данные, без бэкенда. Цель — собрать обратную связь по дизайну и customer journey до утверждения финального ТЗ MVP.

**Стек:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Zustand · framer-motion
**Шрифты:** Montserrat · Allura (script — временный fallback вместо Miama Nueva)
**Деплой:** Vercel preview (`milagold-prototype`)
**Локали:** `/` (RU) · `/en/` (EN)
**Темы:** тёмная (по умолчанию) · светлая (переключатель)

## Жёсткие правила

1. **Это прототип, не продакшн.** Все данные — mock в `lib/mocks/`. Никаких подключений к реальным API.
2. **Mock-фото с конкурентов** в `public/photos/products/` — для прототипа, не для публичного запуска. Перед реальным релизом — заменить на фото клиента.
3. **CLAUDE.md — живой документ.** Изменилась структура / стек / скоуп → поправить.
4. **Context7 — обязательный первый шаг для любого API библиотеки** (Next.js, Tailwind, Zustand, framer-motion). Не доверять знаниям модели.
5. **Дизайн — главный приоритет.** Editorial luxury (тёмный графит + золото из брендбука), не мобильный SaaS-стиль.
6. **Брендбук:** цвета `#F0BB53` (Pantone 1225) + `#FFD47E` (Pantone 134), Montserrat (Light/Regular/Semibold/Bold + Italic) + Miama Nueva (script для коллекции Saray и hero-цитат).

## Команды

\`\`\`bash
npm run dev              # dev-сервер
npm run build            # production build
npm start                # production локально
npx vercel               # ручной deploy preview
\`\`\`

## Архитектура

См. спеку: `docs/superpowers/specs/2026-04-27-milagold-prototype-design.md`.
План реализации: `docs/superpowers/plans/2026-04-27-milagold-prototype-build.md`.

## Дизайн-токены

\`\`\`css
/* Тёмная тема (default) */
--bg: #0A0907    --bg-elev: #14110D   --bg-warm: #1C1812
--ink: #F5EFE3   --ink-dim: #A89F8C   --ink-mute: #6B6354
--gold: #F0BB53  --gold-light: #FFD47E --gold-dim: #8C6E32
--line: #2A241B  --success: #A8C99A   --danger: #C97B68

/* Светлая тема */
--bg: #FAF6EE    --ink: #1A1612       --gold: #B89030
\`\`\`

## SDLC прототипа

1. **Скоуп зафиксирован в спеке.** Любое расширение — через обновление спеки + согласование с заказчиком.
2. **Ветки:**
   - `main` — авто-деплой на Vercel preview
   - `feature/<slug>` — фичи (мерж в main через PR или напрямую для прототипа)
3. **Коммиты:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`)
4. **Проверка перед демо:**
   - [ ] Все 4 golden paths работают (Discovery→Buy / Saray / Gift / Account)
   - [ ] RU и EN корректны
   - [ ] Нет консольных ошибок
   - [ ] Lighthouse Performance ≥ 80 (mobile)
   - [ ] Vercel preview задеплоен

## Скоуп прототипа

10 экранов: Home, Catalog, Product, AR Modal, Saray Collection, Gift Finder, Cart, Checkout, Account, About × RU/EN.

## Out of scope прототипа (см. backlog для MVP)

- Реальный AR-трекинг (MediaPipe/Banuba)
- Реальный бэкенд + API
- Авторизация
- Реальные платежи
- TR-локаль (расширяемая архитектура заложена)
- Админка / Лояльность / B2B / ERP

## Что НЕ сделано (на момент инициализации)

- [ ] Финальные фото клиента (используем mock)
- [ ] Лицензионный шрифт Miama Nueva (используем Allura как fallback)
- [ ] Реальный AR (используем composite-фото в модалке)

## Контакты

- Заказчик: Mila Gold (Стамбул)
- Команда: Максим Ерохин
- Demo URL: `https://milagold-prototype.vercel.app`
```

- [ ] **Step 2:** Commit: `git commit -am "docs: project CLAUDE.md adapted from erohin-m.pro"`

### Task 9.5: GitHub repo + Vercel deploy

**Files:** `.gitignore`, `.vercelignore`

- [ ] **Step 1:** Дополнить `.gitignore`:
```
.vercel
.env*.local
.next
node_modules
out
public/photos/products/MOCK_NOTICE.txt
```

- [ ] **Step 2:** README в `public/photos/products/MOCK_NOTICE.txt`:
```
MOCK DATA — for prototype only.
Replace with client photos before public launch.
Sources: atasay.com, sokolov.ru (used for prototype demo).
```

- [ ] **Step 3:** Создать GitHub repo:
```bash
gh repo create SigmeD/milagold-prototype --private --source=. --remote=origin --push
```

- [ ] **Step 4:** Залинковать Vercel:
```bash
npx vercel link --yes --project milagold-prototype
npx vercel --prod=false
```
В Vercel UI убедиться что в Settings → Git production-branch = `main`, auto-deploy preview = on.

- [ ] **Step 5:** Проверить preview URL — открыть в браузере, пройти по всем 4 golden paths.

- [ ] **Step 6:** Commit `.vercel` НЕ коммитим (ID per-machine), но всё остальное:
```bash
git add -A
git commit -m "chore: deploy config"
git push
```

### Task 9.6: Финальный smoke + DoD checklist

- [ ] **Step 1:** Открыть Vercel preview URL. Пройти все golden paths:
  - **Path 1:** Home → Catalog → Product → AR Modal → Add to cart → Cart (qty stepper) → Checkout → Place order → Teşekkürler success state
  - **Path 2:** Home → клик на Saray teaser → Saray Collection → клик на product → Product page → AR Modal
  - **Path 3:** Home → клик на Gift → Gift Quiz (3 шага) → редирект в /catalog
  - **Path 4:** Nav → Account → видны 3 mock-заказа

- [ ] **Step 2:** Переключить язык в Nav → проверить что все экраны показывают EN-перевод.

- [ ] **Step 3:** Переключить тему → проверить что светлая тема корректна (хотя бы на главной и каталоге).

- [ ] **Step 4:** Lighthouse mobile на главной — Performance ≥ 80, Accessibility ≥ 90.

- [ ] **Step 5:** Открыть DevTools → Console → пройти по 4 экранам — не должно быть ошибок и предупреждений.

- [ ] **Step 6:** Финальный коммит и push:
```bash
git commit --allow-empty -m "chore: prototype ready for client demo"
git push
```

- [ ] **Step 7:** Отправить заказчику preview URL: `https://milagold-prototype.vercel.app`.

---

## Definition of Done (из спеки)

- [ ] Все 10 экранов открываются на desktop / tablet / mobile
- [ ] 4 golden paths работают end-to-end
- [ ] RU/EN переключатель работает на всех экранах
- [ ] Темизация (dark default) корректна
- [ ] Lighthouse Performance ≥ 80 mobile, Accessibility ≥ 90
- [ ] Нет консольных ошибок
- [ ] Vercel preview задеплоен и доступен
- [ ] CLAUDE.md актуален
- [ ] README.md с инструкцией запуска

---

## Что после демо клиенту (вне скоупа этого плана)

- Сбор обратной связи → решение по итогу:
  - **Apr ✓** → переход к финальному BRD/SRS, Discovery-этап завершён
  - **Apr/правки** → итерация прототипа на основе feedback
  - **Reject** → пересмотр визуальной концепции
- Замена mock-фото на фото клиента (когда заполнит каталог)
- Получение лицензионного Miama Nueva → замена Allura
- Создание реального AR-прототипа (отдельный трек, см. Master Plan)
