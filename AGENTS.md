# Agent notes

- Read `docs/architecture.md` before adding code. FSD boundaries are lint errors, not suggestions.
- CV content: edit only `src/entities/*/data/*.ts`; never duplicate it in components or `public/`.
- This repo is public: no env files, tokens, phone numbers or private data.
- Never name employers. Describe the kind of organisation and the value delivered.
- Keep the first paint JS-free: new heavy effects must be lazy-loaded and respect `prefers-reduced-motion`.
- Before finishing: `pnpm check && pnpm build`.
