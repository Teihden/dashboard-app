# Dashboard App

[![Checked with Biome](https://img.shields.io/badge/Checked_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev)

A personal frontend project for building a modern administrative dashboard and practicing scalable React architecture. The initial application provides a working component, routing and data-fetching baseline that will be adapted to dashboard-specific features.

## Tech Stack

- React 19 and TypeScript 6.
- Vite 8 with React Compiler and Lightning CSS.
- React Router 8 for client-side navigation.
- Redux Toolkit / RTK Query and Zustand for server and application state.
- Emotion (Object Styles and the css prop), styled-breakpoints and reusable themed UI.
- Formik and Yup for forms and validation.
- i18next for English and Russian localization.
- MSW for development API mocking.
- Biome, Lefthook and Commitlint for code quality.

## Getting Started

Requirements: Node.js `>=26.15.1` and npm.

```bash
git clone https://github.com/Teihden/dashboard-app.git
cd dashboard-app
git switch dev
npm ci
cp .env.example .env
npm start
```

Open [http://localhost:5173](http://localhost:5173). On Windows, use `Copy-Item .env.example .env` in PowerShell instead of `cp` if needed.

Set `VITE_API_URL` in the local `.env` to configure the API base URL (defaults to DummyJSON). Environment variables prefixed with `VITE_` are public client configuration; do not store secrets in them.

## Commands

| Command                       | Description                                          |
| ----------------------------- | ---------------------------------------------------- |
| `npm start`                   | Start the development server.                        |
| `npm run typecheck`           | Run TypeScript checks without emitting files.        |
| `npm run lint`                | Run Biome lint and formatting checks without writes. |
| `npm run lint:fix`            | Apply Biome's safe lint fixes and formatting.        |
| `npm run lint:diagnostics`    | Show all Biome diagnostics without truncation.       |
| `npm run build`               | Typecheck and build for production in `build/`.      |
| `npm run preview`             | Preview the production build on port 4173.           |
| `npm run build:compressed`    | Build and create Brotli/gzip/Zstd assets.            |
| `npm run build:analyze`       | Build and generate a bundle analysis report.         |
| `npm run i18next-cli-extract` | Extract and check localization resources with Biome. |
| `npm run msw:init`            | Regenerate the browser mock service worker.          |
| `npm run check-deps-updates`  | Check available dependency updates.                  |

Vite plugin inspection is disabled by default. To enable it locally, run `npx cross-env INSPECT=true npm start` for development or `npx cross-env INSPECT=true npm run build` for a diagnostic build. Diagnostic reports are kept in `.cache/`, separate from the application build. The diagnostic build starts a local DevTools server; stop it with Ctrl+C when finished.

Installation sets up Git hooks through Lefthook's npm postinstall and synchronizes the MSW worker. The `pre-commit` hook runs Biome on staged files, applies safe fixes and stages them again while preserving unstaged edits. If fixes overlap with unstaged edits, the hook aborts and restores the original changes. It then runs the full-project TypeScript check; unrelated unstaged TypeScript errors can block a commit. The `commit-msg` hook runs Commitlint. Installed hooks fail if the Lefthook executable is missing. Commit messages follow Conventional Commits. Run `npm run lint` and `npm run typecheck` for full-project checks.

For an existing checkout migrated from Husky, if the local `core.hooksPath` still points to `.husky/_`, run `npx --no-install lefthook install --reset-hooks-path` once after installing the dependencies. Leave unrelated custom hook paths unchanged.

## Project Structure

The application follows Feature-Sliced Design (FSD).

```text
src/
  app/         Application entry point, providers, routes and global styles
  pages/       Route-level pages
  widgets/     Page regions and composed UI sections
  features/    User interactions and feature modules
  entities/    Domain data and UI components
  shared/      Reusable UI, utilities, API, assets and localization
public/        Static assets
scripts/       Development and release automation
```

Path aliases are configured consistently in TypeScript and Vite. Public static assets are served from `public/`; production output is generated in `build/`.

## Project Status

The project is under active development. The working baseline includes component and typography showcase pages, a minimal dashboard entry page, reusable UI, light/dark themes, localization, and an API/mocking foundation. Dashboard-specific features and integrations will be developed incrementally.

Version history: [CHANGELOG.md](CHANGELOG.md).
