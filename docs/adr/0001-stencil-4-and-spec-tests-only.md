# 0001. Update to Stencil 4 and test with spec tests only

- Status: Accepted
- Date: 2026-12-09

## Context

The component was started in 2019 on Stencil 1.0.0-beta.5. The npm package `@pcmnac/hello-stencil` is published, so the component, its tag and the package name stay. The old e2e test needed Puppeteer and a Chrome download, and asserted "Hello, World!", which the component never rendered.

## Decision

- Update `@stencil/core` to 4.45.6, the latest stable (5.0 was still a release candidate). `tsconfig.json` is `strict` with `moduleResolution: bundler`; `main`, `module` and `unpkg` point to the v4 build files.
- Test with Stencil's own runner, spec tests only (`newSpecPage`): no browser and no download. The e2e test was removed and its checks became spec tests.
- Keep `jest` and `jest-cli` at 29 (and `@types/jest` at 29), because Stencil's integrated runner requires Jest 29.
- The component renders a real `<p>`, and the text color was changed to meet WCAG AA contrast; the rendered text is the same.

## Consequences

- Stencil's integrated test runner is deprecated and goes away in Stencil 5; the successor is `@stencil/vitest`. Moving to it is a later decision.
- `npm audit` shows one moderate `glob` advisory pulled in by Jest 29 (dev only); `audit-level=high` lets it pass.
- The published file layout changed with Stencil 4, so the next release version is the owner's call.
- Dependabot ignores semver-major updates of `jest`, `jest-cli` and `@types/jest` (commit of 2026-12-09).
