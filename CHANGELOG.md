# Changelog

## [Unreleased] -> 0.1.1 (patch)

### Added

- Optional Vite plugin inspection and DevTools reports, production HTML minification and Zstandard precompression.

### Changed

- Replaced ESLint and Stylelint with Biome for linting, formatting and safe fixes, including embedded CSS, HTML, YAML and Markdown support. Aligned EditorConfig, import organization, naming conventions and FSD import restrictions.
- Replaced Husky and lint-staged with Lefthook. Configured staged-file Biome fixes followed by full-project TypeScript validation, Commitlint, task tags, CI-only failure on automatic changes and a required Lefthook executable.
- Strengthened type safety across forms, routes, translations, API mocks and shared UI. Moved MSW initialization to the application layer.
- Expanded README with the project stack, setup instructions and development commands.

### Fixed

- Resolved circular imports and redundant checks; corrected React hook dependencies, skeleton keys and slider pagination accessibility.
- Restored automatic browser opening when starting the Vite development server.

## [0.1.0]
