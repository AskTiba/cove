# Error Log

> Newest entries at top. Every non-trivial bug gets an entry at the time it's resolved.

| Date | Symptom | Root Cause | Resolution | Prevention |
|---|---|---|---|---|
| 2026-06-23 | Gallery main image shows broken image / 404 when clicking thumbnails or nav arrows | JS `images` array used raw `"./images/..."` paths; Vite hashes those files in the build output but can't rewrite plain JS strings | Use `new URL("...", import.meta.url)` pattern so Vite resolves paths at build time | Always use Vite's asset import patterns (`new URL` / static imports) for dynamic image references in JS |
| 2026-06-23 | `npm run serve` serves HTML but CSS doesn't load; browser shows unstyled page | `serve` process from a previous build was still running with stale assets; rebuilding didn't restart it | Kill stale `serve` process and restart |
| 2026-06-20 | Toast notification says "Added 0 items" after clicking "Add to cart" | `quantity` was reset to 0 before the toast message string was interpolated | Capture `quantity` into a local variable (`addedQty`) before resetting, use that in the toast | Always snapshot mutable state before mutating it, especially when the old value is needed for UI feedback |
| 2026-06-20 | Cart dropdown appears at wrong position on tablet/desktop | `top` value was hardcoded for mobile header height only | Use CSS variable `$header-height-mobile` for mobile, `$header-height-desktop` inside a `@media (min-width: $breakpoint-tablet)` block | Always test responsive overlays/dropdowns at every breakpoint |
| 2026-06-20 | Cart dropdown doesn't open/close; `aria-hidden` and `aria-expanded` values are inverted | `toggleCart()` sets attributes to `String(!isOpen)` instead of `String(isOpen)` — double-negation bug | Remove the `!` negation from the setter arguments | Write a quick unit test for toggle functions; the logic is pure enough to test without DOM |
