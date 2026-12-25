# Agent guide

A barebones starter: React 19, Vite, Tailwind 4, shadcn/ui on Base UI, React Router, TanStack Query, and an Elysia API with Drizzle and SQLite. Bun runs everything. Keep it small, and add only what the task needs.

## Commands

- `bun install`, then `bun run dev`: site on http://localhost:3000, API on 3030
- `bun run lint:fix`: format and lint with Biome
- `bun run typecheck`
- `bun run test`: site tests in Vitest, then server tests in `bun test`
- `bun run ci`: everything CI runs
- `bun run db:generate`: write a migration after changing `server/db/schema.ts`. It runs at the next server start.

## Where things go

- `src/Router.tsx`: every route. Pages load on demand with `lazy`.
- `src/pages/`: one component per route. Call `usePageTitle` in each.
- `src/features/<name>/`: a feature's components and its `queries.ts`
- `src/components/ui/`: shadcn components. Add them with `bunx shadcn add <name>`.
- `src/components/layout/AppSidebar.tsx`: the navigation links
- `src/config/site.ts`: the app's name and description
- `server/routes/`: one Elysia instance per resource, added in `index.ts`
- `server/env.ts`: every server setting. List new ones in `.env.example` and in `globalEnv` in `turbo.json`.
- `tests/server/` uses `bun:test`. The other tests use Vitest.

## Conventions

- Named exports and arrow functions. Components are `PascalCase.tsx`, other files `kebab-case.ts`.
- Import with `@/`. The site takes only types from `@server/`.
- Fetch through `api` and `unwrap` in `src/lib/api-client.ts`, inside a TanStack Query hook. No `fetch` in effects.
- Validate every body and param with Elysia's `t`. Return expected failures with `status(404, { message })`. Let the rest throw: `server/app.ts` logs them and hides the detail.
- Style with Tailwind classes and theme tokens (`bg-card`, `text-muted-foreground`), and check light and dark. Global CSS goes inside `@layer base`, or it beats every class.
- Icons come from `lucide-react`. Give icon-only buttons an `aria-label`.
- Never commit `.env`. Anything named `VITE_*` ends up in the browser.

## Add a feature

`src/features/examples` is the pattern to copy: table, migration, route, queries, component, one test per side. To remove it, delete that folder, `server/routes/examples.ts`, its tests and its uses in `HomePage.tsx`, `server/routes/index.ts` and `server/db/schema.ts`, then run `bun run db:generate`.

## Done means

`bun run ci` passes, new behavior has a test, and the README is still true.
