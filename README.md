# Vite React Template

A barebones starter for React apps with a small API. It has the setup every project needs, and one example feature to copy.

- **Site:** React 19, Vite 8, Tailwind CSS 4, every shadcn/ui component on Base UI, React Router, TanStack Query
- **API:** Elysia on Bun, Drizzle with SQLite, and types shared with the site through Eden
- **Tools:** Biome, Turborepo, Vitest, `bun test`, GitHub Actions

## Start a project

You need [Bun](https://bun.sh/) 1.4 or later.

```bash
bun create mrmendoza-dev/vite-react-template my-app
cd my-app
bun run dev
```

`bun create` copies the template, names the package, installs it and starts a fresh git history. The site runs on http://localhost:3000 and the API on port 3030.

Then:

1. Set the name and description in `src/config/site.ts`.
2. Replace `public/favicon/` and `public/images/logo.png`, and delete `public/sw.js`. It only cleans up after the old demo site.
3. Look through `src/features/examples`, then copy it or delete it. [AGENTS.md](AGENTS.md) says how, and where everything goes.

## Scripts

| Script                        | What it does                                                         |
| ----------------------------- | -------------------------------------------------------------------- |
| `bun run dev`                 | Site and API, reloading as you edit                                  |
| `bun run dev:host`            | The same, with the site open to your network, for testing on a phone |
| `bun run build`               | Type check, then build the site into `dist`                          |
| `bun run preview`             | Serve the built site                                                 |
| `bun run start`               | Run the API in production                                            |
| `bun run test` / `test:watch` | All tests once / site tests as you edit                              |
| `bun run lint` / `lint:fix`   | Check / fix with Biome                                               |
| `bun run typecheck`           | Type check only                                                      |
| `bun run ci`                  | Lint, test and build, as CI does                                     |
| `bun run db:generate`         | Write a migration after a schema change                              |

## Settings

Everything has a default. To change one, copy `.env.example` to `.env`.

| Variable                | Default       | What it does                                              |
| ----------------------- | ------------- | --------------------------------------------------------- |
| `SERVER_PORT` or `PORT` | `3030`        | API port                                                  |
| `HOST`                  | `127.0.0.1`   | Address the API listens on. Use `0.0.0.0` in a container. |
| `DATABASE_PATH`         | `data/dev.db` | SQLite file                                               |
| `CORS_ORIGIN`           | none          | Other origins that may call the API, comma separated      |
| `VITE_API_URL`          | same origin   | API origin, read when the site is built                   |

## Deploy

**Site, on Netlify:** connect the repo. `netlify.toml` has the build settings, routing and security headers.

**API, on a server:** run `bun install --production` and `bun run start` behind a reverse proxy such as Caddy or nginx. Migrations run at start. Point `DATABASE_PATH` at a folder you back up.

**Connecting them:** the simplest way is one origin. In `netlify.toml`, point the `/api/*` rule at your API. Otherwise, set `VITE_API_URL` on the site and `CORS_ORIGIN` on the API.

## Recipes

**Offline and installable (PWA):** delete `public/sw.js` if it's still there, run `bun add -d vite-plugin-pwa@latest`, then add this to `plugins` in `vite.config.ts`. `prompt` lets people choose when to reload.

```ts
// import { VitePWA } from "vite-plugin-pwa";
VitePWA({ registerType: "prompt", manifest: { name: site.name } });
```

Then follow the plugin's guide to [show the prompt](https://vite-pwa-org.netlify.app/guide/prompt-for-update.html). The two `android-chrome` images in `public/favicon/` are there for the icons.

**Another database:** Drizzle also supports Postgres, Supabase's included. Change `server/db/index.ts`, the column types in `schema.ts` and `dialect` in `drizzle.config.ts`.

## License

MIT
