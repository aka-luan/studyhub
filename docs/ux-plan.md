# UX Plan — Study Sessions & Workflow

Goal: turn the hub from "pages with forms" into a guided daily loop:
**open app → see what to do → one click to start → session logs itself → reviews and stats update alone.**

Written so each task can be handed to a lower-power model (Haiku/Sonnet). Rules for those tasks are at the bottom.

## Current friction (diagnosis)

1. Timer and session log are disconnected: timer runs, then user re-types minutes by hand. Timer state dies on navigation (local `useState` in `app/ciclo/page.tsx`).
2. Dashboard shows stats but never says "do this next". No prime CTA.
3. Reviews are mark-done only — no path from a due review to actually reviewing (questions on that topic), no snooze.
4. Question bank is one long page; no quiz flow, no "redo wrong ones", result save is easy to miss.
5. No motivation loop: no streak, no weekly goal, no per-discipline weakness view.
6. All data in localStorage with no export — one cleared browser wipes months of progress.
7. `assunto` is free text everywhere; not linked to Trilha topics.

---

## Phase 0 — Foundations (do these FIRST; F1 needs a stronger model)

### F1. Persistent global timer ✅ DONE (2026-07-14) — ⚠️ hardest task in the plan
- New file `lib/timer.ts`: hook `useTimer()` backed by `usePersisted` key `timer`:
  `{ fimEpoch: number | null; duracaoMin: number; pausadoRestante: number | null; disciplina: string; assunto: string }`.
- Remaining time is DERIVED: `fimEpoch - Date.now()` on a 1s interval — never decrement a counter. Survives reload and navigation.
- `app/ciclo/page.tsx` consumes the hook instead of local state.
- Mini-timer in `app/layout.tsx` header: when running, show `mm:ss · disciplina`, links to `/ciclo`. (Header must become a client component or contain one.)
- `document.title` shows `⏱ mm:ss — Hub SEDUC-PA` while running; restore title when stopped.
- Acceptance: start timer, navigate to /trilha, reload page — countdown continues correctly.

### F2. Sessao gains context
- `lib/store.ts`: add `assunto?: string` to `Sessao`. Show it in Ciclo history rows. No migration needed (optional field).

### F3. CLAUDE.md for the repo ✅ DONE (2026-07-14)
- Document conventions so weaker models stay on rails: pt-BR UI strings, `usePersisted` for all state, no new dependencies, Tailwind v4 + existing `card`/`btn`/`input` classes, files stay one-page-one-file.

---

## Phase 1 — Session flow (highest value / effort)

### T1. Intent before timer
- In `/ciclo`, move disciplina + assunto selects ABOVE the timer; starting the timer stores them in timer state (F1).
- When timer hits 0: play a short beep (WebAudio oscillator, no asset file) and auto-fill the "Registrar sessão" form with elapsed minutes + disciplina + assunto, scroll to it.
- Also fire `Notification` "Sessão concluída" if permission granted (request on first Iniciar click, ignore denial silently).
- Acceptance: full loop start→finish→save requires typing nothing except optional acertos/total.

### T2. "Estudar agora" on dashboard
- `app/page.tsx`: prime card at top with one button. Priority: (1) oldest overdue revisão → button "Revisar: {assunto}"; (2) else first unchecked prioridade-1 topic in TRILHA order → "Estudar: {tópico}".
- Button navigates to `/ciclo?disciplina=X&assunto=Y` (revisões case links to `/revisoes` instead).
- `/ciclo` reads searchParams and pre-fills form + timer intent.
- Acceptance: fresh user sees a concrete next step, never an empty dashboard.

### T3. Assunto linked to Trilha
- Ciclo and Revisões forms: replace free `<input>` with `<input list="topicos">` + `<datalist>` of the selected disciplina's topics (from TRILHA + extras). Free text still allowed.

## Phase 2 — Motivation loops

### T4. Weekly goal + streak
- New persisted key `config`: `{ metaHorasSemana: number }` (default 20), editable inline on Painel.
- Painel: progress bar `horas semana / meta`, plus streak = consecutive days (ending today or yesterday) with ≥1 sessão.
- Acceptance: streak survives a day without opening the app only if a sessão was logged that day.

### T5. Per-discipline weakness card
- Painel: card "Onde você está fraco" — per disciplina: horas, questões, % acerto; sorted by lowest % first; disciplines with no data at the end with hint text.

### T6. Study heatmap
- Painel: last 12 weeks as CSS grid of squares (no library), intensity by minutes/day, tooltip via `title` attr. Data from `sessoes`.

## Phase 3 — Reviews & questions

### T7. Review actions
- Item in `/revisoes`: add "Adiar 1d" (proxima = hoje+1, keeps ciclo) and "Questões" link → `/questoes?disciplina=X`.
- `/questoes` reads `disciplina` searchParam into the filter.

### T8. Quiz mode
- `/questoes`: toggle "Modo simulado" — shows one question at a time, `n/total` progress, Responder → feedback → Próxima; final screen with score, list of wrong ones, buttons "Refazer erradas" and "Salvar no histórico" (reuses existing salvarNoHistorico).
- Keep current list mode as default; quiz is additive.

### T9. Wrong-answer memory
- New persisted key `q-historico`: `Record<questaoId, { tentativas: number; erros: number }>`, updated on every reveal (both modes). Filter chip "Só as que errei".

## Phase 4 — Safety & platform

### T10. Export / import
- Footer or Painel: "Exportar dados" downloads JSON of all `seduc-pa:*` keys; "Importar" reads file, validates it's an object with expected keys, writes back, reloads. Confirm before overwrite.

### T11. Mobile + PWA
- `app/manifest.ts` (Next metadata route), theme color, icon. Optional: bottom nav on `< sm` screens.

---

## Steering lower-power models

- **Strong model (this one / Opus):** F1, T8. Both change state architecture / multi-file flow.
- **Cheap model, one task per session:** everything else — each task touches 1–2 files, has acceptance criteria, and follows existing patterns.
- Per-task prompt template: paste the task section verbatim + "Read CLAUDE.md. Do not add dependencies. Do not refactor unrelated code. UI text in pt-BR."
- Order matters: F1–F3 before Phase 1; T2 depends on T1; T9 depends on T8 only for the quiz path (list-mode part is independent).
- Verify each task with `npm run dev` + the task's acceptance line before moving on.
