# CLAUDE.md — Mila Gold · Prototype

## Проект

Кликабельный прототип интернет-магазина Mila Gold (ювелирка из Стамбула) для демо клиенту. Mock-данные, без бэкенда. Цель — собрать обратную связь по дизайну и customer journey до утверждения финального ТЗ MVP.

**Стек:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Zustand · framer-motion · lucide-react
**Шрифты:** Montserrat (next/font/google) · Allura (script — временный fallback вместо Miama Nueva)
**Деплой:** Vercel preview (`milagold-prototype` — будет создан в Phase 9)
**Локали:** `/` (RU) · `/en/` (EN) — TR не делаем, архитектура расширяема
**Темы:** тёмная (по умолчанию) · светлая (переключатель)

## Жёсткие правила

1. **Это прототип, не продакшн.** Все данные — mock в `lib/mocks/`. Никаких реальных API, бэкенда, авторизации, оплаты.
2. **Mock-фото в `public/photos/products/`** взяты с сайтов конкурентов (Atasay, SOKOLOV) исключительно для прототипа. Перед публичным релизом обязательно заменить на фото клиента. Помечено в `public/photos/products/MOCK_NOTICE.txt`.
3. **CLAUDE.md — живой документ.** Изменилась структура / стек / скоуп → поправить.
4. **Дизайн — главный приоритет.** Editorial luxury (тёмный графит + золото из брендбука), не плоский SaaS-стиль. Heritage-акценты на коллекции Saray.
5. **Брендбук:** цвета `#F0BB53` (Pantone 1225, primary) + `#FFD47E` (Pantone 134, hover). Шрифты Montserrat (Light/Regular/Medium/Semibold/Bold + Italic) и Miama Nueva (script для коллекции Saray и hero-цитат). Минимальный размер лого 50px / 15mm.
6. **Брендовые исходники в корне репо** (`MilanoGold_*.{md,xlsx}`, `БрендБук.pdf`, `brandbook.txt`, `files.zip`) — оставлять untracked. Не использовать `git add -A`, добавлять файлы явно по именам.
7. **Context7 — обязательный первый шаг для API библиотеки** (Next.js, Tailwind, Zustand, framer-motion). Не доверять знаниям модели если затрагиваешь редкие фичи или новые версии.

## Команды

```bash
npm run dev              # dev-сервер на http://localhost:3000
npm run build            # production-сборка
npm start                # запуск production-сборки локально
npm run lint             # ESLint
npx vercel               # деплой preview (после vercel link)
```

## Архитектура

Полный план реализации с 50+ задачами 2-5 минут каждая:
**`docs/superpowers/plans/2026-04-27-milagold-prototype-build.md`**

Дизайн-спека (тоны, токены, экраны, mock-стратегия):
**`docs/superpowers/specs/2026-04-27-milagold-prototype-design.md`**

```
milana_gold/
├── app/
│   ├── layout.tsx          Root: шрифты, FOUC theme/locale, LocaleSync
│   ├── page.tsx            / → RU главная
│   ├── globals.css         Дизайн-токены + Tailwind directives
│   ├── fonts.ts            Montserrat + Allura (TODO: Miama Nueva)
│   ├── catalog/            /catalog + [sku]
│   ├── collections/saray/  Heritage-лендинг
│   ├── gift/               Quiz-подборщик подарка
│   ├── cart/               Корзина
│   ├── checkout/           Чекаут + success-state
│   ├── account/            Mock-ЛК
│   ├── about/              Heritage-лонгрид о мастерской
│   └── en/                 Зеркало EN всех маршрутов
├── components/
│   ├── sections/           Hero, Categories, SarayTeaser, ARPromo, Editorial
│   ├── catalog/            ProductCard, FilterRail, SortDropdown
│   ├── product/            Gallery, SizeSelector, AddToCart, ARButton, etc.
│   ├── ar/                 ARModal (mock с composite-фото)
│   ├── checkout/           CheckoutFlow с form + success-state
│   ├── cart/               CartList, OrderSummary
│   ├── gift/               GiftQuiz (3-step state machine)
│   ├── account/            AccountSidebar, OrderListItem
│   ├── saray/              HeritageScrollSection
│   ├── ui/                 Button, Modal, Drawer, Badge, ChipFilter, Input, FadeIn
│   └── layout/             Nav, Footer, LocaleSync, ThemeSwitch, LanguageSwitch
├── lib/
│   ├── mocks/              30 products + 3 orders + mockUser
│   ├── i18n/               types + ru.ts + en.ts + getTranslations
│   ├── store/cart.ts       Zustand + persist (localStorage)
│   └── utils/              cn, format, filterProducts
└── public/
    ├── fonts/              MiamaNueva.woff2 (когда получим лицензию)
    ├── photos/             hero, products, saray, about, ar-mock, categories
    └── ottoman-pattern.svg
```

## Дизайн-токены

```css
/* Тёмная тема (default) */
--bg: #0A0907          --bg-elev: #14110D    --bg-warm: #1C1812
--ink: #F5EFE3         --ink-dim: #A89F8C    --ink-mute: #6B6354
--gold: #F0BB53        --gold-light: #FFD47E --gold-dim: #8C6E32
--line: #2A241B        --success: #A8C99A    --danger: #C97B68

/* Светлая тема */
--bg: #FAF6EE          --ink: #1A1612        --gold: #B89030

/* Шрифты */
--font-sans: 'Montserrat'         /* через next/font/google */
--font-script: 'Allura'           /* TODO: Miama Nueva локально */

/* Editorial */
border-radius: 0 (квадратные углы), --radius-pill 999px только для бейджей
letter-spacing caps: 0.12em, display: 0.02em
max-width контента: 1440px
анимации: только ease-out (--editorial = cubic-bezier(0.16, 1, 0.3, 1))
```

