# packages/ui — Shared UI Components

This package will host shared React components, design tokens, and Storybook stories for cross-platform use (web + mobile). Use `react-native-web` and shared primitives to maintain parity.

Suggested setup:
- TypeScript
- Storybook for component dev
- Lerna/NX/Turborepo or npm workspaces to build and link packages

Notes:
- Keep components platform-agnostic where possible and provide web/native adapters for platform-specific parts.
