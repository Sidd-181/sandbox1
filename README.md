# Arcads-style UGC Ad Platform (sandbox1)

A React + Vite frontend and an Express + Prisma (MongoDB) + Clerk + Cloudinary
backend, in a single repo.

```
sandbox1/
├── src/            # React + Vite frontend (landing page, sign-up/sign-in)
├── server/         # Express API (auth sync, campaigns, media uploads)
└── public/
```

## Prerequisites

- Node.js >= 18.18
- A MongoDB connection string (e.g. a free MongoDB Atlas cluster)
- A [Clerk](https://clerk.com) application (for auth)
- A [Cloudinary](https://cloudinary.com) account (for media storage)

## 1. Frontend setup

```bash
npm install
cp .env.example .env.local
# edit .env.local: set VITE_CLERK_PUBLISHABLE_KEY from Clerk Dashboard -> API Keys
npm run dev
```

Runs at `http://localhost:5175`.

## 2. Backend setup

```bash
cd server
npm install
cp .env.example .env
# edit .env: DATABASE_URL, CLERK_SECRET_KEY, CLERK_PUBLISHABLE_KEY,
# CLERK_WEBHOOK_SIGNING_SECRET, CLOUDINARY_* — see comments in .env.example
npm run prisma:generate
npm run prisma:push   # syncs the Prisma schema to your MongoDB database
npm run dev
```

Runs at `http://localhost:5000`.

### Clerk webhook (required for sign-up to actually create a DB user)

In the Clerk Dashboard, add a webhook endpoint pointing at
`https://<your-backend-host>/api/webhooks/clerk`, subscribed to
`user.created`, `user.updated`, and `user.deleted`. Copy its signing secret
into `server/.env` as `CLERK_WEBHOOK_SIGNING_SECRET`. Locally, use a tunnel
(e.g. `ngrok http 5000`) so Clerk can reach your machine.

## 3. Running both together

Two terminals: `npm run dev` at the repo root (frontend), and `npm run dev`
inside `server/` (backend). The frontend's `VITE_API_BASE_URL` should point
at the backend's URL (defaults to `http://localhost:5000`).

## Testing

```bash
cd server
npm run prisma:generate   # required once before tests can import @prisma/client
npm test                  # runs server/src/health.test.js (Node's built-in test runner)
```

Frontend:
```bash
npm run lint
npm run build
```

## API overview

| Endpoint | Auth | Description |
|---|---|---|
| `GET /api/health` | none | Liveness check |
| `POST /api/webhooks/clerk` | svix signature | Clerk user sync (internal) |
| `GET /api/users/me` | Clerk session | Current user's DB record |
| `GET /api/campaigns` | Clerk session | List the current user's campaigns |
| `POST /api/campaigns` | Clerk session | Create a campaign (`{ title }`) |
| `GET /api/campaigns/:id` | Clerk session | Fetch one campaign (must be owner) |
| `PATCH /api/campaigns/:id` | Clerk session | Update title/status |
| `DELETE /api/campaigns/:id` | Clerk session | Delete a campaign and its assets |
| `POST /api/campaigns/:campaignId/assets` | Clerk session | Upload a media file (`multipart/form-data`, field `file`) to Cloudinary |

## Known limitations / follow-ups

- `react-router-dom` currently has an open high-severity advisory
  ([GHSA-qwww-vcr4-c8h2](https://github.com/advisories/GHSA-qwww-vcr4-c8h2))
  affecting RSC mode; this app uses plain `BrowserRouter` (no RSC), so the
  vector doesn't apply here, but worth revisiting on the next router upgrade.
- `server`'s devDependency chain (eslint's transitive `brace-expansion`) has
  open advisories; dev-only, not shipped to production, but worth an eslint
  major-version bump when convenient.
- No automated tests yet for the authenticated campaign/upload routes
  (only `/api/health` and 404 handling are covered) — see "Suggested next
  steps" below.

## Suggested next steps (ranked by impact)

1. Add integration tests for `campaigns`/`uploads` routes using a mocked
   Prisma client (e.g. `jest-mock-extended` or a real test MongoDB instance).
2. Add a GitHub Actions CI workflow: `npm ci && npm run lint && npm run build`
   for the frontend, `npm ci && npm run lint && npm test` for `server/`.
3. Rate-limit the upload endpoint more strictly than the global limiter
   (uploads are more expensive than typical API calls).
4. Add pagination to `GET /api/campaigns` once usage grows past a handful
   of campaigns per user.
