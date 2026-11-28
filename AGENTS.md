<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Использование Spec Kit

- При работе с кодом самостоятельно используй установленные навыки Spec Kit из `.agents/skills/speckit-*/SKILL.md`. Пользователь описывает задачу обычными словами и может не указывать команды `$speckit-*`. Перед выполнением выбранного этапа прочитай соответствующий `SKILL.md` и следуй его инструкциям.
- Подбирай этапы под масштаб задачи. Для новых функций и крупных изменений используй спецификацию, уточнение требований при необходимости, технический план, задачи, анализ согласованности, реализацию и проверку результата. Для небольших исправлений используй подходящие этапы в объёме, необходимом для решения задачи.
- Учитывай существующие спецификации, планы, задачи и принципы проекта в `.specify/` и `specs/`, если они есть. Поддерживай относящиеся к задаче документы в актуальном состоянии.
- Самостоятельно выполняй этапы в рамках запроса пользователя. Задавай вопросы, когда для продолжения нужны недостающие требования или решение пользователя. Соблюдай явно заданные ограничения, включая просьбы ограничиться исследованием или планом.
- Применяй Spec Kit совместно с остальными правилами этого файла и указаниями пользователя.
