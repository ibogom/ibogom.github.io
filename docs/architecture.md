# Architecture

A single-page React app organised by **Feature-Sliced Design (FSD)**, prerendered to static HTML at build time and deployed to GitHub Pages.

```
app → pages → features → ( entities | widgets ) → shared
```

A layer imports only from layers below it. `entities` and `widgets` sit on the same level and never import each other; `features` is where data meets UI. The rules are enforced by `oxlint` (`no-restricted-imports` overrides in `.oxlintrc.json`), and `oxfmt` sorts imports in layer order.

| Layer      | Here                                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app`      | Entry points (client + prerender), providers (`LazyMotion`, `MotionConfig`), global CSS, SEO builders (`app/seo`: JSON-LD, `llms.txt`, sitemap).                                                        |
| `pages`    | `pages/home`: composes the page from features.                                                                                                                                                          |
| `features` | One section each: `hero-intro`, `projects-showcase` (domain filter), `capabilities`, `skills-matrix`, `career-timeline`, `contact-cta`, `stats-reel`, `site-navigation`.                                |
| `widgets`  | Props-in UI with no business meaning: `cinematic-backdrop` (WebGL spectral ring), `glass-card`, `scroll-words`, `magnetic`, `timeline`, `counter`, `section-heading`, `site-header`, `scroll-progress`. |
| `entities` | CV data and types, no JSX: `profile`, `project`, `experience`, `skill`.                                                                                                                                 |
| `shared`   | shadcn/ui primitives (`shared/ui`), helpers (`shared/lib`), public constants (`shared/config`).                                                                                                         |

House rules (same as the team's FSD guide):

- Every leaf slice exposes an `index.ts` public API. Import `@/widgets/timeline`, never `@/widgets/timeline/ui/timeline`.
- No `model` segment: types in `types/`, static data in `data/`, hooks in `hooks/`.
- No UI in `entities`. Widgets never fetch and never import entities.
- Component props live in an adjacent `types.ts`.

## Editing the CV

All content lives in `src/entities/*/data/*.ts`. The site, `llms.txt`, `llms-full.txt`, JSON-LD and the sitemap are all generated from that data on `pnpm build`, so there is one source of truth.

## Performance budget

- The HTML is prerendered (`scripts/prerender.mjs`), so text and layout paint before any JavaScript runs. The opening title sequence and letterbox are pure CSS.
- The Framer Motion feature bundle is loaded asynchronously with `LazyMotion`.
- The WebGL backdrop is a separate ~2 kB chunk mounted on `requestIdleCallback`, renders at half resolution, and pauses when the tab is hidden.
- Heavy effects are skipped for `prefers-reduced-motion`, Save-Data / 2G connections, and touch devices (custom cursor).

## Liquid glass

`shared/ui/glass.tsx` renders every glass surface. All browsers get a blurred, saturated backdrop with a specular rim. With `refract`, Chromium also gets [GlassiFy](https://glassify.saviru.me)'s SVG displacement, so the content behind the glass actually bends. GlassiFy is not on npm; its MIT source is vendored in `shared/lib/glassify/glassify.vendor.js` and loaded lazily. Use `refract` sparingly (nav and contact panel): SVG filters in `backdrop-filter` are GPU-heavy.

## Copy rules

Employers are never named. Each project and role is described by the kind of organisation and the value delivered. My own products (AnyTale) are named and linked.
