# Contributing

Thanks for your interest in improving CSV Viewer!

## Getting started

```bash
git clone https://github.com/tfevan/online-csv-viewer.git
cd online-csv-viewer
npm install
npm run dev
```

Node.js 22.18+ or 24.12+ is required (see `.nvmrc`).

## Before opening a pull request

```bash
npm run lint         # oxlint + ESLint (auto-fix)
npm run format       # Prettier
npm run type-check   # vue-tsc
npm test             # Vitest
```

CI runs the same checks, so a green local run means a green pull request.

## Guidelines

- **Privacy is a core feature.** The app must stay 100% client-side. Do not add network
  requests, analytics or any storage of file contents. The production build enforces this with
  a `connect-src 'none'` Content-Security-Policy.
- Keep components presentational; put logic in `src/composables` and pure helpers in
  `src/utils`.
- Add or update tests for any behaviour you change.
- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`,
  `refactor:`, `test:`, `chore:`).
