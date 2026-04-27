# Mila Gold — Prototype

Кликабельный прототип ювелирного интернет-магазина Mila Gold (Стамбул, Гранд-базар) для демо клиенту. Mock-данные, без бэкенда.

**Live preview:** _to be linked after first Vercel deploy_ (`milagold-prototype.vercel.app`)

## Стек

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Zustand (cart с persist) + framer-motion (анимации) + lucide-react (иконки)
- Шрифты: Montserrat (`next/font/google`) + Allura как временный fallback вместо Miama Nueva

## Команды

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production-сборка
npm start            # production-сборка локально
npm run lint         # ESLint
```

## Скоуп

10 экранов × RU/EN:

| URL | Назначение |
|-----|-----------|
| `/` · `/en` | Home (hero видео, категории, Saray teaser, AR promo, editorial story) |
| `/catalog` · `/en/catalog` | Каталог с URL-фильтрами и сортировкой |
| `/catalog/[sku]` · `/en/catalog/[sku]` | Карточка товара + AR mock-модалка |
| `/cart` · `/en/cart` | Корзина |
| `/checkout` · `/en/checkout` | Чекаут (form + success-state «Teşekkürler») |
| `/collections/saray` · `/en/collections/saray` | Heritage-лендинг |
| `/gift` · `/en/gift` | Gift Finder (3 шага) |
| `/account` · `/en/account` | Mock-ЛК с 3 заказами |
| `/about` · `/en/about` | About с heritage-кавычкой |

## Golden paths

1. **Discovery → Buy:** Home → Catalog → Product → AR Modal → Cart → Checkout → success
2. **Heritage:** Home → Saray teaser → Saray Collection → Product → AR
3. **Gift:** Home → Gift Finder (3 шага) → Catalog (фильтры применены)
4. **Account:** Nav → Account → 3 mock-заказа

## Структура

- `app/` — App Router маршруты (RU + зеркало `app/en/`)
- `components/` — секции, каталог, продукт, AR, корзина, чекаут, account, layout, ui, gift, saray
- `lib/i18n/` — типы + ru.ts + en.ts + плюрализация
- `lib/mocks/` — 30 товаров + 3 заказа + mockUser
- `lib/store/cart.ts` — Zustand store с localStorage persist
- `lib/utils/` — cn, format, filterProducts
- `public/photos/` — placeholder-фото (заменить перед публичным релизом, см. `MOCK_NOTICE.txt`)
- `docs/superpowers/specs/` — дизайн-спека
- `docs/superpowers/plans/` — план реализации

## Out of scope прототипа

- Реальный AR-трекинг (MediaPipe/Banuba/8thWall)
- Реальный backend, авторизация, оплата, доставка
- Админ-панель, лояльность, B2B
- TR-локаль (архитектура расширяема через `Locale = 'ru' | 'en'`)

См. подробности в `CLAUDE.md` и `docs/superpowers/`.

## Деплой

Авто-деплой preview через Vercel (на push в `main`/`master`). Перед первым деплоем:

```bash
npx vercel link --yes --project milagold-prototype
npx vercel
```
