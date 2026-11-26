# ibogom.github.io

Personal CV site of **Ievgen Bogomolov**, Full Stack Team Lead. Live at <https://ibogom.github.io/>.

React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Framer Motion, WebGL, GlassiFy liquid glass, Feature-Sliced Design.

## Scripts

```bash
nvm use           # Node 24.22.2 (from .nvmrc); pnpm 10.28.0 via corepack
pnpm install
pnpm exec husky    # once: enable git hooks (install scripts are disabled in .npmrc)
pnpm dev            # local dev server
pnpm build          # typecheck, client build, SSR prerender, llms.txt + sitemap
pnpm preview        # serve dist/
pnpm lint           # oxlint (incl. FSD import boundaries)
pnpm format         # oxfmt (incl. import + Tailwind class sorting)
pnpm check          # lint + format check + typecheck
```

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) and are checked by commitlint (husky `commit-msg` hook locally, CI on pull requests).

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/` to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Moving to ibogomolov.com

1. Set `SITE_URL` in `src/shared/config/site.ts` to `https://ibogomolov.com/`. Canonical URL, Open Graph, JSON-LD, sitemap, robots.txt and llms.txt all follow it.
2. Add `public/CNAME` with the single line `ibogomolov.com`.
3. Point the domain's DNS at GitHub Pages and set the custom domain in **Settings → Pages**.

## For LLMs and crawlers

- `/llms.txt`: short index ([llmstxt.org](https://llmstxt.org) format)
- `/llms-full.txt`: the whole CV as Markdown
- `/sitemap.xml`, `/robots.txt`, schema.org `ProfilePage` + `Person` JSON-LD in the HTML

## Security

This repo is public and contains no secrets or env files. Node and pnpm are pinned, dependencies are exact and supply-chain hardened in `pnpm-workspace.yaml`, actions are SHA-pinned, and CI runs CodeQL, gitleaks, `pnpm audit`, Dependency Review, zizmor and OpenSSF Scorecard. The build ships a strict CSP. See [SECURITY.md](SECURITY.md).

Architecture notes: [docs/architecture.md](docs/architecture.md). OG image and touch icon are regenerated with `node scripts/og/render.mjs` (needs Playwright).
