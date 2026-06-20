# Decisions Log

> Architecture, technology, and process decisions, including overridden disagreements,
> dependency choices, and git conventions.

## Decision Records

| Date | Decision | Persona | Reasoning | Alternatives Considered | User Override? |
|---|---|---|---|---|---|
| 2026-06-20 | Stack: Vite + Vanilla TS + Sass (BEM) | Staff Frontend Architect | Zero-framework overhead (~5KB final JS vs ~40KB+ for React); full control over DOM for WCAG 2.2 AA accessibility; lightweight bundle achieves 100/100 Lighthouse; Sass with BEM enforces scalable CSS architecture; Vite provides HMR, tree-shaking, and fast builds for a static ecommerce page | React + Tailwind + Vite (heavier, overkill for this scope); Next.js (SSR not needed) | No |
| 2026-06-20 | State management: lightweight Pub/Sub Event Bus | Senior UI Engineer | Decouples components without framework dependency; predictable one-way data flow; trivial to unit-test (pure TS); avoids overhead of Redux/Zustand for a 3-component interactive page | React Context (framework-locked); Zustand (external dep, unnecessary) | No |
| 2026-06-20 | CSS: BEM with SCSS | Senior UI Engineer | BEM provides self-documenting, collision-free class naming; SCSS gives nesting, variables, mixins for maintainability; standard in large production CSS codebases; pairs perfectly with mobile-first responsive design | Tailwind CSS (verbose in markup, couples styling to HTML); CSS Modules (requires build config per component) | No |
| 2026-06-20 | Test framework: Vitest | Staff Engineer | Native Vite integration (same config, fast); Jest-compatible API; runs DOM-isolated tests in Node without browser overhead | Jest (slower, separate config); Playwright/Testing Library (overkill for pure logic tests) | No |

## Git Conventions for This Project

| Aspect | Convention |
|---|---|
| Commit message format | Conventional Commits — `type: description`, ≤12 words, imperative |
| Commit types in use | feat, fix, refactor, docs, test, chore, build, perf, style, wip (default) |
| Scopes used? | No (default) |
| Default branch | main |
| Branch naming convention | N/A (solo project, committing to main) |
| Force-push allowed on | Never without per-instance confirmation (default) |
| Amend policy notes | Amend unpushed commits for direct corrections/test additions only |
| Commit attribution trailer | None (default) |
