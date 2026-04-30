# CLAUDE.md — универсальный шаблон и правила сопровождения

> **v3 · 2026-04-30** — переработано под фактический набор плагинов (superpowers, vercel, frontend-design, template-bridge, claude-md-management, feature-dev, code-review, commit-commands), MCP-серверов (Context7, Playwright, Vercel, IDE, Notion) и user-level скилов (`docker-multitenancy`).
>
> Гайд по созданию и поддержке `CLAUDE.md` (бриф проекта для Claude Code) в любом репозитории — фронтенд-прототип, продакшн-бэкенд, монорепо, AI-приложение, библиотека, data-pipeline.
> Используй документ как чек-лист при создании файла или как ТЗ для расширения существующего.

---

## 1. Назначение CLAUDE.md

`CLAUDE.md` — **первоисточник контекста** для Claude Code в репозитории. Файл отвечает на пять вопросов:

1. **Что это за проект** и какой стек.
2. **Какие правила коллаборации** жёсткие, какие гибкие.
3. **Какой SDLC / Agile-процесс** и как именно идёт работа.
4. **Какой текущий статус** — что готово, что в работе, что заблокировано.
5. **Куда смотреть за деталями** — ТЗ, ADR, runbook'и, плану, спеки.

Файл — **живой**: обновляется при изменении стека / структуры / процесса / скоупа и после каждой завершённой Phase / фичи / релиза. Stale-CLAUDE.md хуже его отсутствия — он вводит агента в заблуждение.

**Принцип проектирования правил** — называй конкретные инструменты. «Используй `superpowers:brainstorming` перед creative-задачей» — рабочее правило. «Думай перед тем как делать» — нет.

---

## 2. Обязательные правила (включить в любой проект)

Эти 15 правил должны попасть в раздел **«Жёсткие правила»** независимо от типа проекта.

### 2.1 Документ как код

1. **CLAUDE.md — живой документ.** Изменилась структура / стек / скоуп / процесс — правим сразу. После каждой завершённой Phase / фичи / релиза — обновляем «Текущий статус». Раз в спринт — аудит через `claude-md-management:claude-md-improver`.

### 2.2 Источники правды

2. **Context7 обязателен** для любого вопроса по сторонней библиотеке / SDK / CLI / cloud-сервису (даже популярным — React, Next.js, FastAPI, Django, Spring, Tailwind, Anthropic SDK, Vercel CLI). Сначала `mcp__plugin_context7_context7__resolve-library-id` → `query-docs`, потом ответ. Training data модели может отставать. Не использовать для рефакторинга / бизнес-логики / общих концепций.

### 2.3 Дисциплина процесса (Superpowers)

3. **Superpowers — рабочий стандарт.** Не пытайся «помнить» правило — вызывай скил.

   | Этап | Скилл | Когда |
   |---|---|---|
   | Сценарий / дизайн | `superpowers:brainstorming` | Перед любой creative-задачей (новая фича, экран, эндпоинт). |
   | Письменный план | `superpowers:writing-plans` | Multi-step задача (3+ шага). Задачи 2-5 минут с acceptance. |
   | Исполнение плана (отдельной сессией) | `superpowers:executing-plans` | Готовый план в `docs/superpowers/plans/`, нужны чек-пойнты. |
   | Исполнение в текущей сессии | `superpowers:subagent-driven-development` | Независимые задачи плана можно делегировать subagent'ам. |
   | Тесты | `superpowers:test-driven-development` | Production-код: RED → GREEN → REFACTOR. |
   | Бaги | `superpowers:systematic-debugging` | Любой баг / падение теста / неожиданное поведение. |
   | Параллельная работа | `superpowers:dispatching-parallel-agents` | 2+ независимых трека (нет shared state / sequential deps). |
   | Изоляция фичи | `superpowers:using-git-worktrees` | Длинная фича — не блокировать main workspace. |
   | Self-review перед PR | `superpowers:requesting-code-review` | Перед merge серьёзной фичи. |
   | Принять чужой review | `superpowers:receiving-code-review` | Не соглашаться слепо — верифицировать. |
   | Эвиденс перед claim'ом | `superpowers:verification-before-completion` | Перед «готово / тесты пройдены / деплой ОК». |
   | Завершение ветки | `superpowers:finishing-a-development-branch` | После реализации (merge / PR / cleanup). |
   | Создание скилла | `superpowers:writing-skills` / `skill-creator:skill-creator` | Если задача повторяется 3+ раза, упакуй в скилл. |

### 2.4 Делегирование (subagents)

