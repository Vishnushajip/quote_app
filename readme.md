# GetMyServ — Request a Quote

A full-stack **Request a Quote** application built for the GetMyServ technical assessment. Users can browse active service quote requests across the UAE, filter by category, search by keyword or city, inspect quote counts and AED budgets, and submit new quote requests backed by PostgreSQL persistence.

## Tech Stack

**Frontend**
- Next.js 15 (App Router)
- React 19 & TypeScript
- Tailwind CSS v4 (integrated with centralized design tokens)
- Framer Motion (with `prefers-reduced-motion` support)
- Lucide React & Zod validation
- Google Fonts (`Plus Jakarta Sans`) via `next/font/google`

**Backend**
- Node.js & NestJS 11
- TypeScript (strict mode)
- Prisma ORM 6
- PostgreSQL 17
- `class-validator` & `class-transformer`
- Jest & Supertest (e2e tests)

## Project Architecture

```text
quote_app/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── common/
│   │   │   ├── constants/
│   │   │   ├── filters/
│   │   │   ├── interceptors/
│   │   │   └── types/
│   │   ├── config/
│   │   ├── infrastructure/database/
│   │   ├── modules/requests/
│   │   │   ├── controllers/
│   │   │   ├── dto/
│   │   │   ├── repositories/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── requests.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   │   ├── jest-e2e.json
│   │   ├── jest-setup.ts
│   │   └── requests.e2e-spec.ts
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── feedback/
│   │   │   ├── forms/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── features/requests/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── schemas/
│   │   │   ├── services/
│   │   │   └── types/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── providers/
│   │   ├── services/
│   │   ├── theme/
│   │   ├── types/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json
└── readme.md
```

## Database Schema

Two PostgreSQL tables managed with Prisma (`Decimal(12, 2)` for monetary values):

- **`requests`**: `id`, `title`, `category` (indexed), `budget`, `city`, `created_at` (indexed)
- **`quotes`**: `id`, `request_id` (foreign key -> `requests.id`, indexed, cascade delete), `amount`, `created_at`

Quote counts are retrieved efficiently via Prisma `_count` relation aggregation (avoiding N+1 queries).

## Setup & Installation

### 1. Install Dependencies

From the project root:

```bash
npm run install:all
```

Or individually:

```bash
npm --prefix backend install
npm --prefix frontend install
```

### 2. Configure Environment Variables

Copy the example environment files and update credentials for your local PostgreSQL instance:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Backend (`backend/.env`):
- `DATABASE_URL` — PostgreSQL connection string for development (`getmyserv_dev`)
- `TEST_DATABASE_URL` — PostgreSQL connection string for automated tests (`getmyserv_test`)
- `PORT` — API port (default: `3001`)
- `FRONTEND_URL` — Allowed CORS origin (default: `http://localhost:3000`)

Frontend (`frontend/.env.local`):
- `NEXT_PUBLIC_API_BASE_URL` — Backend API base URL (default: `http://localhost:3001/api`)

### 3. Database Migration & Demo Seed

Ensure PostgreSQL is running with your development and test databases created, then run:

```bash
cd backend
npx prisma generate
npx prisma migrate deploy
npx ts-node prisma/seed.ts
```

The seed script is **idempotent** (`upsert` by stable IDs) and populates **21 realistic UAE quote requests** across Home Maintenance, Cleaning, Plumbing, Electrical, Web Development, Moving Services, and Interior Design—including requests with zero, one, and multiple quotes.

Apply migrations to the test database as well:

```bash
DATABASE_URL="postgresql://<user>:<password>@localhost:5432/getmyserv_test?schema=public" npx prisma migrate deploy
```

## Running the Applications

Start the backend API:

```bash
npm run dev:backend
# API runs at http://localhost:3001/api
```

Start the frontend app (in a separate terminal):

```bash
npm run dev:frontend
# App runs at http://localhost:3000
```

Production builds:

```bash
npm run build
```

## REST API

### `POST /api/requests`
Creates and persists a new quote request. Returns `201 Created` with the created request and `quoteCount: 0`.

```bash
curl -X POST http://localhost:3001/api/requests \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Deep move-in cleaning for 2BR apartment",
    "category": "Cleaning",
    "budget": 1200,
    "city": "Dubai"
  }'
```

### `GET /api/requests`
Returns all quote requests ordered newest first (`createdAt desc`, `id desc`), each including its `quoteCount`.

### `GET /api/requests?category=Electrical`
Filters quote requests by category (case-insensitive). Returns an empty array `[]` if no requests match.

All responses follow a consistent envelope (`{ success, data, timestamp }` on success; `{ success: false, statusCode, message, errors?, path, timestamp }` on error).

## Automated Tests

Run the NestJS Jest + Supertest e2e suite against the dedicated test database:

```bash
npm run test:backend
```

Verified tests:
1. Creates a valid quote request and persists it in PostgreSQL with `quoteCount: 0`.
2. Rejects invalid requests with HTTP `400` and validation error messages without persisting data.
3. Filters requests by category and returns accurate quote counts (including `0` and multiple quotes), as well as `[]` when no requests match.

Latest verified result: **3 passed, 3 total**.

## AI Assistance Disclosure

AI assistance was used during this assessment for scaffolding architecture, implementing the NestJS/Prisma backend, building the Next.js/Tailwind/Motion frontend design system and component library, configuring the local PostgreSQL environment, and writing automated tests and documentation. All code, database migrations, automated tests, and runtime behavior were executed and verified locally.
