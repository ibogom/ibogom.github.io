# Security

This repository is a static personal site. It has no backend, no secrets and no environment files.

## Toolchain

- Node is pinned to **24.22.2** (`.nvmrc`, `.node-version`, `engines`, `devEngines`) and pnpm to **10.28.0** (`packageManager`). `engine-strict` makes `pnpm install` fail on any other version, and `devEngines` makes `npm`/`npx` refuse to run in this folder.
- Every dependency is pinned to an exact version (`save-exact=true`), and CI installs with `--frozen-lockfile`.
- `.npmrc` sets `ignore-scripts=true`: no lifecycle scripts run on install, not even this project's `prepare`. Enable git hooks once with `pnpm exec husky`. It also pins the registry to `registry.npmjs.org` with `strict-ssl`.

## Supply chain (`pnpm-workspace.yaml`)

| Setting                                           | Effect                                                                          |
| ------------------------------------------------- | ------------------------------------------------------------------------------- |
| `minimumReleaseAge: 1440`                         | Versions younger than 24 hours are never installed.                             |
| `strictDepBuilds` + empty `onlyBuiltDependencies` | No dependency may run install scripts; a new one fails the install.             |
| `trustPolicy: no-downgrade`                       | Fails if a package's publishing provenance gets weaker than before.             |
| `blockExoticSubdeps`                              | Transitive dependencies come only from the registry, never git or tarball URLs. |
| `verifyDepsBeforeRun: error`                      | Scripts refuse to run when `node_modules` is out of sync with the lockfile.     |
| `strictPeerDependencies`                          | Peer dependency conflicts are errors.                                           |

Dependabot uses a 3-day cooldown before proposing new releases.

## GitHub Actions

- Every action is pinned to a full commit SHA, with the tag in a comment. Dependabot updates the pins.
- Default `permissions: contents: read`; jobs ask for more only where needed. Checkouts use `persist-credentials: false`.
- The deploy job uses no dependency cache, so a cache written by a pull request cannot reach production.
- Checks: CodeQL (JS/TS and workflows), gitleaks, `pnpm audit --prod`, Dependency Review (fails on moderate+ and GPL/AGPL), zizmor (workflow audit), OpenSSF Scorecard.

## Browser

The built `index.html` carries a strict Content Security Policy (`script-src 'self'`, no third-party origins, `object-src 'none'`, `form-action 'none'`) and `strict-origin-when-cross-origin` referrer policy, injected by `scripts/prerender.mjs`. GitHub Pages cannot set headers, so `frame-ancestors` and HSTS are not available until the site moves behind a CDN.

## Recommended repository settings

- Settings → Code security: enable secret scanning, push protection, Dependabot alerts and security updates, private vulnerability reporting.
- Settings → Actions → General: "Require actions to be pinned to a full-length commit SHA"; workflow permissions "Read repository contents".
- Branch ruleset on `master`: require pull requests, the CI/CodeQL/Security checks and signed commits; block force pushes and deletion.
- Settings → Pages: enforce HTTPS.

## Reporting

If you find a problem, use GitHub's private vulnerability reporting or email ievgen.bogomolov@gmail.com rather than opening a public issue.
