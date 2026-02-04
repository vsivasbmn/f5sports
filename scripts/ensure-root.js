#!/usr/bin/env node
const { execSync } = require('child_process');
const path = require('path');

function gitRoot() {
  try {
    return execSync('git rev-parse --show-toplevel').toString().trim();
  } catch (e) {
    return null;
  }
}

const root = gitRoot();
const cwd = process.cwd();

if (!root) {
  console.error('⚠️ Could not determine git repository root. Make sure you run workspace scripts from the repo root.');
  process.exit(0);
}

if (path.resolve(cwd) !== path.resolve(root)) {
  // Allow when npm is invoked from the repo root using the `--workspace` flag.
  // npm exposes the workspace name via `npm_config_workspace` env var when using `--workspace`.
  const workspaceEnv = process.env.npm_config_workspace || process.env.NPM_WORKSPACE || process.env.npm_package_workspace;
  const initCwd = process.env.INIT_CWD;
  if (workspaceEnv) {
    // Running via `npm --workspace=...` from root: allow.
    process.exit(0);
  }

  // When npm runs a workspace script from the root, it sets INIT_CWD to the initial working directory (root).
  if (initCwd && path.resolve(initCwd) === path.resolve(root)) {
    process.exit(0);
  }

  console.error('⚠️ This command must be run from the repository root.');
  console.error('');
  console.error('Recommended commands:');
  console.error('  From repo root: npm run dev:web');
  console.error('  Or run workspace script directly from root: npm --workspace=@f5sports/web run dev');
  process.exit(1);
}

process.exit(0);
