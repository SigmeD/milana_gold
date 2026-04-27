# Дизайн-спека: Mila Gold — кликабельный прототип для клиента

**Версия:** 1.0
**Дата:** 2026-04-27
**Автор:** Максим Ерохин + Claude
**Статус:** Утверждено к разработке

---

## 1. Цель

Разработать высокодетальный кликабельный прототип интернет-магазина Mila Gold для демо клиенту. Цель прототипа — собрать обратную связь по визуальной концепции, customer journey и функциональному скоупу до утверждения финального ТЗ MVP. Прототип на mock-данных, без бэкенда и реальных интеграций.

**Главный приоритет — дизайн.** Заказчик подчеркнул, что визуальная подача и эмоциональное впечатление — главный фактор успеха демо.

**Не цели:**
- Не запускать в продакшн (это демо, а не релиз)
- Не делать реальный AR (визуальная имитация в модалке)
- Не делать реальную оплату (mock success-state в чекауте)
- Не покрывать админку, лояльность, ERP — это вне варианта B (см. § 2)

---

## 2. Скоуп (вариант B из брейншторма)

**10 экранов + AR-модалка:**

| № | Экран | URL | Назначение |
|---|---|---|---|
| 1 | Home | `/` | Главная: hero, категории, тизер коллекции Saray, AR-промо, editorial story |
| 2 | Catalog | `/catalog` | Сетка товаров + sidebar с фильтрами |
| 3 | Product | `/catalog/[sku]` | Карточка с галереей, селектором размера, AR-кнопкой |
| 4 | AR Modal | overlay поверх Product | Mock примерки украшения через camera-stub |
| 5 | Saray Collection | `/collections/saray` | Heritage-лендинг с османскими акцентами |
| 6 | Gift Finder | `/gift` | Квиз-подборщик подарка → редирект в каталог с фильтрами |
| 7 | Cart | `/cart` | Список товаров + sticky OrderSummary |
| 8 | Checkout | `/checkout` | Одностраничный чекаут + success-state на той же странице |
| 9 | Account | `/account` | Mock-личный кабинет: 3 заказа, без редактирования |
| 10 | About | `/about` | Heritage-лонгрид о мастерской в Стамбуле |

**Зеркало EN:** все 10 маршрутов дублируются под `/en/...`

**Кликабельные сценарии (golden paths):**

```
1. Discovery → Buy:
   Home → Catalog → ProductCard → Product Page → AR Modal (close) →
     Add to Cart → Cart → Checkout → Success state

2. Heritage marketing:
   Home (Saray teaser) → Saray Collection → клик на изделие →
     Product Page → AR Modal

3. Gift purchase:
   Home (Gift CTA) → Gift Finder (3-step quiz) → Catalog (filtered)

4. Account check:
   Nav → Account → Order detail (mock)
```

**Что НЕ делаем:**
- Реальная авторизация (на /account входим через mock-кнопку, без формы логина)
- Реальный backend, API, БД
- Реальный AR-трекинг (модалка с заранее подготовленным composite-фото)
- Реальная оплата (success-state без перехода в платёжку)
- TR-локаль (только RU/EN; TR оставляем расширяемой архитектурой)
- Админка, лояльность, реферальная, B2B — вне скоупа прототипа

---

## 3. Технологический стек

| Слой | Технология | Версия | Обоснование |
|---|---|---|---|
| Framework | Next.js | 14 (App Router) | Совпадает с MVP-стеком, лучшая поддержка Vercel, Server Components |
| Язык | TypeScript | 5.x | Строгая типизация mock-данных и i18n |
| Стилизация | Tailwind CSS | 3.x | Быстрая итерация, кастомная тема под токены |
| Анимации | framer-motion | 11.x | Editorial fade+translate, минимум конфигурации |
| Состояние | Zustand + persist | 4.x | Корзина в localStorage, легче Redux |
| Иконки | lucide-react | latest | Тонкие line-style, попадают в editorial-вайб |
| Шрифты | next/font/google + next/font/local | — | Montserrat (Google) + Miama Nueva (woff2 локально) |
| Деплой | Vercel | — | Auto-deploy preview, ссылка для клиента |

