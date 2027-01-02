# Next.js Mastery Lab

Персональне manual-first середовище навчання Next.js і розробки production-ready SaaS.

## Як навчатися

1. Відкрий репозиторій у VS Code та обери Copilot harness.
2. Обери агента **Study Coach** і почни з наступної лабораторної за roadmap.
3. Пройди урок: контекст і теорія, приклади, best practices та коротка перевірка розуміння. Study Coach одразу занесе твої відповіді на його контрольні питання в нотатки активної лабораторної; дублювати їх вручну не потрібно.
4. Самостійно реалізуй лабораторну; проси Coach про поступові підказки, коли застряг.
5. Коли робота готова, створи власний Git commit і звернися до **Lab Reviewer**.
6. Reviewer перевірить реалізацію та докази, запустить доступні перевірки, перевірить Git і поставить контрольні питання.
7. Після завершення review Lab Reviewer оновить `LEARNING-PROGRESS.md`, `LEARNING-LOG.md` і звіт `reviews/LXX-review.md`.
8. Повернися до Study Coach. Він прочитає progress-файл і продовжить із наступної лабораторної лише після `passed`.

Студент відповідає за власний код і Git commits. Study Coach відповідає за викладання та фіксує у нотатках активної лабораторної відповіді, які студент уже надав у навчальному діалозі; студенту не потрібно переносити їх удруге. Lab Reviewer відповідає за незалежне оцінювання та облік перевірених результатів. Агент не може оголосити роботу пройденою без перевірки.

## Приклади запитів

- `Починаємо навчання. Проведи урок для наступної лабораторної.`
- `Я застряг. Я спробував ... і отримав ... Дай одну концептуальну підказку без готового рішення.`
- `Перевір L01 за roadmap, запусти доступні перевірки, оціни знання і онови журнал після завершення review.`

## Принципи

- Код лабораторних пише студент; рішення не зараховується лише тому, що воно компілюється.
- Прогрес спирається на код, фактичні перевірки, Git, обов'язкові артефакти та відповіді студента.
- Reviewer ніколи не вигадує результати й не виправляє код за студента.
- Критичні теми, архітектура, performance та production вимагають доказів, зазначених у roadmap.

## Навчальна карта

- [MASTER-ROADMAP.md](./MASTER-ROADMAP.md) — порядок усіх 63 лабораторних, результати та критерії.
- [LEARNING-PROGRESS.md](./LEARNING-PROGRESS.md) — єдине джерело поточного прогресу.
- [LEARNING-LOG.md](./LEARNING-LOG.md) — історичний журнал review-спроб.
- [LAB-TEMPLATE.md](./LAB-TEMPLATE.md) — нотатки та докази студента.
- [curriculum/](./curriculum/) — навчальні уроки, що готуються поступово.
- [L01 — Development Environment](./labs/phase-01-foundation/L01-development-environment/README.md) — перша практична лабораторна.

## Copilot Customizations

- Workspace agents: `.github/agents/`.
- Copilot workspace Agent Skills: `.github/skills/<skill-name>/SKILL.md`.
- Інструкції для спільних правил: `.github/copilot-instructions.md`.
- [Custom agents in VS Code](https://code.visualstudio.com/docs/agent-customization/custom-agents) та [Agent Skills in VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) — формат і підтримувані можливості.

Цей репозиторій використовує власні методологічні Skills. Сторонні Skills додавай лише після перевірки їхнього видавця, вмісту та сумісності; вони не є передумовою для навчання.

### Встановлені проектні Skills

| Група | Skills |
|---|---|
| Навчання | teaching-methodology, nextjs-technical-tutor, lab-review, learning-progress, technical-research |
| React / Next.js | vercel-react-best-practices, vercel-composition-patterns, web-design-guidelines, nextjs, next-cache-components-adoption, next-cache-components-optimizer, next-bundle-optimizer |
| Testing / UI | react, webapp-testing |
| Database | prisma-orm-setup, prisma-client-api, postgresql-best-practices |
| Infrastructure | docker, github-actions, gha-security-review |
| Security | security-review |

Canonical Skill location for GitHub Copilot in VS Code: `.github/skills/`. `.agents/skills/` and `skills-lock.json` зберігаються для сумісності та відтворюваного встановлення Skills CLI. Пакети з автоматичною security-анутацією мають пройти ручну перевірку перед використанням скриптів.

## Темп

Планові 20 тижнів — інтенсивний орієнтир приблизно на 1,5–2 години щодня. За 30–60 хвилин у робочі дні реалістичніше закласти близько 28–36 тижнів. Не пропускай практику, щоб наздогнати календар.

## Робоча область

Папка `examples/` містить зображення-довідки. Використовуй їх як візуальний контекст, але не вважай специфікацією чи навчальним джерелом без перевірки. Для технічних фактів віддавай перевагу актуальній офіційній документації.
