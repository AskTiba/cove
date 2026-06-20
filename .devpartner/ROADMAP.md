# Roadmap

## Vision

Build a production-quality, pixel-perfect e-commerce product page that scores 100/100 on Lighthouse Performance, Accessibility, Best Practices, and SEO. The page must be fully responsive (mobile through desktop), keyboard-accessible, screen-reader compatible (WCAG 2.2 AA), and deliver a sub-1s First Contentful Paint.

## Non-Functional Requirements

> Concrete targets so "performance" and "accessibility" decisions have something real
> to design against.

| Dimension | Target | Notes |
|---|---|---|
| Bundle size (JS) | < 10KB min+gzip | Vanilla TS keeps this lean |
| First Contentful Paint | < 1.0s | Vite code-splitting + optimized assets |
| Lighthouse score | 100/100 all categories | Performance, Accessibility, Best Practices, SEO |
| WCAG conformance | WCAG 2.2 AA | Full keyboard navigation, focus trapping, ARIA live regions |
| Max horizontal scroll | None at any viewport | Hard check per responsive-ui-partner section 5 |
| Min touch target | 48×48px | All interactive elements |
| Browser support | Latest 2 versions of Chrome, Firefox, Safari, Edge | Vite's autoprefixer + esbuild target handles this |

## Milestones

| Milestone | Status | Target | Notes |
|---|---|---|---|
| M1: Project Scaffolding & Toolchain | In progress | Session 1 | Vite + TS + Sass + Vitest; folder structure; .devpartner |
| M2: CSS Architecture & HTML Shell | Not started | Session 1 | Variables, reset, typography; semantic HTML regions |
| M3: Responsive Header & Navigation | Not started | Session 1 | Desktop nav, mobile hamburger, cart icon, avatar |
| M4: Product Info & State Store | Not started | Session 2 | Store.ts (test-first), quantity selector, product details layout |
| M5: Product Gallery & Lightbox | Not started | Session 2 | Mobile carousel, desktop thumbnails, accessible lightbox modal |
| M6: Cart System & Integration | Not started | Session 3 | Cart dropdown, add/remove, badge sync, empty/filled states |
| M7: Final Polish & Audit | Not started | Session 3 | Responsive audit, Lighthouse verification, final commit |

## Tech Debt & Risk Register

> Things knowingly deferred or accepted as risk, so they resurface as decisions
> rather than mystery bugs.

| Date Identified | Item | Risk if Unaddressed | Deferred Because | Revisit When |
|---|---|---|---|---|

## Backlog (Unscheduled)

- None
