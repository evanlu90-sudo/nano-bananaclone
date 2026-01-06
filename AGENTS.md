# Repository Guidelines

This repository is a **Next.js (App Router) + TypeScript + Tailwind CSS** web app. Use the conventions below to keep changes consistent and easy to review.

## Project Structure & Module Organization

- `app/`: Next.js routes and layouts (see `app/layout.tsx`, `app/page.tsx`) and global styles in `app/globals.css`.
- `components/`: Page sections and shared components. UI primitives live in `components/ui/` (shadcn-style).
- `hooks/`: Reusable React hooks (e.g., `hooks/use-mobile.ts`).
- `lib/`: Shared utilities (e.g., `lib/utils.ts` exports `cn()` for Tailwind class merging).
- `public/`: Static assets served from `/` (images, icons).
- `styles/`: Legacy/extra styles (primary global CSS is `app/globals.css`).

TypeScript path aliases are configured in `tsconfig.json` (e.g., `@/components/...`).

## Build, Test, and Development Commands

This repo uses `npm` (see `package-lock.json`).

- `npm install`: Installs dependencies.
- `npm run dev`: Runs the app locally (Next dev server).
- `npm run build`: Produces a production build.
- `npm run start`: Serves the production build.
- `npm run lint`: Runs linting (`eslint .`).
- `npx tsc --noEmit`: Runs a strict typecheck (recommended before PRs).

## Coding Style & Naming Conventions

- TypeScript is `strict`; prefer typed props and avoid `any`.
- Use server components by default; add `'use client'` only when needed.
- Prefer small, named components and keep changes scoped to one concern per file.
- Tailwind CSS is the primary styling approach; use `cn()` for conditional classes.
- Formatting: keep edits consistent with the surrounding file (2-space indentation; generally no semicolons).

## Testing Guidelines

No automated test runner is configured yet. For now:

- Do a quick smoke test with `pnpm dev` and verify critical pages/interactions.
- Confirm a production build with `pnpm build`.

If adding tests, place them under `__tests__/` using `*.test.ts(x)` and add a `pnpm test` script (Vitest/Jest) as part of the change.

## Commit & Pull Request Guidelines

This checkout may not include Git history; default to **Conventional Commits**:

- Examples: `feat: add editor preset`, `fix: handle empty prompt`, `chore: bump deps`

For PRs:

- Include a short description, verification steps, and screenshots for UI changes.
- Keep PRs focused; avoid bundling refactors with behavior changes.
- Don’t commit secrets; use `.env.local` (ignored by `.gitignore`).

## Configuration Notes

`next.config.mjs` currently sets `typescript.ignoreBuildErrors = true` and `images.unoptimized = true`. Don’t rely on this to “pass CI”; keep the project type-clean and validate with `pnpm exec tsc --noEmit`.
