# services/api — Backend API

This folder will contain the backend API for f5sports. Recommended stack:

- Node.js + TypeScript
- NestJS (or Express with a structured project layout)
- Prisma for DB access (Postgres)
- Socket.IO for realtime

Dev:
- `npm run dev:api` (from repo root) will `cd` into this folder and run the API dev server

Next steps:
- Initialize NestJS project: `npm i -g @nestjs/cli` then `nest new services/api` or scaffold an Express+TypeScript server with `ts-node-dev`.

Firebase Admin (local setup):
- Provide service account credentials for server-side token verification.
  - Option 1: set `GOOGLE_APPLICATION_CREDENTIALS` pointing to your service account JSON file path.
  - Option 2: set `FIREBASE_SERVICE_ACCOUNT` to the JSON string of the service account in your environment (e.g., in `.env.local`).
- API route: `POST /auth/verify` accepts `Authorization: Bearer <idToken>` and returns decoded token if valid.