**Без бэкенда.** Все данные — статические mock-файлы в `lib/mocks/`. Корзина — Zustand + localStorage. Авторизация — псевдо-кнопка «Войти как Мария».

---

## 4. Архитектура файлов

```
milana_gold/
├── app/
│   ├── layout.tsx                  Root layout, шрифты, метаданные, FOUC-скрипт
│   ├── page.tsx                    / → RU главная
│   ├── globals.css                 CSS-переменные (тёмная + светлая темы)
│   ├── catalog/
│   │   ├── page.tsx                /catalog → каталог + Filter Rail
│   │   └── [sku]/page.tsx          /catalog/sku-001 → карточка товара
│   ├── collections/saray/page.tsx  /collections/saray → heritage-лендинг
│   ├── gift/page.tsx               /gift → квиз-подборщик
│   ├── cart/page.tsx               /cart
│   ├── checkout/page.tsx           /checkout с success-state
│   ├── account/page.tsx            /account → 3 mock-заказа
│   ├── about/page.tsx              /about → heritage-лонгрид
│   └── en/                         Зеркало EN-маршрутов (page.tsx + подпапки)
├── components/
│   ├── sections/                   Секции главной (server components)
│   │   ├── HeroSection.tsx
│   │   ├── CategoriesStrip.tsx
│   │   ├── SarayTeaser.tsx
│   │   ├── ARPromoBlock.tsx
│   │   ├── EditorialStory.tsx
│   │   └── FooterSection.tsx
│   ├── catalog/
│   │   ├── ProductCard.tsx
│   │   ├── FilterRail.tsx          'use client' — состояние фильтров
│   │   ├── SortDropdown.tsx        'use client'
│   │   └── ARFilterToggle.tsx      'use client'
│   ├── product/
│   │   ├── Gallery.tsx             Sticky vertical thumbs + main image
│   │   ├── SizeSelector.tsx        'use client'
│   │   ├── SizeGuideDrawer.tsx     'use client' — калькулятор размера
│   │   ├── ARButton.tsx            'use client' — открывает ARModal
│   │   ├── AddToCartButton.tsx     'use client' — Zustand store
│   │   └── ProductInfoAccordions.tsx
│   ├── ar/
│   │   └── ARModal.tsx             'use client' — fullscreen mock с composite фото
│   ├── checkout/
│   │   ├── AddressForm.tsx
│   │   ├── DeliveryOptions.tsx
│   │   ├── PaymentMock.tsx
│   │   └── OrderSummary.tsx
│   ├── ui/                         Дизайн-система
│   │   ├── Button.tsx              variants: filled-gold, outline-gold, ghost
│   │   ├── Input.tsx
│   │   ├── Modal.tsx               Базовый Dialog для AR + других модалок
│   │   ├── Drawer.tsx              Боковая панель (size guide, mobile menu)
│   │   ├── Badge.tsx               AR Ready, New, Sale
│   │   ├── ChipFilter.tsx
│   │   └── HairlineDivider.tsx
│   ├── layout/
│   │   ├── NavSection.tsx
│   │   ├── NavControls.tsx         'use client' — переключатели языка/темы
│   │   ├── MobileNav.tsx           'use client' — бургер
│   │   ├── CartIndicator.tsx       'use client' — счётчик из Zustand
│   │   └── LanguageSwitch.tsx      'use client'
│   ├── account/
│   │   ├── OrderListItem.tsx
│   │   └── AccountSidebar.tsx
│   ├── gift/
│   │   └── GiftQuiz.tsx            'use client' — 3-step state machine
│   └── saray/
│       └── HeritageScrollSection.tsx
├── lib/
│   ├── mocks/
│   │   ├── products.ts             30 товаров, 4 категории + Saray
│   │   ├── orders.ts               3 mock-заказа для /account
│   │   └── user.ts                 Mock-юзер «Мария»
│   ├── i18n/
│   │   ├── types.ts                Translations + Locale type
│   │   ├── ru.ts                   Все RU-строки
│   │   └── en.ts                   Все EN-строки
│   ├── store/
│   │   └── cart.ts                 Zustand + persist
│   └── utils/
│       ├── format.ts               Цены, размеры
│       └── classnames.ts           cn() helper
├── public/
│   ├── fonts/MiamaNueva.woff2      Локальный шрифт из брендбука
│   ├── photos/
│   │   ├── hero/                   3 видео-loop (5–8 сек, 1080p, mp4)
│   │   ├── products/{sku}/         3 изображения на топ-10 SKU, 1 на остальные
│   │   ├── saray/                  Османские интерьеры, дворцы
│   │   ├── about/                  Мастерская, Стамбул, Гранд-базар
│   │   ├── ar-mock/                2-3 composite-фото руки/уха с украшением
│   │   └── ottoman-pattern.svg     Декоративный паттерн opacity 0.04
│   ├── logo/                       SVG-лого Mila Gold (минимум 50px)
│   └── og-image.png
├── docs/superpowers/
│   ├── specs/2026-04-27-milagold-prototype-design.md   ← этот файл
│   └── plans/2026-04-27-milagold-prototype-build.md    ← следующий шаг
├── tests/                          Опционально: Playwright smoke на 5 экранов
├── CLAUDE.md                       Адаптированные правила проекта
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## 5. Дизайн-токены

### 5.1 Цветовая палитра

```css
/* Тёмная тема — по умолчанию */
:root, [data-theme="dark"] {
  --bg:           #0A0907;   /* почти чёрный, чуть теплее чистого black */
  --bg-elev:      #14110D;   /* поверхности (карточки, модалки) */
  --bg-warm:      #1C1812;   /* hero overlay для фото */

  --ink:          #F5EFE3;   /* тёплый кремовый — основной текст */
  --ink-dim:      #A89F8C;   /* подписи, второстепенный */
  --ink-mute:     #6B6354;   /* placeholders, captions */

  --gold:         #F0BB53;   /* Pantone 1225 — primary accent (брендбук) */
  --gold-light:   #FFD47E;   /* Pantone 134 — hover/highlight (брендбук) */
  --gold-dim:     #8C6E32;   /* dimmed gold для линий и hairlines */

  --line:         #2A241B;   /* hairlines (1px) */
  --success:      #A8C99A;   /* «заказ оформлен» */
  --danger:       #C97B68;   /* «нет в наличии» */

  --radius:       0;          /* Editorial: квадратные углы */
  --radius-pill:  999px;      /* Только для бейджей-точек */
}

