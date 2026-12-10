# AGENTS.md

Stencil web component (`<my-component first middle last>`) made for learning, published on npm as `@pcmnac/hello-stencil`. Details in [readme.md](./readme.md).

## Layout

- `src/components/my-component/` the component (`.tsx`), styles, spec tests and a generated `readme.md`.
- `src/utils/` `format` helper; `src/index.ts`, `src/index.html` (demo).
- `stencil.config.ts` output targets `dist`, `docs-readme`, `www`.
- Generated, git-ignored or not hand-edited: `dist/`, `loader/`, `www/`, `.stencil/`, `src/components.d.ts`, `src/components/*/readme.md`.
- `.github/workflows/` CI (`ci.yml`) and CodeQL (`codeql.yml`); `.github/dependabot.yml`.
- `docs/adr/` decision records.

## Commands

- `npm ci` install.
- `npm run check` lint, format check, spec tests and build; this is what CI runs and what `prepublishOnly` runs. Run it before every PR.
- `npm run lint`, `npm run format` (writes), `npm test` (Stencil runner, spec tests only), `npm run build`.
- `npm start` Stencil dev server with watch; stop it yourself when done.

## Conventions

- Every dependency is an exact version (no `^`, `~`, `*`). `.npmrc` has `save-exact`, `ignore-scripts=true`, `engine-strict`, `audit-level=high`, `min-release-age=3`.
- npm is the package manager (`packageManager` pins it).
- TypeScript is strict. Tests are spec tests (`newSpecPage`); there are no e2e tests, so no browser or Puppeteer download.
- `jest` and `jest-cli` are 29 on purpose: Stencil's integrated test runner requires it.
- GitHub Actions are pinned by full commit SHA with a `# vX.Y.Z` comment.
- Dependabot PRs use the `⬆️` commit prefix.

## Do not

- Do not loosen pins, add `^`/`~`, or switch to pnpm or yarn.
- Do not bump `jest`, `jest-cli` or `@types/jest` to a new major (Dependabot ignores those majors on purpose).
- Do not enable dependency lifecycle scripts or add e2e tests that download a browser.
- Do not run `npm publish`, `npm version` or tag releases without the owner asking.
- Do not commit secrets or build output.
