# Architecture (initial sketch)

- Web: Next.js (React + TypeScript)
- Mobile: Expo (React Native + TypeScript) reusing UI components
- API: Node.js + TypeScript (NestJS recommended), JWT/Auth0/Firebase for auth
- DB: PostgreSQL
- Realtime: WebSockets (Socket.IO) with Redis adapter
- Storage: S3 or S3-compatible

Notes:
- Use monorepo (npm workspaces/Turborepo) for shared code and CI efficiencies.
- Keep services containerizable for deployment (Docker/Cloud Run/Render).