/* Светлая тема — переключатель в Footer */
[data-theme="light"] {
  --bg:           #FAF6EE;
  --bg-elev:      #FFFFFF;
  --bg-warm:      #F0EAD9;
  --ink:          #1A1612;
  --ink-dim:      #6B6354;
  --gold:         #B89030;    /* приглушённое золото для контраста на светлом */
  --gold-light:   #D6A847;
  --line:         #E5DDC8;
}
```

### 5.2 Типографика

```css
/* Шрифты */
--font-sans:   'Montserrat', system-ui, sans-serif;   /* через next/font/google */
--font-script: 'Miama Nueva', cursive;                 /* через next/font/local */
```

| Роль | Шрифт + вес | Размер (clamp) | Tracking | Где |
|---|---|---|---|---|
| Display | Montserrat Light 300 | clamp(48px, 8vw, 120px) | 0.02em | Hero, заголовки коллекций |
| Display Italic | Montserrat Light Italic | то же | 0.02em | Подзаголовки hero |
| Heritage script | Miama Nueva Regular | 48–160px | 0 | «Saray», «Bosphorus», цитаты в About, success-state «Teşekkürler» |
| H1 | Montserrat Semibold 600 | clamp(32px, 5vw, 56px) | 0 | Заголовки страниц |
| H2 | Montserrat Regular 400 | clamp(20px, 3vw, 32px) | 0.08em | Секции |
| Body | Montserrat Regular 400 | 16px / 1.6 | 0 | Основной текст |
| Body small | Montserrat Regular 400 | 14px / 1.5 | 0 | Описания товаров |
| Caption / UI | Montserrat Medium 500 UPPERCASE | 12–13px | 0.12em | Цены, бейджи, кнопки, SKU |
| Button | Montserrat Medium 500 UPPERCASE | 13px | 0.12em | Все кнопки |

### 5.3 Сетка и пропорции

- Max-width контента: **1440px**
- Padding по бокам: **64px** (desktop), **32px** (tablet), **20px** (mobile)
- Колонок: **12**, gap **24px**
- Брейкпоинты: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1440px`

