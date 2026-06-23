# Frontend Mentor — E-commerce product page

![Design preview for the E-commerce product page coding challenge](./design/desktop-preview.jpg)

A responsive e-commerce product page built with **Vite + Vanilla TypeScript + Sass**. Features a product gallery with lightbox, a cart system with localStorage persistence, and a liquid glass cart modal using SVG displacement filters.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Key features](#key-features)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

![](./design/desktop-preview.jpg)

### Links

- Solution URL: [https://www.frontendmentor.io/solutions/...](https://www.frontendmentor.io/solutions/...)
- Live Site URL: [https://your-live-site-url.com](https://your-live-site-url.com)

## My process

### Built with

- **Vite** — Fast build tool and dev server with HMR
- **Vanilla TypeScript** — Zero-framework, type-safe client logic
- **Sass (SCSS)** with **BEM** methodology — Scalable, maintainable styles
- **Semantic HTML5** with **ARIA** — WCAG 2.2 AA accessibility
- **CSS Grid** and **Flexbox** — Responsive layout
- **Mobile-first** workflow
- **SVG filters** (`feDisplacementMap`) — Liquid glass refraction effect
- **localStorage** — Cart persistence across sessions

### Key features

- **Responsive design** — Mobile, tablet, and desktop breakpoints
- **Product gallery** — Thumbnail navigation, prev/next controls, smooth transitions
- **Lightbox modal** — Desktop-only (≥1024px), keyboard navigation, focus trap
- **Cart system** — Add/remove items, quantity selector, badge sync, localStorage persistence
- **Liquid glass cart modal** — SVG refraction filter with `backdrop-filter` for a transparent, frosted glass UI
- **Toast notifications** — Confirmation on adding items to cart
- **Accessible** — Full keyboard navigation, ARIA attributes, focus management

### What I learned

This project reinforced several frontend fundamentals:

- **Vite asset handling**: Static image paths in JavaScript aren't processed by Vite — using the `new URL(path, import.meta.url)` pattern ensures assets get the correct hashed filenames in production builds.
- **CSS `backdrop-filter`**: Creating a frosted glass effect with `backdrop-filter: blur()` and layering it with SVG `feDisplacementMap` for organic refraction.
- **Focus trapping**: Implementing accessible focus trapping for the lightbox modal without a framework.
- **State persistence**: Using `localStorage` to persist cart state with graceful fallback when storage is unavailable.

## Author

- **Tibamwenda Anthony**
- Frontend Mentor — [@AskTiba](https://www.frontendmentor.io/profile/AskTiba)
- GitHub — [AskTiba](https://github.com/AskTiba)
- LinkedIn — [Anthony Tibamwenda](https://www.linkedin.com/in/anthony-tibamwenda-64144820b/)
