# What Are You Watching

A local-first watchlist app for tracking movies you want to watch, are watching, or have finished. Browse titles from TMDB, save them to your personal watchlist, and keep your data in your browser.

## Features

- **Watchlist** — view saved titles and filter by status: planned, watching, completed, or dropped.
- **Search** — find movies via TMDB and add them to your watchlist.
- **Explore** — browse trending, popular, top-rated, and upcoming movies.
- **Title details** — view movie details, add/remove from your watchlist, and update watch status.
- **Settings** — save your TMDB API key and export/import your watchlist as a JSON backup.
- **Local-first storage** — watchlist data is stored locally in the browser (IndexedDB). No account or server database required.

## Tech stack

- [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) (file-based routing)
- [React 19](https://react.dev/)
- [TanStack Query](https://tanstack.com/query) + [TanStack DB](https://tanstack.com/db) (IndexedDB collection)
- [Vite 8](https://vite.dev/) + [Nitro](https://nitro.build/)
- [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [Biome](https://biomejs.dev/) for linting/formatting
- [Bun](https://bun.sh/) for package management and scripts

## Getting started

### Prerequisites

- [Bun](https://bun.sh/)
- A [TMDB API key](https://www.themoviedb.org/settings/api) (required for search and explore)

### Install and run

```bash
bun install
bun run dev
```

The dev server runs on [http://localhost:3000](http://localhost:3000).

### TMDB API key

Search and Explore use the TMDB API. Add your key in the app at `/user` (Settings):

1. Open the app and go to **Settings**.
2. Paste your TMDB API key (Bearer/read access token as provided by TMDB).
3. Click **Save key**.

The key is stored locally in your browser (`localStorage`) and is only used to authenticate TMDB requests from the client.

## Scripts

```bash
bun run dev           # Start dev server (port 3000)
bun run build         # Production build
bun run preview       # Preview the production build
bun run biome:check   # Biome lint + format + import-order check (read-only)
bun run biome:lint    # Biome lint (read-only)
bun run biome:format  # Biome format check (read-only)
bunx tsc --noEmit     # TypeScript typecheck
```

To apply Biome fixes:

```bash
bunx biome check --write
```

## Routes

Routes are file-based and live in `src/routes/`:

- `/` — watchlist home (status filters)
- `/search` — search TMDB and save titles
- `/explore` — discover trending/popular/top-rated/upcoming movies
- `/watch/$id` — movie details and watchlist actions
- `/user` — settings (TMDB key) and data backup

`src/routeTree.gen.ts` is generated during `vite dev`/`vite build` and should not be edited manually.

## Data and backups

Watchlist entries are stored in an IndexedDB database (`what-are-you-watching-app`) using a TanStack DB collection. Because data is browser-local:

- Clearing browser storage for this site will remove your watchlist.
- Use **Settings > Data** to export a JSON backup or import a previous backup.
- Importing a backup replaces the watchlist currently stored in the browser.

## Styling and UI components

Tailwind CSS v4 is configured in `src/styles.css` (no `tailwind.config`). shadcn/ui components live in `src/components/ui`.

Add a shadcn component with:

```bash
bunx shadcn@latest add <component>
```

## Deployment

This project is configured for Vercel (`vercel.json` sets the framework to `tanstack-start`).

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Keep the detected TanStack Start settings.
4. Deploy.

Vercel runs the build script and deploys Nitro output as Vercel Functions/static assets.

## Notes

- This app currently uses TMDB movie endpoints for search and discovery.
- There is no test suite configured yet; use `bunx tsc --noEmit` and `bun run build` as basic verification.