### 5.4 Анимации

```css
/* Только три типа анимаций */
--transition-fast:   150ms ease-out;   /* hover на иконках, кнопках */
--transition-medium: 300ms ease-out;   /* color, border-color */
--transition-slow:   600ms ease-out;   /* fade-in при появлении секций */
```

- **Никаких** spring/bounce/elastic — это editorial luxury, не SaaS
- Hover на ProductCard: `transform: translateY(-2px)` + замена фото на second view (300ms crossfade)
- Появление секций при скролле: `opacity 0→1 + translateY 20px→0` через IntersectionObserver (`framer-motion`'s `whileInView`)
- AR Modal scan-frame: пульсация рамки 2s loop, `ease-in-out`

### 5.5 Декоративные элементы

- **Османский паттерн** — SVG в `/public/ottoman-pattern.svg`, opacity 0.04, фон Saray-страницы и hero-overlay для премиум-чувства
- **Hairline-разделители** — 1px solid `--gold-dim`, не сплошные блоки
- **Hairline с орнаментом** — на Saray-странице между секциями: тонкая линия + миниатюрный золотой ромб посередине
- **Скролл-индикатор** на hero — тонкий золотой штрих 1×40px с медленной пульсацией

---

## 6. Визуальный трактат экранов

### 6.1 Home (`/`)

- **Hero:** full-bleed video-loop (1080p, 5–8 сек, без звука, autoplay muted) — крупный план украшения в руке + Босфор. Тёмный градиент overlay снизу-вверх. Поверх — Montserrat Light 96px «Istanbul Gold, Worn at Home», italic-подзаголовок, outline-кнопка «Try in AR» с золотой рамкой, скролл-индикатор внизу.
- **Categories strip:** 4 квадратные плитки 1:1 (Rings / Earrings / Chains / Necklaces). Hover: zoom 1.03 + появляется hairline сверху + caption-подпись «View collection».
- **Saray teaser:** диагональный split — слева кадр модели на фоне дворца, справа Miama Nueva «Saray» 120px на тёмном с орнаментом opacity 0.04. CTA outline-кнопка «Discover the collection».
- **AR-promo:** короткое 5-сек loop-видео (mock демо AR) + заголовок «Try before you buy. Camera, no app.» Под видео плашка «Mock — actual AR coming in MVP».
- **Editorial story:** 3-колонка «Made in Istanbul / Crafted by hand / Delivered worldwide» — тонкие линейные иконки (lucide-react), короткий текст, минимум визуала.
- **Footer:** язык RU/EN switch, ссылки (моки), лого 50px, copyright. Тёмный фон, тонкие hairlines.

### 6.2 Catalog (`/catalog`)

- **Layout:** sidebar 280px (Filter Rail) + грид 3-кол на desktop (4 на ≥1440px) / 2 на планшете / 1 на мобайле.
- **Filter Rail:** категории, металл (14k/18k/22k), вес (slider), размер, цена (slider RUB/USD toggle), коллекция, AR-toggle. Активные фильтры отображаются chips в шапке списка.
- **Sort:** dropdown «Curated / New / Price ↑↓» в правом верху.
- **ProductCard:** портрет 3:4, фото на bg-elev. Под фото: название Montserrat Regular 16px, цена золотом 14px caps. Hover: фото меняется на second view + появляется кнопка «Quick view» снизу. Бейдж «AR Ready» — мелкий золотой контур-кружок в правом верхнем углу.
- **AR-only filter:** отдельный toggle сверху списка — «Show AR-ready only».

### 6.3 Product (`/catalog/[sku]`)

- **Layout:** 60/40 split — слева sticky vertical Gallery 4:5, справа info-панель.
- **Gallery:** main image + 4 vertical thumbnails слева (4:5). Последний thumb — иконка «360°» (mock-видео loop). Под главным фото — outline-кнопка «Try in AR» с иконкой камеры.
- **Info panel (sticky scroll-aware):**
  - SKU caps tracking 12px ink-dim
  - Название Montserrat Regular 36px ink
  - Цена Montserrat Semibold 28px gold + caption «или 4 платежа по X»
  - Селектор размера (для колец 14–22) — горизонтальные пилюли. Active: filled gold + ink-bg текст. Inactive: outline gold-dim.
  - «Size guide» — текст с золотым подчёркиванием → drawer справа с калькулятором по нитке/диаметру/аналогичному кольцу
  - Кнопки: «Add to bag» (filled gold) + «Try in AR» (outline gold), gap 12px, full-width на колонке
  - Аккордеоны (тонкие hairlines, плюс/минус): Description, Specifications, Made in Istanbul, Delivery & Returns
  - Trust badges: Hallmark Damga / Free returns 14d / Insured shipping (3 в строку, иконки + caption)
- **Below the fold:** «You might also like» — 4 карточки из той же коллекции.

### 6.4 AR Modal (overlay поверх Product)

- При клике «Try in AR» открывается fullscreen модалка с тёмным фоном bg-warm.
- В центре: composite-фото руки модели с наложенным украшением (заранее подготовлено в `/public/photos/ar-mock/`).
- Поверх: пульсирующая scan-frame (золотая рамка с 4 угловыми L-метками, opacity 0.6, animation 2s loop).
- Сверху статус-плашка «AR PROTOTYPE — actual try-on coming in MVP» (caption Montserrat tracking 0.12em).
- Снизу UI: outline-кнопка «Take photo» (mock alert) + filled-gold «Add to cart» (закрывает модалку, добавляет в корзину).
- Закрывающий X в правом верхнем углу.

### 6.5 Saray Collection (`/collections/saray`) — heritage слой

Полностью отличный визуал от остального сайта:
- **Hero:** full-bleed дворцовое фото (Topkapı / Dolmabahçe), затемнение с warm-overlay, поверх — Miama Nueva 160px «Saray» + сабтайтл «An Ottoman Heritage».
- **Story-strip:** длинный вертикальный лонгрид:
  - Параллакс-секции с цитатами Miama Nueva 64px
  - Фото украшений в исторической стилизации (на бархате, в золочёной шкатулке)
  - Тонкие hairlines с золотым ромбиком-разделителем между секциями
  - Текст-блоки Montserrat Regular 18px / 1.7 с увеличенным leading
- **Products:** 6 изделий из коллекции, карточки в 2-кол на широких экранах, асимметрично смещены (одна выше, другая ниже — editorial layout).
- **Footer-CTA:** «Wear the heritage» → ссылка в каталог с фильтром `?collection=saray`.

### 6.6 Cart (`/cart`)

- Стол со списком товаров: фото 80×80px, название, цена, qty stepper, remove (мелкий X). Каждая строка — hairline-разделитель сверху.
- Sticky OrderSummary справа: subtotal, shipping (бесплатно > $200), total, кнопка «Checkout» (filled gold full-width).
- Пустое состояние: Miama Nueva «Your bag is empty» + CTA «Browse collection».

### 6.7 Checkout (`/checkout`)

- 1-pager, без аккордеонов:
  - **Address:** name, country, city, address, postal, phone (все inputs outline gold-dim, focus gold)
  - **Delivery:** 3 опции карточками (CDEK 7-14 days / DHL Express 3-5 days / Boxberry 10-14 days), выбор radio-tile стилем
  - **Payment:** 2 опции (Card / Mir / SBP — mock) + чекбокс «Save for next time»
  - Sticky OrderSummary справа
  - «Place order» кнопка filled gold full-width в конце
- **Success state:** на той же странице после Place order — fade-in:
  - Большой Miama Nueva 96px «Teşekkürler» (рукописное «спасибо» по-турецки)
  - Caption «Your order #MG-00042 is being prepared in Istanbul»
  - Tracking-карточка mock со статусом «Processing»
  - CTA «Continue shopping» → /catalog

### 6.8 Account (`/account`)

- Sidebar nav: Orders / Addresses / Wishlist / Settings (только Orders активна, остальные — вне скоупа прототипа но визуально присутствуют)
- Список 3 mock-заказов: Delivered / Shipped / Processing
- Каждый заказ: дата, № заказа, фото первого товара, статус с цветной точкой (gold/light/dim), сумма, кнопка «View details» (mock — открывает модалку с деталями)

### 6.9 About (`/about`)

- Лонгрид:
  - Hero: фото мастерской в Стамбуле + Miama Nueva «Crafted in Istanbul»
  - История бренда (3 параграфа Montserrat Regular 18px)
  - Параллакс-секция с фото мастера за работой + цитата Miama Nueva
  - Карта Стамбула с пином мастерской (статичный SVG, не интерактив)
  - Финал: «Visit us at Grand Bazaar» с фото и адресом

### 6.10 Gift Finder (`/gift`)

- 3-step quiz, single-column, очень спокойно:
  - **Step 1:** Для кого? (Wife / Mother / Daughter / Friend / Self) — кнопки-картинки (фото-плитки) вместо radio-buttons
  - **Step 2:** Бюджет (slider или 4 диапазона)
  - **Step 3:** Случай (Anniversary / Birthday / Wedding / Just because)
- На каждом шаге: progress 1/3 → 2/3 → 3/3 (золотой прогресс-бар сверху)
- В конце: CTA «See suggestions» → редирект `/catalog?gift=true&for=wife&budget=500&occasion=anniversary` с применёнными фильтрами

---

## 7. Mock-данные

### 7.1 Каталог (30 товаров)

```typescript
// lib/mocks/products.ts
type Product = {
  sku: string                          // "MG-R-001"
  name: { ru: string; en: string }
  category: 'rings' | 'earrings' | 'chains' | 'necklaces'
  collection?: 'saray' | 'bosphorus' | 'mila'
  metal: '14k' | '18k' | '22k'
  weight: number                       // граммы
  sizes?: number[]                     // [14,15,16,17,18,19,20,21,22] для колец
  priceUSD: number
  arReady: boolean
  images: string[]                     // относительные пути в /public/photos/products/{sku}/
  description: { ru: string; en: string }
  hallmark: 'Damga 916' | 'Damga 750' | 'Damga 585'
  inStock: boolean
}
```

**Распределение:**
- 8 колец (4 классических, 2 Saray, 2 Bosphorus)
- 8 серёг (4 классических, 2 Saray, 2 Mila)
- 7 цепей (5 классических, 2 Bosphorus)
- 7 колье (3 классических, 2 Saray, 2 Mila)
- AR-ready: 12 из 30 (40%) — для демонстрации фильтра «AR only»

### 7.2 Заказы (3 штуки для /account)

```typescript
// lib/mocks/orders.ts
type Order = {
  id: string                           // "MG-00042"
  date: string                         // ISO
  status: 'processing' | 'shipped' | 'delivered'
  items: { sku: string; qty: number; size?: number }[]
  totalUSD: number
  trackingNumber?: string
  deliveryService?: 'CDEK' | 'DHL' | 'Boxberry'
}
```

### 7.3 Фотоконтент (источники)

| Папка | Источник | Объём | Лицензия для прототипа |
|---|---|---|---|
| `/public/photos/hero/` | Pexels, Coverr free stock | 3 видео-loop | Free |
| `/public/photos/products/` | Atasay.com, SOKOLOV.ru, Pandora | 30 SKU × 1-3 view | **Mock — replace before launch** (помечаем README в папке) |
| `/public/photos/saray/` | Unsplash «ottoman», «topkapi», «istanbul palace» | 8-10 фото | Free |
| `/public/photos/about/` | Unsplash «jewelry workshop», «istanbul bazaar» | 6-8 фото | Free |
| `/public/photos/ar-mock/` | Composite в Photoshop из стоков | 2-3 фото | Внутренний контент |
| `/public/photos/ottoman-pattern.svg` | Создаётся вручную или с свободной библиотеки SVG-паттернов | 1 файл | Free |

**README в `/public/photos/products/`:**
```
MOCK DATA — for prototype only.
Replace with client photos before public launch.
Sources: atasay.com, sokolov.ru, pandora.net (used for prototype demo).
```

### 7.4 i18n

- `lib/i18n/types.ts` — `type Locale = 'ru' | 'en'`, `type Translations = { ... }`
- `lib/i18n/ru.ts` и `lib/i18n/en.ts` — все строки UI + описания товаров
- TR не делаем, но тип `Locale` оставляем расширяемым для тривиального добавления

---

## 8. Состояние приложения

### 8.1 Корзина (Zustand)

```typescript
// lib/store/cart.ts
type CartItem = { sku: string; qty: number; size?: number }
type CartStore = {
  items: CartItem[]
  add: (item: CartItem) => void
  remove: (sku: string, size?: number) => void
  updateQty: (sku: string, size: number | undefined, qty: number) => void
  clear: () => void
  totalCount: () => number
  totalUSD: () => number
}
```

С `persist` middleware → корзина выживает перезагрузку через localStorage.

### 8.2 Локаль

- `data-locale` атрибут на `<html>`
- LocalStorage `milagold.locale = 'ru' | 'en'`
- Маршруты `/` (RU) и `/en/` (EN) — два статических зеркала

### 8.3 Тема

- `data-theme="dark"` дефолт
- LocalStorage `milagold.theme = 'dark' | 'light'`
- FOUC-скрипт inline в `<head>` (как у erohin-m.pro)

---

## 9. Деплой

- **Репо:** GitHub `SigmeD/milagold-prototype` (private — содержит mock-фото)
- **Vercel project:** `milagold-prototype`
- **Preview URL:** `https://milagold-prototype.vercel.app` (auto-deploy на push в `main`)
- **Демо клиенту:** ссылка на preview URL после финальной полировки

---

## 10. Definition of Done

Прототип считается готовым к показу клиенту, когда:

- [ ] Все 10 экранов открываются и корректно отображаются на desktop (1440px), tablet (768px), mobile (375px)
- [ ] Golden path 1 (Discovery → Buy) работает end-to-end: Home → Catalog → Product → AR Modal → Add to Cart → Cart → Checkout → Success
- [ ] Golden path 2 (Saray) работает: Home → Saray → Product → AR Modal
- [ ] Golden path 3 (Gift) работает: Home → Gift Finder → /catalog с применёнными фильтрами
- [ ] Golden path 4 (Account) работает: Nav → Account → Order detail
- [ ] Переключатель языка RU/EN работает на всех 10 экранах, переводы корректны
- [ ] Темизация (dark default) корректна, светлая тема опциональна (если успеваем)
- [ ] Lighthouse Performance ≥ 80 на главной (mobile), Accessibility ≥ 90
- [ ] Нет консольных ошибок и предупреждений в production-build
- [ ] Vercel preview задеплоен, URL рабочий
- [ ] CLAUDE.md проекта актуален (стек, команды, деплой, скоуп)
- [ ] README.md проекта с инструкцией запуска

---

## 11. Что вне скоупа прототипа (записываем в backlog для MVP)

- Реальный AR-трекинг (MediaPipe/Banuba)
- Реальный backend (NestJS + Prisma)
- Авторизация (телефон/SMS, OAuth)
- Реальная оплата (ЮKassa/iyzico)
- Доставка (СДЭК API)
- Админ-панель
- Лояльность, реферальная программа, B2B
- ERP, KPI, академия
- TR-локаль (тривиально расширяется через `Locale`)
- Полный каталог (>30 товаров)
- Реальные фото клиента (заменяем mock-фото перед публичным запуском)

---

## 12. Риски прототипа (отдельно от Risk Register MVP)

| Риск | Вероятность | Митигация |
|---|---|---|
| Mock-фото с конкурентов утекут в публичный домен | Средняя | Repo private, в README пометка «for prototype only», перед публичным релизом убираем |
| Клиенту нравится визуал, но он ожидает большего скоупа | Средняя | Чёткая презентация скоупа варианта B и backlog для MVP перед демо |
| AR-mock покажется недостаточно убедительным | Низкая | Composite-фото высокого качества + чёткая плашка «MVP coming» снимает ожидания |
| Не успеваем за 3-4 дня → сдвиг показа | Низкая | Cut-list: если не успеваем — режем About и Account (они самые простые, не входят в golden paths 1-3) |

---

## 13. Следующий шаг

Перейти к `superpowers:writing-plans` для создания детального плана реализации с шагами 2-5 минут каждый. План сохранится в `docs/superpowers/plans/2026-04-27-milagold-prototype-build.md`.

В план обязательно входит:
- Сетап репо и Vercel
- Адаптация CLAUDE.md из erohin-m.pro под этот проект
- Скаффолд Next.js + Tailwind + шрифты + токены
- Поэтапная разработка экранов в порядке golden paths
- Полировка анимаций и ассетов
- Деплой и финальная проверка чек-листа DoD
