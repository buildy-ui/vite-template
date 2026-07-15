# Buildy Vite template

GitHub template for apps generated in [Buildy](https://github.com/): **Vite + React + TypeScript + pnpm**, with OpenCode `AGENTS.md` and a starter skill.

## Quick start

```bash
pnpm install
pnpm run dev
```

App: http://localhost:3000

## OpenCode

- `opencode.json` — permissions (`question: deny` like vibecraft templates)
- `AGENTS.md` — hard rules for the Buildy runner / preview
- `.opencode/skills/buildy-vite-app/` — on-demand skill for UI work

## Use as GitHub template

1. Push this repo and enable **Template repository** in GitHub settings.
2. Point Buildy scaffold at the template URL (clone into the project workspace).

## Scripts

| Script | Purpose |
|--------|---------|
| `pnpm run dev` | Vite dev server on `0.0.0.0:3000` |
| `pnpm run build` | Typecheck + production build |
| `pnpm run preview` | Preview production build on `:3000` |
| `pnpm run typecheck` | `tsc --noEmit` |
