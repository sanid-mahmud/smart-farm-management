# 🌱 Farm Manager

Web version of the original C# WinForms farm project. Manage crops, livestock, employees,
tasks and notifications, with three roles (Admin, Manager, Worker).

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Prisma · SQLite (dev) / PostgreSQL (prod)

## Run locally
```bash
npm install
npm run db:migrate   # creates the database
npm run db:seed      # demo users + sample data
npm run dev          # http://localhost:3000
```
The seed creates three demo users: `admin`, `manager` and `worker`. Passwords come from
`SEED_ADMIN_PASSWORD`, `SEED_MANAGER_PASSWORD`, `SEED_WORKER_PASSWORD` in `.env`; if unset, random
ones are generated and printed once in the terminal. Create real accounts under "User accounts"
and delete the demo ones before deploying.

## Who can do what
| Module | Admin | Manager | Worker |
|---|---|---|---|
| Crops, Livestock | ✔ | ✔ | – |
| Employees, User accounts | ✔ | – | – |
| Tasks | all tasks | own assigned | own tasks, submit work |
| Notifications, Dashboard | ✔ | ✔ | ✔ |

## Project structure
```
prisma/schema.prisma      database tables
prisma/seed.ts            demo data
src/config/nav.ts         sidebar menu + which roles see what
src/lib/auth.ts           login session (JWT cookie), requireUser(roles)
src/lib/constants.ts      roles and status lists
src/components/           shared UI (ui.tsx, ActionForm, Field, Sidebar...)
src/app/(auth)/login      login page
src/app/(app)/<module>/   one folder per feature: page.tsx, actions.ts, form
```

## Adding a new module (e.g. Finance)
1. Add a model in `prisma/schema.prisma`, then `npm run db:migrate`.
2. Copy `src/app/(app)/employees/` to `finance/` and edit (list page, form, `actions.ts`).
3. Add one entry to `src/config/nav.ts`. Done — menu and role access follow automatically.

Every server action starts with `requireUser([...roles])`, so access is enforced on the server,
not just hidden in the menu.

## Deploying (Vercel + Supabase)
1. Create a free Supabase project and copy its PostgreSQL connection string.
2. In `prisma/schema.prisma` change `provider = "sqlite"` to `"postgresql"`.
3. Delete the `prisma/migrations` folder, then run `npm run db:migrate` once against the new
   `DATABASE_URL` and `npm run db:seed` (or create accounts manually).
4. Push to GitHub, import the repo in Vercel, and set `DATABASE_URL` and `SESSION_SECRET`
   (a long random string) as environment variables.

## Ideas for later
Finance/payments, task due-date reminders, reports/charts, file uploads, audit log, password reset.
