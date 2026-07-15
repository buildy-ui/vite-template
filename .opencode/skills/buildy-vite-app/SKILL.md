---
name: buildy-vite-app
description: Use when building or changing the Buildy Vite React app — pages, components, styles, pnpm scripts, and preview-safe Vite config. Prefer this skill for any UI work in this template.
---

# Buildy Vite App

## Stack (frozen)

- Vite 6 + React 19 + TypeScript
- pnpm only
- Dev/preview on `0.0.0.0:3000`

## Workflow

1. Read `src/App.tsx` and `src/index.css` before adding structure.
2. For a new product UI, replace the placeholder in `src/App.tsx` instead of stacking a second home screen.
3. Split interactive pieces into `src/components/` when state, effects, or forms appear.
4. Install deps with `pnpm add` / `pnpm add -D` only.
5. Keep `vite.config.ts` server host, port `3000`, `allowedHosts`, and `hmr.clientPort` unless the user asks to change preview networking.
6. Run `pnpm run typecheck` after non-trivial TypeScript changes.

## Do not

- Migrate to Next.js / Remix / other frameworks
- Switch to npm or Bun for the app package manager
- Change the listen port away from 3000
- Add Docker Compose to this app repo (Buildy owns the runner)

## Assets

- Put static files in `public/` and reference as `/filename`
- Prefer CSS and SVG for simple decoration before adding image pipelines
