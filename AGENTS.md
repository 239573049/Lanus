# Repository Guidelines

## Project Structure & Module Organization
The app is a Next.js App Router project. Routes and layouts live in `app/` (e.g., `app/(auth)/page.tsx`, `app/layout.tsx`) and global styles in `app/globals.css`. Shared UI and logic are organized by concern: `components/`, `hooks/`, `services/`, `store/`, `styles/`, `types/`, and `utils/`. A parallel module set exists under `src/` (e.g., `src/features/`, `src/services/`, `src/store/`); when adding new code, follow the nearest existing module location to avoid splitting a domain across root and `src/`. Static assets belong in `public/`, and localization content lives in `i18n/` and `src/locales/`.

## Build, Test, and Development Commands
- `npm run dev`: start the Next.js dev server with hot reload.
- `npm run build`: create a production build.
- `npm run start`: serve the production build locally.
- `npm run lint`: run ESLint using Next core-web-vitals + TypeScript rules.

`package-lock.json` is present; use `npm` unless the team explicitly switches to `bun`.

## Coding Style & Naming Conventions
TypeScript is strict (`tsconfig.json`) and JSX uses the React 19 runtime. Use the path alias `@/*` for project-root imports (e.g., `@/components/Button`). Keep file naming aligned with Next.js conventions (`page.tsx`, `layout.tsx`, route group folders like `(dashboard)`). There is no Prettier config; preserve existing formatting and rely on `npm run lint` for style enforcement.

## Testing Guidelines
No test runner or test script is configured yet. If you introduce tests, prefer `*.test.ts`/`*.test.tsx` near the module (or a `__tests__/` folder) and add a matching npm script. Until then, `npm run lint` is the baseline quality gate.

## Commit & Pull Request Guidelines
Recent history uses short, imperative messages (e.g., `init`); keep commit subjects concise and present tense, and add a scope when helpful (`auth:`, `ui:`). PRs should include a brief summary, a list of key changes, and the commands you ran. For UI updates, attach screenshots or GIFs and call out any visual regressions.

## Configuration & Secrets
Runtime configuration should go in `.env.local` (not committed). Build configuration lives in `next.config.ts`, and styling uses Tailwind via `postcss.config.mjs` plus `app/globals.css`.
