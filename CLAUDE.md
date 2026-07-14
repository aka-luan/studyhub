# studyhub — Hub de Estudos SEDUC-PA

Next.js 16 (App Router) + React 19 + Tailwind v4. No backend, no database: all user state lives in localStorage via `usePersisted` (`lib/store.ts`), keys prefixed `seduc-pa:`.

## Hard rules

- **No new dependencies.** If a task seems to need one, stop and say so instead.
- All UI text in **pt-BR**. Code identifiers may stay Portuguese (Sessao, Revisao, disciplina) — match what's already there.
- Persist state only through `usePersisted`. Never call `localStorage` directly in components.
- Reuse the shared CSS classes from `app/globals.css`: `card`, `btn`, `btn-accent`, `input`. Colors via existing CSS vars (`--color-accent`, `--color-line`); don't invent new palette values.
- One page = one file under `app/<route>/page.tsx`, `"use client"` at top. Shared logic goes in `lib/`.
- Dates are ISO strings `YYYY-MM-DD`; use helpers `hoje()`, `addDias()`, `diasAte()`, `formatarBR()` from `lib/store.ts`.
- Don't refactor code outside the task you were given.

## Domain

- **Trilha**: checklist of tópicos per disciplina (`lib/data.ts` TRILHA). Progress = `progresso` key, `Record<topicoId, boolean>`.
- **Ciclo**: study timer + session log. `sessoes` key, `Sessao[]`.
- **Revisões**: spaced repetition D+1 / D+7 / D+30 (`INTERVALOS_REVISAO`). `revisoes` key, `Revisao[]`. Completing a review schedules the next interval; after D+30 it's `concluida`.
- **Questões**: seed questions in `lib/data.ts` + user's own under `questoes-minhas`.
- **Edital**: config for exam dates under `edital` key.

## Workflow

- Roadmap and task specs: `docs/ux-plan.md`. Implement exactly one task per session; meet its acceptance line.
- Verify with `npm run dev` before declaring done.
