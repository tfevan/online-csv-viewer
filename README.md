# CSV Viewer

[![CI](https://github.com/YOUR_GITHUB_USERNAME/vue-csv-viewer/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_GITHUB_USERNAME/vue-csv-viewer/actions/workflows/ci.yml)
[![Deploy](https://github.com/YOUR_GITHUB_USERNAME/vue-csv-viewer/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_GITHUB_USERNAME/vue-csv-viewer/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)

A fast, private, browser-based CSV viewer. Drag and drop a file and it opens instantly — no
upload, no sign-up, no server.

**Live demo: https://online-csv-viewer.talhaf.com**

![CSV Viewer showing a 100,000-row file](docs/screenshot-light.png)

## Features

- **Drag & drop anywhere** on the page, or click to browse
- **Handles large files** — a 100,000-row file opens in well under a second; parsing runs in a
  Web Worker so the UI never freezes
- **Virtual scrolling** — only the visible rows are rendered, so scrolling stays smooth
- **Search** across all columns and **sort** by any column (numeric and natural ordering,
  empty cells last)
- **Auto-detects the delimiter** (comma, semicolon, tab, pipe) and handles quoted values and
  UTF-8 BOMs
- Optional header row, sticky header, row numbers
- Light and dark themes, responsive layout, keyboard and screen-reader friendly

## Privacy

**We don't store any of your data.** Files are read and parsed locally in your browser and are
never uploaded, logged or shared. There are no accounts, cookies, analytics or trackers. The
only thing saved on your device is your theme preference.

This is enforced, not just promised: the production build ships a Content-Security-Policy with
`connect-src 'none'`, so the page is not permitted to make network requests at all.

The demo is hosted on GitHub Pages, which may keep standard server logs under
[GitHub's own privacy policy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Tech stack

| Area      | Choice                                      |
| --------- | ------------------------------------------- |
| Framework | Vue 3 (Composition API, `<script setup>`)   |
| Language  | TypeScript (strict)                         |
| Styling   | Tailwind CSS v4                             |
| Build     | Vite                                        |
| Parsing   | PapaParse in a Web Worker                   |
| Table     | TanStack Virtual                            |
| Quality   | Vitest, ESLint, oxlint, Prettier, `vue-tsc` |
| CI/CD     | GitHub Actions → GitHub Pages               |

## Architecture

```
src/
├── components/   Presentational UI (drop zone, toolbar, virtual table, footer)
├── composables/  Stateful logic (file drop, worker parsing, search/sort, theme)
├── utils/        Pure, unit-tested helpers (validation, filtering, sorting, formatting)
├── workers/      Web Worker that reads and parses the file off the main thread
└── types/        Shared TypeScript types
```

Components stay thin; behaviour lives in composables and pure functions, which keeps it easy
to test. The parser runs in a worker and the result is shared with the UI as a `shallowRef`, so
Vue never makes hundreds of thousands of rows deeply reactive.

## Getting started

Requires Node.js 22.18+ or 24.12+ (see `.nvmrc`).

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/vue-csv-viewer.git
cd vue-csv-viewer
npm install
npm run dev
```

| Script                  | Description                            |
| ----------------------- | -------------------------------------- |
| `npm run dev`           | Start the dev server                   |
| `npm run build`         | Type-check and build for production    |
| `npm run preview`       | Preview the production build           |
| `npm test`              | Run unit tests once                    |
| `npm run test:coverage` | Run tests with a coverage report       |
| `npm run lint`          | Lint with oxlint and ESLint (auto-fix) |
| `npm run format`        | Format with Prettier                   |
| `npm run type-check`    | Type-check with `vue-tsc`              |

## Deployment

Every push to `main` runs lint, tests and a production build, then publishes `dist/` to
GitHub Pages via GitHub Actions. To use your own domain:

1. Put your domain in `public/CNAME` and in `.env` (`VITE_SITE_URL`).
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Add a DNS record for your domain (a `CNAME` pointing to `YOUR_GITHUB_USERNAME.github.io` for
   a subdomain, or GitHub's `A` records for an apex domain) and enable **Enforce HTTPS**.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © Talha Faisal
