# Troubleshooting — npm Workspaces & Common Issues

## ENOWORKSPACES: "This command does not support workspaces"
Symptom: Running certain `npm` commands inside a workspace package folder (for example `apps/web`) shows an error like:

```
Error: This command does not support workspaces.
```

Cause: Some `npm` commands are workspace-aware and must be run from the repository root where `package.json` defines the `workspaces` field.

Fixes:
- Run workspace scripts from the repo root using the root scripts, for example:
  - `npm run dev:web` (runs the web dev server via the repo root)
  - `npm run dev:mobile`
- Run the workspace script directly from the root using `--workspace`:
  - `npm --workspace=@f5sports/web run dev`
- Use the provided helper script to detect and warn when you run scripts from inside workspace packages:
  - `npm run check-workspace` (runs the helper from the repo root)

## Helpful local checks
- If you are inside a workspace and want to know the repo root:
  - `git rev-parse --show-toplevel`
- If a command fails inside a workspace but works from the root, re-run it from the root.

## Other common commands
- To install all workspace dependencies: `npm install` (run from repo root)
- To run a script for a specific workspace from root: `npm --workspace=<package-name> run <script>`

If you keep seeing problems, please open an issue in the repo and include the npm debug log found in `~/.npm/_logs/`.