4. **Multiple subagents — для нетривиальных задач.** Делегируй независимые треки специализированным агентам, не делай всё в основной сессии.

   | Агент | Когда |
   |---|---|
   | `Explore` | Read-only поиск (Glob / Grep / read-window): «где определено X», «что использует Y». |
   | `feature-dev:code-explorer` | Глубокий анализ существующих фич — execution paths, архи-слои, зависимости. |
   | `feature-dev:code-architect` | Дизайн архитектуры новой фичи — file plan, component design, data flow. |
   | `feature-dev:code-reviewer` | Аудит на bugs / security / quality с confidence-фильтрацией. |
   | `superpowers:code-reviewer` | Review против исходного плана и стандартов. |
   | `general-purpose` | Широкий research / multi-step с неопределённой стратегией. |
   | `Plan` | Дизайн пошагового implementation-плана. |
   | `vercel:ai-architect` | Дизайн AI-приложений (AI SDK, агенты, workflows, MCP). |
   | `vercel:deployment-expert` | Vercel deploy / CI/CD / preview / rollback / env / domains. |
   | `vercel:performance-optimizer` | Core Web Vitals / rendering / caching / images / bundle. |
   | `code-simplifier:code-simplifier` | Упростить недавно изменённый код, сохранив поведение. |

   Не дублируй: если делегировал поиск `Explore` — не повторяй сам.

### 2.5 Внешние системы (MCP)

5. **MCP servers — основной канал к внешним системам.**

   | MCP | Использование |
   |---|---|
   | `mcp__plugin_context7_context7__*` / `mcp__claude_ai_Context7__*` | Документация (правило 2). |
   | `mcp__plugin_playwright_playwright__*` | Browser-автоматизация: golden-path тесты, snapshot, fill_form, screenshot. |
   | `mcp__plugin_vercel_vercel__*` | Vercel: deploy, logs, projects, list_deployments, search_vercel_documentation, toolbar threads. |
   | `mcp__ide__getDiagnostics` / `mcp__ide__executeCode` | TypeScript / Python diagnostics, code execution. |
   | `mcp__claude_ai_Notion__*` / `mcp__claude_ai_Gmail__*` / `mcp__claude_ai_Google_Calendar__*` | Внешний project-management / коммуникация (по необходимости). |

### 2.6 SDLC и Agile

