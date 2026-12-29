# Freddie

A minimal pnpm monorepo with a Next.js App Router app in `apps/web`, shared React components in `packages/ui`, and shared TypeScript and Vitest presets in `packages/config`. The app uses Tailwind CSS, Better Auth with Google, and Drizzle with file-backed SQLite. Biome handles linting and formatting.

## Local development

Use Node.js 24 and pnpm 12.

```sh
pnpm install
pnpm hooks:install
pnpm db:migrate
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Drizzle creates `apps/web/freddie.sqlite` by default. To use a mounted local directory, create the directory and set `DATABASE_PATH` to an absolute path ending in `.sqlite` in `apps/web/.env.local`. Run `pnpm db:migrate` for that file before starting the app. Local environment files, SQLite files, and SQLite sidecars are ignored by Git. Schema and migration files are versioned.

## Google sign-in

Copy `apps/web/.env.example` to `apps/web/.env.local`. Create a Google OAuth **Web application** client and register `http://localhost:3000/api/auth/callback/google` as its authorized redirect URI. Fill in the client ID and secret, and generate `BETTER_AUTH_SECRET` with `openssl rand -base64 32`. Restart the dev server after changing the environment. The signed-in page shows the account name, email, and avatar. [Google provider setup](https://www.better-auth.com/docs/authentication/google)

## Scripts

- `pnpm dev`, `pnpm build`, and `pnpm start` run development, build, and production.
- `pnpm lint`, `pnpm format`, `pnpm typecheck`, and `pnpm test` run the workspace checks.
- `pnpm db:generate` creates a migration after a schema change. `pnpm db:migrate` applies pending migrations.

## Schema and checks

Drizzle loads `apps/web/db/schema/index.ts`. Better Auth tables and relations live in `apps/web/db/schema/auth/`. Add future application profile tables in their own schema folder and export them from the schema index.

The pre-commit hook runs `pnpm check` (lint, types, and tests). The pre-push hook also builds the app. GitHub Actions runs those checks with a frozen lockfile and applies the SQLite migrations. The sign-in test exercises the Better Auth route with an in-memory database and test credentials, checking the Google redirect without network access.
