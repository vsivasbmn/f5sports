# f5sports

Git hooks & commit checks

- A repository pre-commit hook is enabled to run lint and build checks automatically before commits. The hook runs:
  - `npm --workspace=@f5sports/web run lint`
  - `npm --workspace=@f5sports/web run build --if-present`
  - `npm --workspace=@f5sports/api run lint --if-present`
  - `npm --workspace=@f5sports/api run build --if-present`

- To skip the checks for a commit, set the `SKIP_PRECOMMIT=1` environment variable: `SKIP_PRECOMMIT=1 git commit -m "..."`
- If you'd rather use a tool like Husky, we can replace the hook with Husky and `lint-staged` for a more feature-rich workflow.
