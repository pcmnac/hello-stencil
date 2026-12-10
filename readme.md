# hello-stencil

A simple [Stencil](https://stenciljs.com/) web component, made for learning. It provides one custom element,
`<my-component>`, that renders the greeting "Hello, Stencil! I'm" followed by the name built from its `first`,
`middle` and `last` properties. It was started from the Stencil component starter.

It is published on npm as `@pcmnac/hello-stencil`.

## Requirements

Node.js >= 22 for development. The element is a standard Custom Element with a shadow root, so it needs no framework.

## Install

```sh
npm ci
```

## Usage

```html
<script type="module" src="/build/hello-stencil-2.esm.js"></script>
<script nomodule src="/build/hello-stencil-2.js"></script>

<my-component first="Ada" middle="Augusta" last="Lovelace"></my-component>
```

(These are the paths `src/index.html` uses for the `www` demo build; from the npm package the same loader lives in
`dist/hello-stencil-2/hello-stencil-2.esm.js`.)

### Properties

| Property | Attribute | Description     | Type     | Default     |
| -------- | --------- | --------------- | -------- | ----------- |
| `first`  | `first`   | The first name  | `string` | `undefined` |
| `middle` | `middle`  | The middle name | `string` | `undefined` |
| `last`   | `last`    | The last name   | `string` | `undefined` |

The same table is generated into `src/components/my-component/readme.md` by `npm run build`.

### Accessibility

The text is rendered as a real paragraph (`<p>`) inside the shadow root, so screen readers get it as normal content, and
the text colour keeps a contrast ratio above 4.5:1 against a white background (WCAG AA).

## Scripts

| Script                          | What it does                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------ |
| `npm run build`                 | `stencil build --docs`: the `dist/` package, the `loader/` and the `www/` demo, plus docs. |
| `npm start`                     | Stencil dev server with watch for the demo page (stop it when done).                       |
| `npm test`                      | Stencil's test runner, spec tests only (`newSpecPage`, no browser).                        |
| `npm run lint` / `format:check` | ESLint 9 (flat config, typescript-eslint) and Prettier.                                    |
| `npm run check`                 | lint, format check, test and build (what CI runs).                                         |

End-to-end tests were removed: Stencil's e2e runner needs Puppeteer and a Chrome download. The old e2e test also
expected the text "Hello, World!", which the component never rendered; its checks are now spec tests.
Stencil's integrated test runner is deprecated and will be removed in Stencil 5 (it asks for Jest 29, which is why
`jest` and `jest-cli` are pinned to 29); the planned replacement is `@stencil/vitest`.

## Layout

- `src/components/my-component/`: the component (`.tsx`), its styles (`.css`), spec tests and the generated readme.
- `src/utils/`: `format`, which joins the name parts that are set.
- `stencil.config.ts`: output targets `dist`, `docs-readme` and `www`. `src/components.d.ts` is generated.

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every `devDependencies` entry is exact. The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`); one moderate `glob` advisory (GHSA-c6wh-w8c3-cv3g) remains, pulled in by Jest 29 for the test runner (dev only; no fix without a breaking Jest downgrade).

## Documentation

[AGENTS.md](./AGENTS.md) (guide for coding agents), [docs/adr](./docs/adr/README.md) (decision records) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
