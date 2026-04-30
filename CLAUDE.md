# CLAUDE.md — Mila Gold · Prototype

> Живой документ. Обновлять при любом изменении стека, структуры, скоупа или SDLC. После каждой завершённой Phase / фичи / релиза — синхронизировать секцию «Текущий статус» с реальностью.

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
3. **Дизайн — главный приоритет.** Editorial luxury (тёмный графит + золото из брендбука), не плоский SaaS-стиль. Heritage-акценты на коллекции Saray.
4. **Брендбук:** цвета `#F0BB53` (Pantone 1225, primary) + `#FFD47E` (Pantone 134, hover). Шрифты Montserrat (Light/Regular/Medium/Semibold/Bold + Italic) и Miama Nueva (script для коллекции Saray и hero-цитат). Минимальный размер лого 50px / 15mm.
5. **Брендовые исходники в корне репо** (`MilanoGold_*.{md,xlsx}`, `БрендБук.pdf`, `brandbook.txt`, `files.zip`) — оставлять untracked. Не использовать `git add -A`, добавлять файлы явно по именам.
6. **CLAUDE.md — живой документ.** Изменилась структура / стек / скоуп / процесс — правим сразу. После каждой завершённой Phase / фичи / коммита, который меняет архитектуру — обновляем секцию «Текущий статус».
7. **Context7 обязателен** для любого вопроса по сторонней библиотеке / SDK / CLI / cloud-сервису (Next.js 14 App Router, React, Tailwind, Zustand, framer-motion, lucide-react, Vercel). Сначала `mcp__plugin_context7_context7__resolve-library-id` → `query-docs`, потом ответ. Training data может отставать. Не использовать для рефакторинга / бизнес-логики / общих концепций.
8. **Superpowers — рабочий стандарт.** Перед любой creative-задачей (новый компонент, фича, экран) — `superpowers:brainstorming`. Перед multi-step реализацией — `superpowers:writing-plans` (задачи 2-5 минут). Перед claim'ом success — `superpowers:verification-before-completion` (запусти команду / проверь в браузере, прежде чем говорить «готово»). Перед merge серьёзной фичи — `superpowers:requesting-code-review`. При багах — `superpowers:systematic-debugging`. После реализации ветки — `superpowers:finishing-a-development-branch`.
9. **Multiple subagents — для нетривиальных задач.** Независимые треки параллелим: `Explore` для поиска по коду, `feature-dev:code-architect` для дизайна архитектуры, `feature-dev:code-reviewer` для аудита, `general-purpose` для широких research-задач. Не дублируем работу — если делегировал поиск subagent'у, не повторяй сам.
10. **TDD where applicable.** Для UI-прототипа — golden-path smoke в браузере (Playwright MCP) + Lighthouse + ручной обход 10 экранов × 2 локали. Юнит-тесты для `lib/utils/` (cn, formatPrice, filterProducts) и Zustand-стора `cart.ts`. Production-кода без проверки нет.
11. **SDLC дисциплина.** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`). Серьёзные фичи — ветка `feature/<slug>` с PR в `master`, squash-merge. Перед коммитом — `npm run lint` зелёный.
12. **Агрессивно обновлять документацию** после Phase / фичи: «Текущий статус» в CLAUDE.md обязательно; `docs/superpowers/plans/*.md` — отметить выполненные задачи; README — при изменении user-facing команд; CHANGELOG.md — при релизных изменениях (когда заведём).
13. **Никаких реальных секретов в репо.** Только `.env.example` со заглушками. Изменения в `.env*` без явного разрешения Максима — нельзя.
14. **Vercel production deploy — только после явной команды Максима.** Preview-деплои на push в feature-ветку — автоматом (когда настроим vercel link).
15. **`docker-multitenancy` skill — обязателен при любой работе с `docker-compose.yml`.** В прототипе Docker не используется (Vercel-only), но скилл предустановлен под MVP-бэкенд (NestJS + Prisma + PostgreSQL) и любые dev/stage/prod-копии за общим reverse proxy. Триггеры применения: пишешь / ревьюишь / дебажишь compose-файл; видишь хардкод `container_name` или имён в Traefik-лейблах; симптомы вида «Router defined multiple times», «container name already in use», коллизии DNS между проектами в общей сети. Принцип: глобальные идентификаторы префиксуй `${COMPOSE_PROJECT_NAME}`, локальные — оставь на автопрефиксацию Compose. Подробности — `Skill('docker-multitenancy')` или `~/.claude/skills/docker-multitenancy/SKILL.md`.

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

## Workflow (Agile + SDLC)

```
эпик / Phase → brainstorm → plan (2-5 мин задач) → реализация (TDD where applicable) → review → verify → finish → коммит → обновить «Текущий статус»
```

1. **Эпик / Phase** — крупная цель, фиксируется в `docs/superpowers/plans/<date>-<slug>.md` или в секции «Текущий статус».
2. **Brainstorm** — `superpowers:brainstorming` перед любой creative-задачей. Цель — согласовать намерение и UX до кода.
3. **Plan** — `superpowers:writing-plans` для multi-step. Задачи 2-5 минут с явным acceptance.
4. **Subagents (если применимо)** — `superpowers:dispatching-parallel-agents` или `feature-dev:code-architect` для нетривиальных компонентов.
5. **Реализация** — Conventional Commits, TDD where applicable. Ветка `master` для мелочи, `feature/<slug>` + PR для серьёзных фич.
6. **Review** — `superpowers:requesting-code-review` перед merge серьёзной фичи.
7. **Verify** — `superpowers:verification-before-completion`. Для UI: запустить dev-сервер, пройти golden path в браузере. Для логики: запустить тест и убедиться, что вывод соответствует ожиданиям.
8. **Finish** — `superpowers:finishing-a-development-branch`. Решение: merge / PR / cleanup.
9. **Update docs** — обязательно: «Текущий статус» в CLAUDE.md + отметить выполненные задачи в плане. Опционально: README, CHANGELOG.

**Скоуп зафиксирован в спеке.** Любое расширение — обновить спеку + согласовать с Максимом.

**Перед демо клиенту:**
- [ ] 4 golden paths работают (Discovery→Buy / Saray / Gift / Account)
- [ ] RU и EN переключаются корректно на всех 10 экранах
- [ ] Темизация (dark default) корректна
- [ ] Lighthouse Performance ≥ 80 mobile, Accessibility ≥ 90
- [ ] Нет консольных ошибок и warning'ов
- [ ] Vercel preview задеплоен и доступен
- [ ] CLAUDE.md актуален

## Среды

| Среда | Адрес / триггер | Деплой |
|---|---|---|
| local | `npm run dev` → `http://localhost:3000` | вручную |
| preview | Vercel (push в `feature/*`) | auto после `vercel link` (Phase 9) |
| prod | Vercel (`master` → `milagold-prototype.vercel.app`) | **только** ручной promote после команды Максима |

## Setup на свежей машине

```bash
# 1. Системные пакеты
winget install OpenJS.NodeJS.LTS    # Linux/macOS: nvm install --lts
winget install Git.Git
winget install GitHub.cli            # опционально, для gh repo ops

# 2. Клон и установка
git clone <repo-url> milana_gold
cd milana_gold
npm install

# 3. Claude Code plugins (если используется Claude Code)
# /plugin install superpowers@claude-plugins-official
# /plugin install vercel@claude-plugins-official
# /reload-plugins

# 4. Vercel CLI (для деплоя — Phase 9+)
npm i -g vercel
vercel login                          # OAuth device flow
vercel link --yes                     # привязка к проекту milagold-prototype

# 5. Запуск
npm run dev
```

## State не в git

- `node_modules/` — gitignored, восстанавливается `npm install`
- `.next/` — build cache, gitignored
- `.vercel/` — project IDs от `vercel link`, per-machine
- `.env.local` — реальные секреты (если появятся), per-machine, gitignored
- `MilanoGold_*.{md,xlsx}` + `БрендБук.pdf` + `brandbook.txt` + `files.zip` — брендовые исходники, untracked в корне
- Memory-правила Claude Code (.env permission, prod deploy permission) — локально на конкретной инсталляции; на новой машине либо проговорить заново, либо опираться на правила в этом файле.

## Доступные user-level скилы

Установлены в `C:\Users\Max\.claude\skills\` — доступны автоматически всем сессиям и subagent'ам через инструмент `Skill`.

| Skill | Когда применять | Источник |
|---|---|---|
| `docker-multitenancy` | Пишешь / ревьюишь / дебажишь `docker-compose.yml`; есть reverse proxy (Traefik/nginx-proxy/Caddy); dev/stage/prod-копии на одном хосте; симптомы коллизий («Router defined multiple times», «container name already in use», коллизии DNS) | `~/.claude/skills/docker-multitenancy/SKILL.md` |

Subagent'ам (`feature-dev:code-architect`, `feature-dev:code-reviewer`, `general-purpose`, `Explore`) при делегировании compose-задач в промпте явно указывать: «применить `docker-multitenancy` skill» — у них есть доступ к инструменту `Skill`, но триггер скилла должен быть явным в задании.

## Ссылки внутрь

- План реализации: [`docs/superpowers/plans/2026-04-27-milagold-prototype-build.md`](./docs/superpowers/plans/2026-04-27-milagold-prototype-build.md)
- Дизайн-спека: [`docs/superpowers/specs/2026-04-27-milagold-prototype-design.md`](./docs/superpowers/specs/2026-04-27-milagold-prototype-design.md)
- Шаблон CLAUDE.md (универсальный): [`docs/CLAUDE_MD_TEMPLATE.md`](./docs/CLAUDE_MD_TEMPLATE.md)

## Контакты

- Заказчик: Mila Gold (мастерская на Гранд-базаре, Стамбул)
- Команда: Максим Ерохин (max.eroxin.llm@gmail.com)
- Demo URL: `https://milagold-prototype.vercel.app` (создаётся в Phase 9)
