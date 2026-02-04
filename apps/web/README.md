# apps/web — Next.js Web App

This folder will contain the Next.js web application (React + TypeScript). Suggested initial setup:

- `npx create-next-app@latest ./ --ts`
- Configure ESLint, Prettier, and Storybook
- Share UI components from `packages/ui`

Dev:
- `npm run dev:web` (from repo root) will `cd` into this folder and run the app's dev script

Important note about npm/workspaces:
- Some npm commands do not support being executed from inside workspace package folders (you may see errors like `ENOWORKSPACES: This command does not support workspaces`).
- Run workspace-aware commands from the repository root, for example:
  - `npm run dev:web` (runs the web dev server via root script)
  - `npm --workspace=@f5sports/web run dev` (directly run the script for the workspace from the root)
- If you accidentally run `npm config get registry` (or similar) from inside `apps/web`, run it from the repo root instead: `cd ../.. && npm config get registry`

Firebase setup (local)
- Create a `.env.local` in the repo root and add the Firebase client values (see `.env.example`):
  - `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`, etc.
- For server-side verification, set `GOOGLE_APPLICATION_CREDENTIALS` to your service account JSON path or set `FIREBASE_SERVICE_ACCOUNT` (JSON string) in the root `.env.local` for local testing.
- Restart the dev server after adding env vars.

Note: During local development with npm workspaces, Next.js may attempt to auto-patch the lockfile to add missing `@next/swc-*` packages. In some workspace setups this can fail (a Next.js issue). To avoid the automatic patching during development, the web dev script sets `NEXT_IGNORE_INCORRECT_LOCKFILE=1` and you can run the dev server from the repo root with:

```bash
npm run dev:web
```


