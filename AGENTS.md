# Agent Guidelines — Al-Hamd Radiology Center

> [!IMPORTANT]
> Keep the `main` branch in a **working, deployable state** at all times.
> Avoid force-pushing, rebasing, or amending commits that have already been pushed,
> as it can rewrite shared history and break collaborators' local branches.

## General Rules

- All user-facing copy must be **bilingual** (Arabic + English). Content lives in `src/lib/site.ts`.
- Do **not** create `src/pages/`, `src/app/`, or any Next.js / Remix-style directories.
  The only routing convention is TanStack Start file-based routing under `src/routes/`.
- `src/routes/routeTree.gen.ts` is **auto-generated** — never edit it by hand.
- Styling is done exclusively with **Tailwind CSS v4** utility classes. Avoid inline styles unless strictly necessary.
- Run `bun run lint` and ensure there are no TypeScript errors before committing.
