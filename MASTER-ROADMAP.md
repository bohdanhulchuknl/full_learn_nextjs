# Master Roadmap — Next.js Mastery Lab

Повна навчальна карта: 4 етапи, 63 практичні лабораторні. Лабораторні проходяться за порядком; тривалість — орієнтир, не причина пропускати практику.

## Phase 01 — Foundation

**Тижні 1–4 · 15 лабораторних · Результат:** самостійно побудований Next.js застосунок.

Джерела: [Next.js Learn](https://nextjs.org/learn), [React Learn](https://react.dev/learn), [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/).

| ID | Лабораторна | Практичний результат |
|---|---|---|
| L01 | Development Environment | Підготувати Node.js, pnpm, Git і VS Code; створити навчальне середовище. |
| L02 | TypeScript Fundamentals | Types, interfaces, generics, utility types, narrowing, unions і type guards. |
| L03 | React Components | Створити компоненти, працювати з props і композицією. |
| L04 | React State | Застосувати useState, useReducer, Context і state lifting. |
| L05 | React Hooks | Практикувати useEffect, useMemo, useCallback, useRef та обґрунтовувати, коли вони потрібні. |
| L06 | React Forms | Порівняти контрольовані/неконтрольовані форми та реалізувати валідацію. |
| L07 | App Router | Створити сторінки Dashboard, Projects, Tasks, Settings, layouts, route groups і boundaries. |
| L08 | Dynamic Routing | Застосувати dynamic segments, route groups і catch-all routes. |
| L09 | Navigation | Практикувати Link, redirect, useRouter, usePathname і search params. |
| L10 | Error Handling | Реалізувати й дослідити error.tsx, not-found.tsx, global-error.tsx. |
| L11 | Server Components | Отримувати дані на сервері та дослідити виконання Server Components. |
| L12 | Client Components | Додати інтерактивність і дослідити hydration. |
| L13 | Component Composition | Побудувати Server/Client composition, providers і slots; мінімізувати client boundary. |
| L14 | Suspense & Loading | Практикувати loading.tsx, Suspense і streaming. |
| L15 | Assets & SEO | Застосувати Metadata API, Image, Font, robots.txt і sitemap.xml. |

### Контрольна точка

Створи Next.js застосунок без покрокових підказок. Поясни різницю між page.tsx, layout.tsx, template.tsx і loading.tsx; покажи розуміння Server/Client Components та власну діаграму їх взаємодії.

## Phase 02 — Advanced Next.js

**Тижні 5–9 · 17 лабораторних · Результат:** функціональний full-stack застосунок і ADR про backend-підхід.

Джерела: [Next.js App Router](https://nextjs.org/docs/app), [React Server Components](https://react.dev/reference/rsc/server-components), [Next.js Caching](https://nextjs.org/docs/app/building-your-application/caching).

| ID | Лабораторна | Практичний результат |
|---|---|---|
| L16 | Data Fetching | Отримувати дані через fetch на сервері. |
| L17 | Parallel Fetching | Порівняти паралельні та послідовні запити. |
| L18 | Request APIs | Працювати з cookies, headers, params і searchParams. |
| L19 | Rendering Strategies | Дослідити static/dynamic rendering, SSR і prerendering. |
| L20 | Cache Components | Експериментувати з use cache, cacheLife і cacheTag; перевірити ізоляцію приватних даних. |
| L21 | Cache Revalidation | Оновлювати дані через revalidateTag і revalidatePath. |
| L22 | Server Actions | Створювати та викликати Server Functions. |
| L23 | Form Validation | Реалізувати Zod і server-side validation з error states. |
| L24 | Optimistic UI | Застосувати useOptimistic/useActionState і rollback. |
| L25 | Route Handlers | Створити REST endpoints з HTTP methods і коректними status codes. |
| L26 | API Design | Реалізувати pagination, filtering, sorting і DTO. |
| L27 | Proxy | Дослідити proxy.ts, redirects, rewrites і request headers. |
| L28 | File Uploads | Реалізувати upload, валідацію та зберігання файлів. |
| L29 | Node.js Backend | Створити окремий REST API. |
| L30 | Backend Architecture | Організувати modules, controllers, services і repositories. |
| L31 | Frontend/API Integration | Інтегрувати Next.js із Node.js API. |
| L32 | API Contracts | Спільно використовувати типи, Zod-схеми та error contracts. |

### Контрольна точка

Реалізуй один модуль Tasks у двох варіантах: Next.js full stack і Next.js + окремий Node.js API. Порівняй складність, HTTP-запити, тестування, швидкість розробки, авторизацію, помилки, масштабування та повторне використання. Напиши ADR, який обґрунтовує архітектуру фінального SaaS. Не переносити старі caching tutorials механічно на Next.js 16: перевіряй поточну офіційну документацію.

## Phase 03 — Software Engineering

**Тижні 10–15 · 19 лабораторних · Результат:** протестований, захищений SaaS із multi-tenant моделлю.

Джерела: [PostgreSQL Documentation](https://www.postgresql.org/docs/), [Prisma Documentation](https://www.prisma.io/docs), [OWASP Top 10](https://owasp.org/www-project-top-ten/), [Vitest](https://vitest.dev/), [Playwright](https://playwright.dev/).

| ID | Лабораторна | Практичний результат |
|---|---|---|
| L33 | Database Design | Спроєктувати ERD, нормалізацію та зв'язки даних. |
| L34 | Prisma Fundamentals | Створити schema/models і реалізувати CRUD. |
| L35 | Migrations & Seeding | Підготувати міграції, seed і rollback strategy. |
| L36 | Database Optimization | Дослідити індекси, EXPLAIN ANALYZE і N+1. |
| L37 | Transactions | Перевірити ACID, isolation і concurrent updates. |
| L38 | Data Access Layer | Створити server-only DAL, DTO і розділення відповідальностей. |
| L39 | Authentication | Реалізувати registration, login і logout. |
| L40 | Session Management | Побудувати secure cookies і життєвий цикл сесії. |
| L41 | Authorization | Реалізувати RBAC, permissions і ownership checks. |
| L42 | Multi-tenancy | Забезпечити ізоляцію організацій/тенантів. |
| L43 | Application Security | Дослідити XSS, CSRF, SQL injection і validation. |
| L44 | API Security | Реалізувати rate limiting, headers, CORS і керування secrets. |
| L45 | Unit Testing | Перевірити функції, бізнес-логіку, validators. |
| L46 | Integration Testing | Перевірити взаємодію з database/API. |
| L47 | E2E Testing | Покрити критичні користувацькі сценарії Playwright. |
| L48 | Component Testing | Перевірити UI, інтерактивність і accessibility. |
| L49 | Performance | Виміряти bundle, Web Vitals і профілювання. |
| L50 | SEO & Accessibility | Поліпшити metadata, семантичність і клавіатурну навігацію. |
| L51 | Modular Architecture | Побудувати feature modules, dependency boundaries та audit logs. |

### Контрольна точка та обов'язкові вимоги

Захищена система авторизації та тестування. Модель бази включає Users, Organizations, OrganizationMembers, Projects, Tasks, Comments, Invitations та AuditLogs. Досліди індексацію, N+1, транзакції, конкурентне оновлення й tenant isolation.

Для Security Attack Lab перевіряй і виправляй контрольовані випадки: доступ до чужої задачі, підміну ролі, виклик Server Action без прав, доступ до іншого tenant і обхід клієнтської валідації. Додай regression tests. Авторизацію перевіряй на кожній чутливій серверній операції; Proxy, Layout і приховування UI не є достатньою межею безпеки.

Критичні для безпеки, бази, authentication та testing лабораторні повинні мати автоматизовані тести. Переконайся в основних E2E-сценаріях: реєстрація, організація, запрошення, проєкт, задача, рольовий доступ, відмова без прав і недоступність видаленої задачі. Async Server Components перевіряй E2E там, де unit test runner не підтримує їх повноцінно.

## Phase 04 — Production Engineering

**Тижні 16–20 · 12 лабораторних · Результат:** задеплоєний продукт із CI/CD, моніторингом і recovery-процедурами.

Джерела: [Docker Documentation](https://docs.docker.com/), [GitHub Actions](https://docs.github.com/actions), [NGINX Documentation](https://nginx.org/en/docs/), [OpenTelemetry](https://opentelemetry.io/docs/), [Next.js Production Checklist](https://nextjs.org/docs/app/guides/production-checklist).

| ID | Лабораторна | Практичний результат |
|---|---|---|
| L52 | Docker Fundamentals | Створити Dockerfile, image і container. |
| L53 | Docker Compose | Запустити Next.js, Node.js, PostgreSQL, Redis і MinIO через Compose. |
| L54 | Production Build | Оптимізувати production build і standalone output. |
| L55 | Environment & Secrets | Валідувати env, secrets і конфігурацію. |
| L56 | CI Pipeline | Налаштувати GitHub Actions для lint, typecheck, tests та build. |
| L57 | CD Pipeline | Автоматизувати deployment. |
| L58 | VPS Infrastructure | Налаштувати Linux, користувачів, SSH і firewall. |
| L59 | Reverse Proxy & HTTPS | Налаштувати NGINX/Caddy, домен і TLS. |
| L60 | Database Operations | Виконати backup, restore і migrations. |
| L61 | Logging & Monitoring | Додати structured logs, Sentry та/або OpenTelemetry. |
| L62 | Performance & Load Testing | Виміряти навантаження, bottlenecks і resource limits. |
| L63 | Production Release | Підготувати release checklist, rollback та incident runbook. |

### Контрольна точка та обов'язкові вимоги

Фактично розгорни SaaS на VPS із CI/CD. Перевір health checks, persistent volumes, readiness, резервне копіювання та відновлення, HTTPS, моніторинг і rollback. Production-лабораторні не зараховуються за конфігурацією без реального deployment.

## Фінальний продукт — TeamFlow

Розвивай один SaaS поступово: authentication; організації та permissions; проєкти й задачі; notifications; analytics; admin; billing. Цільова архітектура з навчального плану: Next.js як UI/BFF, окремий Node.js backend як власник бізнес-логіки та запису бізнес-даних, Prisma/PostgreSQL, Redis і MinIO. Впроваджуй компоненти архітектури лише після відповідних лабораторних та ADR.

## Оцінювання лабораторій

| Критерій | Бали |
|---|---:|
| Розуміння концепції | 20 |
| Самостійна реалізація | 25 |
| Якість архітектури та коду | 20 |
| Тестування | 15 |
| Обробка помилок та edge cases | 10 |
| Документація та висновки | 10 |
| **Разом** | **100** |

- 0–59: не пройдено.
- 60–74: базовий рівень.
- 75–89: впевнений рівень.
- 90–100: mastery.

Кожна лабораторна потребує Git commit. Зарахування також потребує самостійної реалізації. Для архітектурних тем потрібні ADR; для Performance — вимірювання до/після; для Production — реальний deployment.
