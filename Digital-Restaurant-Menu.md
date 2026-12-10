---
project: Digital Restaurant Menu
status: active
updated: 2026-12-10
tags: [react, tailwind, vite, crud, localstorage, design-system, a11y, typescript-migration]
---

# Digital Restaurant Menu — Roadmap to Professional Grade

## Baseline (verified 2026-12-10)
- Repo: `C:\Users\Admin\Github_Projects\Digital_Restaurant_Menu`
- Stack: React 19, Vite 6, Tailwind CSS 3.4, Vitest, jsdom. Plain JavaScript (no TypeScript).
- Working: menu browse, category filter, CRUD via localStorage, dark mode, manager toggle (5-tap easter egg), modal form, settings drawer.
- Weaknesses: god component `App.jsx`, default Tailwind grays (no branding), placeholder-only images, no `<label>` elements, no dialog roles/focus trap/Escape handling, no admin auth (localStorage boolean), no PWA/manifest, no CI/lint/format.

## Top 3 priority changes (in order)

### 1. TypeScript migration + architecture refactor
- Migrate all `.jsx` → `.tsx`; add `tsconfig.json` and type definitions (`MenuItem`, `MenuFormData`, `Category`).
- Extract custom hooks: `useMenuItems()` (CRUD + localStorage), `useTheme()`, `useAdminMode()`.
- Split `App.jsx` god component into presentational components + Context providers (theme, admin mode, menu).
- Replace magic z-index numbers and inline className template literals with `clsx`/`tailwind-merge` or `cva`.
- Add `React.memo` on `MenuCard`; `useMemo` for derived `categories`/`filteredItems`.

### 2. Visual identity + UI polish
- Define brand design tokens in `tailwind.config.js` (colors, fontFamily, borderRadius, shadows).
- Add restaurant logo/wordmark + brand color palette; replace `bg-gray-50` default grays.
- Curated food photography (lazy-loaded, aspect-ratio preserved) replacing empty image strings + generic SVG placeholder.
- Hover/focus states on cards, focus-visible rings, subtle lift/scale animations.
- Proper dialog component: backdrop blur, scale/fade animation, Escape-to-close, focus trap, scroll lock.
- Toast notifications for add/edit/delete; skeleton loading states; `formatCurrency()` utility via `Intl.NumberFormat`.

### 3. Accessibility (WCAG 2.2 AA)
- Explicit `<label htmlFor>` on all form inputs (placeholders are not labels).
- Modal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`; focus trap; Escape closes.
- Category tabs: `aria-pressed` / `aria-current="page"`.
- Skip-to-content link; consistent `focus-visible` focus rings; `aria-hidden` on decorative icons.
- Replace `window.confirm()` with custom confirmation modal.
- Admin toggle button: visible text + clear `aria-label` (not a "✧" glyph).

## Secondary priorities (after top 3)
- Security: real admin auth (password/PIN), URL validation for image `src`, CSP headers.
- PWA: `manifest.json`, service worker / offline caching (critical for QR-code menu use case).
- Data model: availability status, modifiers/options, allergens, search, sort, cart/checkout flow.
- Testing: component + E2E tests (Playwright), coverage thresholds; ESLint + Prettier + pre-commit hooks.
- SEO/meta: descriptive title, meta description, Open Graph tags, favicon set, `robots.txt`/`sitemap.xml`.
- Repo hygiene: remove `dist/` from git, add `.env.example`, `LICENSE`, `CONTRIBUTING.md`.

## References
- [[20-Decisions/]] — no decisions recorded yet for this project.
- Repo `README.md` — current feature list and setup instructions.