6. **Conventional Commits**: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`, `perf:`, `build:`, `ci:`. Серьёзные фичи — ветка `feature/<slug>` + PR с шаблоном. Минимум один зелёный CI gate перед merge. Squash-merge в основную ветку. Скилы commit'инга — `commit-commands:commit` / `commit-commands:commit-push-pr` / `commit-commands:clean_gone`.

7. **Agile-итерации.** Спринты / Phase'ы с явной целью и acceptance. Скоуп зафиксирован в спеке — расширение требует обновить спеку + согласовать с владельцем.

8. **Update docs после Phase / фичи / релиза.**
   - «Текущий статус» в CLAUDE.md — обязательно.
   - `CHANGELOG.md` (Keep a Changelog) — релизные изменения.
   - `README.md` — изменение user-facing команд / setup.
   - `docs/adr/` — архитектурные решения с trade-off'ами.
   - `docs/runbook/` — операционные процедуры (deploy, rollback, recovery).

### 2.7 Качество и проверка

9. **TDD where applicable.** Production-код без failing-test-first — нет (`superpowers:test-driven-development`). Прототипный UI — minimum smoke (`mcp__plugin_playwright_playwright__*` golden path) + Lighthouse + manual walkthrough.

10. **Verification before completion.** Не говорить «готово» / «фикс работает» / «тесты проходят» / «деплой успешен» без запуска команды и проверки вывода. Evidence before assertions.
    - Общий — `superpowers:verification-before-completion`.
    - Frontend на Vercel — `vercel:verification` (сквозной flow браузер → API → данные → ответ).

### 2.8 Безопасность и контроль

11. **Никаких реальных секретов в репо.** Только `.env.example` со заглушками. Изменения в `.env*` — только с явного разрешения владельца. Локальная синхронизация — `vercel:env-vars` (`vercel env pull`).

12. **Production deploy — только после явной команды владельца.** Dev / preview — автоматом. Запретные действия (force-push в main, drop таблиц, rollback продакшна) — только с подтверждением. Скилл — `vercel:deployments-cicd`.

13. **Risky actions — спрашиваем.** Уничтожимые / необратимые / shared-state изменения (delete branch, force-push, kill process, rm -rf, отправка в публичные каналы, upload в третьи сервисы) — confirm before action.

### 2.9 Доменные скилы

14. **Domain-specific skills — обязательны при триггере.**
    - `docker-multitenancy` — `docker-compose.yml` за общим reverse proxy (Traefik/nginx-proxy/Caddy), dev/stage/prod на одном хосте. Префикс `${COMPOSE_PROJECT_NAME}` для всех глобальных идентификаторов.
    - `claude-api` — apps на Anthropic SDK (обязательно prompt caching).
    - `vercel:next-cache-components` — Next.js 16 PPR / `use cache` / `cacheTag`.
    - Другие user-level скилы (`~/.claude/skills/`) — по триггерам в их фронтматтере.

### 2.10 Memory

15. **Memory system — пишем для будущего себя.** Auto-memory в `~/.claude/projects/<sanitized-path>/memory/`. Сохраняй:
    - **user** — роль / экспертиза / предпочтения владельца.
    - **feedback** — корректировки **и** подтверждения подхода («yes — keep doing X»).
    - **project** — кто что делает / зачем / к когда (absolute dates, не «через неделю»).
    - **reference** — указатели на внешние системы (Linear / Slack / Grafana / Notion).
    Не сохраняй то, что выводимо из git / кода / package.json (file paths, git history, debug recipes).

---

## 3. Гибкие правила (адаптируй под тип проекта)

### 3.1 Frontend / Прототип

- **Дизайн-токены и брендбук** в CLAUDE.md (HEX/Pantone, шрифты, минимальные размеры лого).
- **Mock-данные** явно маркируем (`MOCK_NOTICE.txt` в папке).
- **Lighthouse-минимум** фиксируем (Performance ≥ 80 mobile, Accessibility ≥ 90).
- **I18N**: поддерживаемые локали + расширяемость архитектуры.
- **Темизация**: default theme + список тем.
- **Golden paths** — явный список user-flow'ов, которые должны работать перед демо.

**Скилы для frontend:**

| Скилл | Когда |
|---|---|
| `frontend-design:frontend-design` | Создание distinctive UI — production-grade компоненты, страницы. Избегает generic AI-эстетики. |
| `vercel:nextjs` | Любая работа с App Router — routing, Server Components, Server Actions, Cache Components, middleware/proxy. |
| `vercel:react-best-practices` | **Авто-триггер** после редактирования 2+ TSX — checklist по структуре / hooks / a11y / performance / TS-патернам. |
| `vercel:shadcn` | shadcn/ui — CLI, установка компонентов, композиция, кастомные registries, темизация, Tailwind. |
| `vercel:turbopack` | Bundler-оптимизация, HMR, build issues, Webpack→Turbopack. |
| `vercel:next-cache-components` | Next.js 16 — PPR, `use cache`, `cacheLife`, `cacheTag`, `updateTag`. |
| `vercel:next-upgrade` | Upgrade Next.js по официальным codemod'ам. |
| `vercel:routing-middleware` | Перехват запросов до кэша, rewrites, redirects, персонализация. |
| `vercel:verification` | Сквозной flow «браузер → API → данные» — на dev-server start или симптомах «почему не работает». |
| `playwright` MCP | Golden-path тесты в браузере (snapshot, navigate, fill_form, click, screenshot). |

### 3.2 Backend / Production

- ADR в `docs/adr/`, runbook'и в `docs/runbook/`.
- DoD / DoR (`docs/dod.md`, `docs/dor.md`).
- Бизнес-правила в `BUSINESS_RULES.md` с инвариантами BR-XXX.
- Версионируемые промпты для LLM — `prompts/vN/`.
- Раздел «Внешние сервисы / получение секретов» с подводными камнями.
- Observability: stack (structlog / Prometheus / Sentry / Grafana) + где смотреть логи / метрики.
- Безопасность: SECURITY.md, threat-model, secrets-rotation policy.

**Скилы для backend:**

| Скилл | Когда |
|---|---|
| `docker-multitenancy` | `docker-compose.yml` за общим reverse proxy, dev/stage/prod на одном хосте. |
| `vercel:vercel-functions` | Serverless / Edge / **Fluid Compute** (default), streaming, Cron Jobs, runtime config. |
| `vercel:vercel-sandbox` | Ephemeral Firecracker microVMs для AI-генерированного кода / user-input. |
| `vercel:vercel-storage` | Blob (public/private), Edge Config, Marketplace storage (Neon Postgres, Upstash Redis). |
| `vercel:routing-middleware` | Framework-agnostic перехват запросов (Edge / Node.js / Bun runtime). |
| `vercel:runtime-cache` | Per-region key-value кэш с tag-based invalidation, шарится между Functions / Middleware / Builds. |
| `vercel:workflow` | Durable workflows (WDK) — pause/resume, retries, step-based execution, crash-safe orchestration. |

### 3.3 AI-приложения

- **Vercel AI Gateway** через `"provider/model"` строки (плоский синтаксис) — **не** подключать `@ai-sdk/anthropic` напрямую без явной причины. Преимущества: model fallback, observability, zero data retention, единый billing.
- **Безопасность**: PII в промптах, prompt injection, токены без rate-limiting.
- **Эвалы / benchmarks** — `evals/<feature>/{cases.jsonl,baseline.md}`.
- **Версионирование промптов** — `prompts/vN/` с changelog.

**Скилы для AI:**

| Скилл | Когда |
|---|---|
| `vercel:ai-sdk` | AI SDK v6 — chat / generateText / structured output / tool calling / agents / MCP / streaming / embeddings / reranking / image generation. |
| `vercel:ai-gateway` | Unified API — model routing, provider failover, cost tracking, observability. |
| `vercel:chat-sdk` | Multi-platform chat bots (Slack / Telegram / Teams / Discord / Linear / GitHub) с одним кодом. |
| `claude-api` | Apps на Anthropic SDK — обязательно prompt caching; миграции между моделями (4.5→4.6→4.7). |
| `vercel:vercel-agent` | AI-powered code review + production investigation. |

### 3.4 Монорепо

- Workspace tooling: pnpm / turborepo / nx / cargo workspaces — какие пакеты есть.
- Shared-пакеты (`@repo/*`, `packages/`) — где их редактировать.
- Root-конфиги: `tsconfig.base.json`, `eslint.config.js`, `.prettierrc`.

**Скилы:** `vercel:next-forge` (production-grade Turborepo SaaS-старт от Vercel — `npx next-forge init`, `@repo/*` пакеты).

### 3.5 Библиотека / OpenSource

- API stability promise (semver, breaking-change policy).
- Поддерживаемые версии runtime'а / framework'а.
- Релиз-флоу (changesets / release-please).
- Contributor onboarding (CONTRIBUTING.md).

### 3.6 Data pipeline / ML

- Источники данных, схемы, владельцы.
- Versioning датасетов / моделей (DVC / MLflow / W&B).
- Reproducibility: seed'ы, requirements pinning, окружение.
- Eval-критерии и где живут benchmark'и.

### 3.7 Vercel deployment (cross-cutting)

**Современные практики (актуально 2026-02):**

- **`vercel.ts`** — рекомендуемый формат конфигурации (TypeScript + dynamic logic + env access). Заменяет `vercel.json`. Установить `@vercel/config`, экспортировать typed config с `routes`, `crons`, headers, rewrites.
- **Fluid Compute** — default для Functions / Middleware. Регулярный Node.js, переиспользование инстансов, graceful shutdown, request cancellation. **Edge Functions deprecated** — не использовать.
- **Node.js 24 LTS** — текущий default. Node 18 deprecated.
- **Functions timeout** — 300s default на всех планах.
- **Pricing** — Active CPU (CPU time + provisioned memory + invocations), не GB-seconds.
- **Vercel Postgres / Vercel KV больше не предлагаются** — через Marketplace (Neon Postgres, Upstash Redis).
- **Bun + Rust runtimes** — поддерживаются Functions.

**Скилы:**

| Скилл | Когда |
|---|---|
| `vercel:bootstrap` | Setup репо со связанными ресурсами Vercel — preflight, provisioning, env keys, db/dev startup. |
| `vercel:deployments-cicd` | Deploy / promote / rollback / inspect / `--prebuilt` / CI workflow files. |
| `vercel:env-vars` | `.env` / `vercel env` / OIDC tokens / env-specific config. |
| `vercel:vercel-cli` | CLI: deploy / env / link / logs / domains. |
| `vercel:auth` | Clerk (native Marketplace) / Descope / Auth0 для Next.js. |
| `vercel:marketplace` | Discover / install marketplace integrations (БД, CMS, auth, services). |

**Команды-минимум:**

```bash
npm i -g vercel
vercel login
vercel link --yes
vercel env pull .env.local           # синхронизация envs локально
vercel deploy                         # preview deploy
vercel deploy --prod                  # prod (только после явной команды владельца!)
```

---

## 4. Рекомендуемая структура CLAUDE.md

Базовый каркас. Сокращай для маленьких проектов, расширяй для production.

```markdown
# CLAUDE.md — <Project> · <kind>

> Living-doc preface (одно предложение).

## Проект
Кратко: что это, для кого, цель, ссылка на ТЗ / спеку.

## Стек
Таблица «слой / технологии» с версиями.

## Жёсткие правила
Нумерованный список — минимум 14 правил из секции 2 (с **конкретными** именами скилов / агентов / MCP).

## Workflow (Agile + SDLC)
Pipeline: эпик → brainstorm → plan → реализация (TDD) → review → verify → finish → close.
DoD-чек-лист.

## Команды
Bash-блок: dev / build / test / lint / deploy / migrate / seed.

## Среды
Таблица: local / dev / staging / prod, кто куда деплоит и по какому триггеру.

## Архитектура
ASCII-диаграмма high-level + ссылки на детали.

## Структура репо
Tree с комментариями по папкам.

## Setup на свежей машине
Bash-блок: системные пакеты → клон → install → linking → запуск.

## State не в git
Список того, что live на машине / в облаке.

## Внешние сервисы / секреты
ENV-vars + где их брать + подводные камни.

## Бизнес-правила (если есть)
Ссылка на `BUSINESS_RULES.md`.

## Реестр инструментов
- Скилы (user-level + plugin) — таблица с триггерами.
- Subagents — таблица с применением.
- MCP servers — таблица.
- Hooks (settings.json) — что автоматизировано.

## Текущий статус (<YYYY-MM-DD>)
**Сделано** / **Не сделано / блокеры** / **Открытые вопросы**.
Обновлять после каждой Phase / фичи / релиза.

## Контакты
Заказчик / команда / email / demo URL / project-management.

## Ссылки внутрь
ТЗ / ADR / runbook'и / плану / спеки / CHANGELOG / BUSINESS_RULES.
```

---

## 5. Реестр инструментов (что подключено в окружении)

Раздел «Реестр инструментов» в CLAUDE.md проекта — **самый недооценённый**. Он явно показывает агенту, какие инструменты доступны и когда их использовать. Ниже — что в нём писать.

### 5.1 Skills

User-level (`~/.claude/skills/`) и plugin-level. В CLAUDE.md проекта дублируй только то, что **обязательно для этого проекта**.

```markdown
## Реестр скилов

| Скилл | Триггер |
|---|---|
| `superpowers:brainstorming` | Перед любой creative-задачей. |
| `superpowers:writing-plans` | Multi-step (3+ шага). |
| `superpowers:test-driven-development` | Production-код. |
| `superpowers:verification-before-completion` | Перед claim'ом success. |
| `superpowers:systematic-debugging` | Любой баг / падение теста. |
| `vercel:nextjs` | Любая работа с App Router. |
| `vercel:react-best-practices` | Авто после редактирования 2+ TSX. |
| `vercel:shadcn` | Установка / композиция компонентов. |
| `frontend-design:frontend-design` | Создание production-grade UI. |
| `docker-multitenancy` | Compose-файлы за общим reverse proxy. |
| `claude-md-management:claude-md-improver` | Раз в спринт — аудит CLAUDE.md. |
| `commit-commands:commit-push-pr` | Готовая фича — коммит, push, PR. |
```

### 5.2 Subagents

```markdown
## Реестр subagent'ов

| Агент | Применение |
|---|---|
| `Explore` | Read-only поиск (Glob / Grep / read-window). |
| `feature-dev:code-explorer` | Глубокий анализ существующих фич. |
| `feature-dev:code-architect` | Архитектура новой фичи. |
| `feature-dev:code-reviewer` | Аудит на bugs / security / quality. |
| `vercel:ai-architect` | AI-приложения. |
| `vercel:performance-optimizer` | Core Web Vitals / caching / bundle. |
| `general-purpose` | Широкий research. |
| Любой агент с `isolation: "worktree"` | Длинная фича без блокировки workspace. |
```

### 5.3 MCP servers

```markdown
## MCP серверы

| Сервер | Используем для |
|---|---|
| `claude.ai Context7` / `plugin context7` | Документация библиотек (правило 2). |
| `plugin playwright` | UI golden-path / smoke / screenshots. |
| `plugin vercel` | Deploy / logs / projects / docs / toolbar. |
| `ide` | TypeScript diagnostics / executeCode. |
| `claude.ai Notion` | Задачи / документы (если используется). |
```

### 5.4 Hooks (settings.json)

Хуки автоматизируют то, что Claude должен делать **каждый раз**. Они исполняются хостом, не моделью — поэтому надёжнее, чем правила в CLAUDE.md.

**Реальный пример** (PostToolUse Vitest — уже настроен в `~/.claude/settings.json`):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [{
          "type": "command",
          "command": "jq -r '.tool_input.file_path // empty' | { read -r f; case \"$f\" in *.ts|*.tsx|*.js|*.jsx) ;; *) exit 0 ;; esac; if grep -qs '\"vitest\"' package.json 2>/dev/null; then npx vitest related \"$f\" --run 2>/dev/null; fi; }",
          "statusMessage": "Running related tests..."
        }]
      }
    ]
  }
}
```

**Что автоматизируется типично:**

| Хук | Эффект |
|---|---|
| `PostToolUse(Write\|Edit)` → `vitest related --run` | После каждого редактирования TS/TSX — связанные тесты. |
| `PostToolUse(Write\|Edit)` → `eslint --fix` | Авто-фикс lint. |
| `PostToolUse(Bash → git commit)` → `gh pr create --draft` | Авто-черновик PR после коммита. |
| `Stop` → notification | Уведомление, когда Claude закончил. |
| `UserPromptSubmit` → load-context | Подгрузить контекст по матчингу регекса в промпте. |

В CLAUDE.md проекта фиксируй только **уникальные для проекта** хуки + ссылку на `~/.claude/settings.json` (global) или `.claude/settings.json` (per-project). Для конфигурации хуков — скилл `update-config`.

### 5.5 Memory system

Auto-memory в `~/.claude/projects/<sanitized-path>/memory/` (например для milana_gold: `~/.claude/projects/D--Projects-milana-gold/memory/`).

| Тип | Когда сохранять | Пример |
|---|---|---|
| `user` | Роль / экспертиза / предпочтения владельца. | «Senior FE; deep React; new to backend — frame backend explanations via FE analogues.» |
| `feedback` | Корректировки **и** подтверждения подхода. | «Don't mock DB in tests — burned by mock/prod divergence in Q3.» |
| `project` | Кто / что / зачем / когда (absolute dates). | «Merge freeze 2026-03-05 — mobile release cut.» |
| `reference` | Указатели на внешние системы. | «Pipeline bugs tracked in Linear project INGEST.» |

**Что НЕ сохранять:** код-патерны, file paths, git history, debug recipes — это выводимо из репо.

---

## 6. Workflow: unified pipeline

Канонический pipeline (template-bridge:unified-workflow + superpowers).

```
1. Эпик / Phase            → формулируем цель + acceptance, фиксируем в docs/superpowers/plans/
                              или в «Текущий статус» CLAUDE.md
2. Brainstorm              → superpowers:brainstorming
                              согласуем намерение и UX до кода
3. Plan                    → superpowers:writing-plans
                              задачи 2-5 минут с явным acceptance
4. Sub-tasks (optional)    → bd create / GitHub issues / TodoWrite
                              parent-child + blocks deps если используется beads
5. Isolate (optional)      → superpowers:using-git-worktrees
                              для длинных фич — отдельный worktree
6. Implement (TDD)         → superpowers:test-driven-development
                              RED → GREEN → REFACTOR
                              || параллельные треки → superpowers:dispatching-parallel-agents
7. Review                  → superpowers:requesting-code-review
                              + feature-dev:code-reviewer agent
8. Verify                  → superpowers:verification-before-completion
                              + vercel:verification (для frontend)
                              запуск команды и проверка вывода
9. Finish                  → superpowers:finishing-a-development-branch
                              решение: merge / PR / cleanup
10. Commit + PR            → commit-commands:commit-push-pr
11. Update docs            → CLAUDE.md «Текущий статус» + CHANGELOG если релиз
12. Close                  → bd close / GitHub close
```

**Правила pipeline'а:**

- Production-кода без failing-test-first — нет.
- Completion-claim'а без verification-команды — нет.
- Работы без acceptance — нет.
- **Side quest** (нашли баг по дороге): `bd create -t bug` + `bd dep add new current --type discovered-from`, не отвлекаемся, возвращаемся.
- **Перед использованием новой библиотеки**: всегда `Context7 resolve-library-id → query-docs`.

---

## 7. Триггеры обновления CLAUDE.md

Файл правится **обязательно** при:

- Изменении стека (новая зависимость / удалена / major-bump).
- Изменении структуры папок (новая корневая директория, переименование, перенос).
- Изменении SDLC (новая ветка-стратегия, CI / CD step, deploy-флоу, gating).
- Завершении Phase / sprint / релиза → секция «Текущий статус».
- Появлении новых внешних сервисов / секретов / MCP-серверов.
- Установке нового user-level скилла / плагина → раздел «Реестр инструментов».
- Изменении контактов / demo URL.
- Изменении правил коллаборации (новый запрет, новое разрешение).
- Любом feedback'е владельца, который должен повлиять на будущие действия агента.

**Не правится** для: обычных коммитов в фичи, мелких фиксов, рутинных bump'ов.

**Регулярная сверка** — раз в спринт через `claude-md-management:claude-md-improver` (см. промпт 8.3).

---

## 8. Анти-паттерны

| ❌ Не делай | ✅ Делай вместо |
|---|---|
| Дублировать ТЗ в CLAUDE.md | Линковать на `TZ_*.md` / `docs/spec/*` |
| Списки фич с дедлайнами | CHANGELOG / issue tracker |
| Оставлять устаревшие секции | Удалять / архивировать |
| Писать «всё под Claude» | Делать понятным и для человека |
| Вставлять секреты, токены | `.env.example` со заглушками |
| Превращать в туториал | Туториал — README; CLAUDE.md — правила и контекст |
| Размывать «жёсткие правила» в общих фразах | **Конкретные глаголы и имена скилов**: «использовать `superpowers:brainstorming` перед creative-задачей» |
| Описывать code style в CLAUDE.md | `.editorconfig` / ESLint / Prettier / ruff config |
| Использовать **Edge Functions** на Vercel | Fluid Compute (default) с регулярным Node.js |
| Подключать `@ai-sdk/anthropic` напрямую | Vercel AI Gateway с `"provider/model"` строками |
| `vercel.json` для конфига | `vercel.ts` с `@vercel/config` (typed) |
| `Vercel Postgres` / `Vercel KV` | Marketplace: Neon Postgres / Upstash Redis |
| Полагаться на Node 18 | Node 24 LTS (default с 2026) |
| Хардкод имён в Traefik / compose-лейблах | `${COMPOSE_PROJECT_NAME}-*` префикс (`docker-multitenancy` skill) |
| Сохранять в memory код-патерны и file paths | Только то, что не выводимо из репо |
| «Готово», не запустив команду | `superpowers:verification-before-completion` |
| Решать всё в основной сессии | Делегировать subagent'ам независимые треки |
| Дублировать работу subagent'а в основной сессии | Если делегировал — доверяй и не повторяй |
| Опираться только на training data модели | Context7 → query-docs перед ответом про библиотеку |

---

## 9. Готовые промпты (копируй — ставь задачу Claude)

### 9.1 Создать CLAUDE.md с нуля

```
Создай CLAUDE.md для проекта <name>.

Тип: <frontend prototype | production backend | monorepo | AI app | library | data pipeline>.
Стек: изучи `package.json` / `pyproject.toml` / `Cargo.toml` + README.
Структура: вытащи через Glob и LS.
Текущий статус: Phase <N> — <что сделано, что в работе, что блокирует>.
Контакты: <name> <email>.
Demo URL: <url или «будет создан в Phase X»>.

Применить ВСЕ обязательные правила из секции 2 файла `docs/CLAUDE_MD_TEMPLATE.md`
(15 правил с конкретными именами скилов / агентов / MCP).
Гибкие правила — добавить только релевантные типу проекта (секция 3).
Структуру файла — по секции 4.
«Реестр инструментов» (секция 5) — заполнить по факту.
Язык — <русский | английский>.
```

### 9.2 Дополнить существующий CLAUDE.md

```
Прочти `docs/CLAUDE_MD_TEMPLATE.md` (v3) и текущий `CLAUDE.md`.

Внеси:
1. Все обязательные правила из секции 2, которых не хватает
   (с конкретными именами скилов / агентов / MCP).
2. Workflow-секцию (секция 6 шаблона), если её нет.
3. Среды-таблицу.
4. Setup на свежей машине.
5. State не в git.
6. Реестр инструментов (секция 5): таблицы скилов / агентов / MCP / хуков.
7. Ссылки внутрь.

Сохранить специфичные секции (дизайн-токены, скоуп, контакты, текущий статус).
Не дублировать правила — мерджить по смыслу.
Conventional Commits: `docs: extend CLAUDE.md per universal template v3`.
```

### 9.3 Аудит CLAUDE.md (раз в спринт / релиз)

```
Прогони `claude-md-management:claude-md-improver`:
1. Найди все CLAUDE.md в репо (root + docs/).
2. Сверь с `docs/CLAUDE_MD_TEMPLATE.md`.
3. Quality-report: чего не хватает, что устарело, что дублируется.
4. После одобрения — внеси точечные правки.

Дополнительно — sanity check:
- Стек ↔ package.json / lockfile
- Структура папок ↔ Glob/LS
- Команды ↔ запускаются
- Реестр инструментов ↔ ~/.claude/skills/ + settings.json:enabledPlugins
- Текущий статус ↔ git log с начала спринта
```

### 9.4 Recommend automations

```
Прогони `claude-code-setup:claude-automation-recommender`:
- Проанализируй кодбазу.
- Предложи: какие хуки в settings.json, какие subagents, какие скилы,
  какие плагины, какие MCP-серверы.
- Привяжи каждое предложение к конкретному boilerplate-таску, который оно убивает.
```

### 9.5 Найти специалиста (агент-шаблон)

```
Прогони `template-bridge:browse-templates` или `template-bridge:template-catalog`.
Задача требует специалиста: <блокчейн / game dev / Kubernetes / Rust / data science / video processing>.
Найди подходящий агент в каталоге (413+ агентов, 26 категорий).
Установи и используй.
```

### 9.6 Создать новый user-level скилл

```
Прогони `skill-creator:skill-creator`:
1. Опиши: имя, триггеры (ключевые слова, симптомы, паттерны путей), контент.
2. Сгенерируй SKILL.md с правильным фронтматтером
   (name + description с триггерами).
3. Помести в `~/.claude/skills/<name>/SKILL.md`.
4. Прогони evals для проверки тригерности.
5. Упомяни в CLAUDE.md проекта (раздел «Реестр инструментов»).
```

### 9.7 Делегирование задачи subagent'у с применением скилла

```
Делегируй <feature-dev:code-architect | feature-dev:code-reviewer | general-purpose | vercel:ai-architect>.

Задача: <краткое описание>.
Контекст: <файлы / симптомы / acceptance>.
Что я уже проверил: <ruled-out hypotheses>.

Обязательно применить:
- `superpowers:brainstorming` (если creative).
- `docker-multitenancy` (если затрагивает docker-compose.yml).
- `vercel:nextjs` (если App Router).
- <другие по применимости>.

Отчитаться: что сделал, какие правила скилла применил, какие нарушения нашёл,
конкретные файлы и строки в формате `file:line`.
```

### 9.8 Параллельные subagents (2+ независимых трека)

```
Прогони `superpowers:dispatching-parallel-agents`.

Треки (независимы — нет shared state, нет sequential deps):
1. <Track 1 — какой агент / какая задача>.
2. <Track 2 — какой агент / какая задача>.
3. ...

Все агенты — single message с multiple Agent tool uses (для параллельности).
Жду консолидированный отчёт.
```

### 9.9 Frontend golden-path smoke (Playwright MCP)

```
Прогони golden-path smoke через `mcp__plugin_playwright_playwright__*`:
1. browser_navigate → http://localhost:3000
2. browser_snapshot → проверить ключевые элементы
3. По шагам пройти flow: <Home → Catalog → Product → Cart → Checkout>
4. browser_take_screenshot на каждом шаге
5. browser_console_messages → проверить отсутствие ошибок

Acceptance: все шаги пройдены, нет console errors, скриншоты в `.playwright-mcp/`.
```

### 9.10 Vercel deploy preview / production

```
Preview:
  Прогони `vercel:deploy` (preview-режим).
  Подождать build-логи через `mcp__plugin_vercel_vercel__get_deployment_build_logs`.
  Проверить runtime через `vercel:verification` skill.

Production (только после явной команды владельца):
  Прогони `vercel:deploy` с production-флагом.
  После — `mcp__plugin_vercel_vercel__list_deployments` для подтверждения.
  Обновить «Текущий статус» в CLAUDE.md.
```

---

## 10. Чек-лист готовности CLAUDE.md

Перед тем как считать файл «достаточным»:

- [ ] Living-doc blockquote в первой строке после H1.
- [ ] Раздел «Жёсткие правила» — минимум **14 пунктов** из секции 2 (с конкретными именами скилов / агентов / MCP).
- [ ] Workflow-секция с pipeline'ом и DoD-чек-листом.
- [ ] Команды (dev / build / test / lint / deploy) — все запускаются.
- [ ] Таблица сред с триггерами деплоя.
- [ ] Setup на свежей машине — копипаст работает.
- [ ] Структура репо — соответствует реальности.
- [ ] Текущий статус — с датой, [x] и [ ].
- [ ] Контакты — email + demo URL.
- [ ] Ссылки внутрь — все живые (Glob проверкой).
- [ ] **Реестр инструментов** — таблицы скилов / агентов / MCP / хуков.
- [ ] Никаких секретов / токенов / паролей.
- [ ] Если в проекте `docker-compose.yml` — `docker-multitenancy` упомянут.
- [ ] Если на Vercel — учтены 2026-практики (Fluid Compute, vercel.ts, AI Gateway, Node 24).
- [ ] Если AI-приложение — Vercel AI Gateway с `"provider/model"` строками, не прямой `@ai-sdk/anthropic`.
- [ ] Если Next.js 16+ — упомянуты Cache Components (`use cache`, `cacheTag`).
- [ ] Memory system — указан путь к `~/.claude/projects/<sanitized>/memory/` если используется.
- [ ] Меньше 350 строк (если больше — выноси детали в `docs/`).

---

## 11. Версионирование шаблона

| Версия | Дата | Изменения |
|---|---|---|
| v1 | 2026-04-30 | Базовый шаблон: 12 правил, 5 типов проектов, скелет, триггеры, анти-паттерны, 4 промпта. |
| v2 | 2026-04-30 | Добавлен `docker-multitenancy` skill; раздел «User-level скилы и интеграция». |
| v3 | 2026-04-30 | Концретизация под фактический набор плагинов / агентов / MCP. 15 правил с маппингом этап→скилл (superpowers / vercel / frontend-design / claude-api), 11 субагентов с применением, 5 MCP-серверов с триггерами, hooks-секция (settings.json пример), memory system, новый тип «AI-приложения», Vercel-deployment cross-cutting секция (Fluid Compute / vercel.ts / Node 24 / AI Gateway), unified workflow pipeline, обновлённые анти-паттерны (Vercel 2026 deprecations), 10 готовых промптов (audit / automations / specialist / skill-creator / parallel agents / golden-path / deploy), чек-лист до 18 пунктов. |
