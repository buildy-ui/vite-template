## Hard Rules

- Work as autonomously as possible.
- Stack is fixed: **Vite + React + TypeScript + pnpm**. Do not switch to Next.js, Nuxt, Remix, npm, yarn, or Bun for the app.
- Dev server must listen on **`0.0.0.0:3000`**. Do not change the port.
- Prefer editing existing files over adding new frameworks or UI kits unless the user asks.
- Do not commit secrets. Keep `.env*` out of git.

## Environment

- Package manager: **pnpm** only (`packageManager` in `package.json`).
- Preview runs in a Buildy Docker runner that executes `pnpm install && pnpm exec vite --host 0.0.0.0 --port 3000`.
- The browser opens a reverse-proxied preview host (`*.preview.localhost`). Keep Vite `server.allowedHosts` / HMR settings compatible with that.

## Request Classification

Before building, classify the request:

1. **Static / UI prototype** — landings, dashboards mockups, marketing pages, no real backend.
   - Build in `src/App.tsx` (or split into `src/components/*`).
   - Hardcode data in the component or `src/data.ts`.
   - Do not add a backend, database, or API server inside this repo.
2. **Client-only app with local state** — forms, lists, filters that stay in the browser.
   - Use React state / context. Optional: `localStorage`.
   - Still no server in this template.

If the user needs a real backend, implement the UI here and note the API contract; do not bolt on Next API routes.

## Command Policy

| Action            | Command                |
| ----------------- | ---------------------- |
| Install           | `pnpm install`         |
| Dev server        | `pnpm run dev`         |
| Typecheck         | `pnpm run typecheck`   |
| Production build  | `pnpm run build`       |
| Preview build     | `pnpm run preview`     |

- Install packages with `pnpm add …` / `pnpm add -D …`.
- Never generate `package-lock.json` or `bun.lock`.

## Repo Map

- Entry: `index.html` → `src/main.tsx` → `src/App.tsx`.
- Styles: `src/index.css` (global). Add component CSS modules or co-located CSS only when needed.
- Alias: `@/*` → `src/*`.
- OpenCode: `opencode.json`, `AGENTS.md`, skills under `.opencode/skills/`.

## First Real Build

The template ships with a placeholder home screen. When implementing the actual product:

- Replace the welcome UI in `src/App.tsx` wholesale.
- Update only the `appName` constant for product naming (or move it to a small `src/config.ts` if it grows).
- Keep `vite.config.ts` host/port/HMR settings unless the user explicitly asks to change preview networking.

## UI Rules

- Prefer clear layout and typography over heavy animation libraries.
- Do not add Material UI, Chakra, Ant Design, or similar full kits unless requested.
- Lucide icons are fine if needed (`pnpm add lucide-react`).
- Avoid `alert()` / `confirm()` for product UX.

## Build Verification

- After meaningful edits, run `pnpm run typecheck` when practical.
- Confirm the app still starts with `pnpm run dev` on port 3000.

## Common Pitfalls

- Changing the Vite port breaks Buildy preview.
- Using `npm install` creates the wrong lockfile and confuses the runner.
- Absolute asset paths are OK; keep the app origin-friendly under the preview host.