## Скоуп прототипа (10 экранов × RU/EN)

| № | Экран | URL |
|---|---|---|
| 1 | Home | `/` |
| 2 | Catalog | `/catalog` |
| 3 | Product | `/catalog/[sku]` |
| 4 | AR Modal | overlay поверх Product |
| 5 | Saray Collection | `/collections/saray` |
| 6 | Gift Finder | `/gift` |
| 7 | Cart | `/cart` |
| 8 | Checkout | `/checkout` (form + success-state) |
| 9 | Account | `/account` |
| 10 | About | `/about` |

**Golden paths:**
1. Discovery → Buy: Home → Catalog → Product → AR Modal → Cart → Checkout → success «Teşekkürler»
2. Heritage: Home → Saray teaser → Saray Collection → Product → AR
3. Gift: Home → Gift Finder (3 шага) → Catalog (фильтры применены)
4. Account: Nav → Account → 3 mock-заказа

## Out of scope прототипа (для MVP, см. Master Plan)

- Реальный AR-трекинг (MediaPipe/Banuba/8thWall) — пока mock-композит в модалке
- Реальный backend (NestJS + Prisma + PostgreSQL)
- Авторизация (телефон/SMS, OAuth)
- Реальные платежи (ЮKassa/iyzico)
- Доставка (СДЭК API)
- Админ-панель, Лояльность, Реферальная, B2B, ERP
- TR-локаль (архитектура расширяема через `Locale = 'ru' | 'en'`)
- Полный каталог >30 товаров

## Текущий статус (2026-04-27)

**Phase 0 — Setup ✅ выполнено**
- 6 git-коммитов: scaffold + deps + fonts + tokens + utils
- Next.js + Tailwind + design tokens + Montserrat/Allura + cn/formatPrice helpers готовы
- Dev-сервер стартует чисто, smoke gold-script "Saray" верифицирован

**Что осталось (Phases 1–9):**
- Phase 1: i18n (RU+EN) + 30 products + 3 orders + Zustand cart + Nav/Footer
- Phase 2: Дизайн-система (Button, Modal, Drawer, Badge, ChipFilter, Input)
- Phase 3-7: 10 экранов (RU)
- Phase 8: EN-зеркало + LocaleSync
- Phase 9: framer-motion fade-in + 404 + README + Vercel deploy + DoD smoke

## Работа дальше

Открыть план и продолжить с Phase 1 inline через `superpowers:executing-plans`:
```
/superpowers:executing-plans docs/superpowers/plans/2026-04-27-milagold-prototype-build.md
```

Skill сам определит что Phase 0 завершена и стартует с Task 1.1.

## Что нужно от Максима до старта Phase 3 (Home)

- **Видео-loop'ы для hero** (3 шт., 5–8 сек, mp4, 1080p без звука) → `public/photos/hero/{1,2,3}.mp4` — Pexels/Coverr теги «luxury jewelry», «istanbul»
- **Фото украшений** для каталога → `public/photos/products/{SKU}/{1,2,3}.jpg` — Atasay/SOKOLOV для прототипа (≥30 шт., минимум 1 фото на SKU)
- **Фото категорий** 1:1 (800×800) → `public/photos/categories/{rings,earrings,chains,necklaces}.jpg`
- **Фото Saray-коллекции** → `public/photos/saray/{palace-hero,interior,craft,quote-1}.jpg` (османские интерьеры из Unsplash)
- **AR-mock composite** → `public/photos/ar-mock/{ring-on-hand,earring-on-ear,chain-on-neck}.jpg`
- **Османский паттерн SVG** → `public/photos/ottoman-pattern.svg` (декоративный, opacity 0.04)
- **Лого Mila Gold** в SVG → `public/logo/mila-gold.svg` (если есть в брендбуке — экстрактнуть)
- **Лицензионный Miama Nueva woff2** (если клиент даст) → `public/fonts/MiamaNueva.woff2` + переключить в `app/fonts.ts` с Allura на localFont

До получения этих ассетов Phase 1-2 (foundation + design system) идут полностью автономно. Phase 3+ требует хотя бы placeholder-картинок (можно временно одной заглушкой 800×1000 серого тона).

## SDLC прототипа

1. **Скоуп зафиксирован в спеке.** Любое расширение — обновить спеку + согласовать с Максимом.
2. **Ветки:** работаем в `main`, для серьёзных фич можно `feature/<slug>` с PR.
3. **Коммиты:** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
4. **Перед демо клиенту:**
   - [ ] 4 golden paths работают (Discovery→Buy / Saray / Gift / Account)
   - [ ] RU и EN переключаются корректно на всех 10 экранах
   - [ ] Темизация (dark default) корректна
   - [ ] Lighthouse Performance ≥ 80 mobile, Accessibility ≥ 90
   - [ ] Нет консольных ошибок и warning'ов
   - [ ] Vercel preview задеплоен и доступен
   - [ ] CLAUDE.md актуален

## Контакты

- Заказчик: Mila Gold (мастерская на Гранд-базаре, Стамбул)
- Команда: Максим Ерохин (max.eroxin.llm@gmail.com)
- Demo URL: `https://milagold-prototype.vercel.app` (создаётся в Phase 9)
