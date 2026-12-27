# GetMyServ — Request a Quote

A full-stack **Request a Quote** application built for the GetMyServ technical assessment. Users can browse open service quote requests across the UAE, filter by category, search by keyword or location, view quote counts and AED budgets, and submit new quote requests persisted in PostgreSQL.

## Features

- **Modern Responsive UI:** Branded animated splash screen with color-pop logo reveal, custom generated hero visual and favicon, sticky header navigation, split hero with numbered workflow steps, and responsive grid cards across mobile, tablet, and desktop.
- **Create Quote Request:** Submit a request with title, service category, estimated budget (AED), and UAE city/emirate with strict client-side (Zod) and server-side (`class-validator`) validation.
- **Category Filtering & Search:** Animated category filter pills powered by backend filtering (`GET /api/requests?category=...`) plus instant client-side search by title, category, or city.
- **Quote Counts & AED Formatting:** Efficient Prisma `_count` relation aggregation (no N+1 queries) and `tabular-nums` AED currency formatting.
- **Feedback & Resilience:** Custom animated `AppLoader`, skeleton loaders, empty and search-empty states, error states with retry, offline detection banner, success/error dialogs, and toast notifications.
- **Centralized Design System:** Single-source-of-truth tokens for colors (`AppColors`), typography (`AppFonts`), spacing/radius/shadows/motion (`AppTheme`), and UI copy (`AppStrings`).

## Tech Stack

**Frontend**
- Next.js 15 (App Router)
- React 19 & TypeScript (strict mode)
- Tailwind CSS v4 (CSS variables & theme integration)
- Framer Motion (`prefers-reduced-motion` compliant)
- Lucide React & Zod
- Google Fonts (`Plus Jakarta Sans`) via `next/font/google`

**Backend**
- Node.js & NestJS 11
- TypeScript (strict mode)
- Prisma ORM 6
- PostgreSQL 17
- `class-validator` & `class-transformer`
- Jest & Supertest (end-to-end automated tests)

## Project Structure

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
│   ├── public/images/
│   │   ├── app-icon.png
│   │   └── hero-services.png
│   ├── src/
│   │   ├── app/
│   │   │   ├── error.tsx
│   │   │   ├── globals.css
│   │   │   ├── icon.svg
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── not-found.tsx
│   │   │   └── page.tsx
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

- **`requests`**
  - `id` (String, Primary Key, CUID)
  - `title` (VarChar 120)
  - `category` (VarChar 60, indexed)
  - `budget` (`Decimal(12, 2)`)
  - `city` (VarChar 60)
  - `created_at` (DateTime, indexed)
- **`quotes`**
  - `id` (String, Primary Key, CUID)
  - `request_id` (String, Foreign Key → `requests.id`, indexed, `ON DELETE CASCADE`)
  - `amount` (`Decimal(12, 2)`)
  - `created_at` (DateTime)

## Prerequisites

- **Node.js** `>= 20.x` (verified on `v22.18.0`)
- **npm** `>= 10.x` (verified on `11.13.0`)
- **PostgreSQL** `>= 15.x` (verified on `17.4`)

## Setup & Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd quote_app
```

### 2. Install Dependencies

From the project root:

```bash
npm run install:all
```

Or install each app individually:

```bash
npm --prefix backend install
npm --prefix frontend install
```

### 3. Configure Environment Variables

Copy the safe example files and fill in your local PostgreSQL credentials:

**macOS / Linux:**
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

**Windows (PowerShell):**
```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env.local
```

Required backend variables (`backend/.env`):
- `DATABASE_URL` — Development PostgreSQL connection string (e.g. `postgresql://getmyserv_user:<password>@localhost:5432/getmyserv_dev?schema=public`)
- `TEST_DATABASE_URL` — Dedicated test PostgreSQL connection string (e.g. `postgresql://getmyserv_user:<password>@localhost:5432/getmyserv_test?schema=public`)
- `PORT` — API port (default: `3001`)
- `FRONTEND_URL` — Allowed CORS origin (default: `http://localhost:3000`)
- `NODE_ENV` — Environment name (`development`)

Required frontend variables (`frontend/.env.local`):
- `NEXT_PUBLIC_API_BASE_URL` — Backend REST API base URL (default: `http://localhost:3001/api`)

### 4. Create PostgreSQL User & Databases

Start PostgreSQL, then create a dedicated user and separate development and test databases:

```sql
CREATE ROLE getmyserv_user WITH LOGIN PASSWORD '<your-password>' CREATEDB;
CREATE DATABASE getmyserv_dev OWNER getmyserv_user;
CREATE DATABASE getmyserv_test OWNER getmyserv_user;
```

### 5. Run Prisma Migrations & Seed Demo Data

Generate the Prisma Client, apply migrations to the development database, and seed realistic sample data:

```bash
cd backend
npx prisma generate
npx prisma migrate deploy
npx ts-node prisma/seed.ts
```

Apply the same migration to the dedicated test database:

**macOS / Linux:**
```bash
DATABASE_URL="postgresql://getmyserv_user:<password>@localhost:5432/getmyserv_test?schema=public" npx prisma migrate deploy
```

**Windows (PowerShell):**
```powershell
$env:DATABASE_URL="postgresql://getmyserv_user:<password>@localhost:5432/getmyserv_test?schema=public"
npx prisma migrate deploy
Remove-Item Env:DATABASE_URL
```

The seed script is **idempotent** (`upsert` by stable IDs) and populates **21 realistic UAE quote requests** and **37 quotes** across Home Maintenance, Cleaning, Plumbing, Electrical, Web Development, Moving Services, and Interior Design (including requests with zero, one, and multiple quotes).

## Running the Applications

From the project root, start both servers in separate terminals:

```bash
# Terminal 1 — Backend API (http://localhost:3001/api)
npm run dev:backend

# Terminal 2 — Frontend App (http://localhost:3000)
npm run dev:frontend
```

### Production Builds

```bash
npm run build
```

Or individually:

```bash
npm run build:backend
npm run build:frontend
```

## REST API Documentation

All responses use a consistent JSON envelope:
- Success: `{ "success": true, "data": ..., "timestamp": "..." }`
- Error: `{ "success": false, "statusCode": 400, "message": "...", "errors": [...], "path": "...", "timestamp": "..." }`

### `POST /api/requests`
Validates and creates a new quote request in PostgreSQL. Returns `201 Created` with `quoteCount: 0`.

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
Returns all quote requests ordered newest first (`createdAt desc`, `id desc`), each with its `quoteCount`.

```bash
curl http://localhost:3001/api/requests
```

### `GET /api/requests?category=Electrical`
Filters quote requests by category (case-insensitive). Returns `[]` when no requests match.

```bash
curl "http://localhost:3001/api/requests?category=Electrical"
```

## Automated Tests

Run the Jest + Supertest end-to-end test suite against `getmyserv_test`:

```bash
npm run test:backend
```

Test coverage (`backend/test/requests.e2e-spec.ts`):
1. Creates a valid quote request and verifies PostgreSQL persistence with `quoteCount: 0`.
2. Rejects invalid requests with HTTP `400` and validation error details without persisting records.
3. Filters requests by category and verifies accurate quote counts (including `0` and multiple quotes), plus empty results for unmatched categories.

Latest verified result: **3 passed, 3 total**.

## Available Root Scripts

| Script | Description |
| :--- | :--- |
| `npm run install:all` | Install dependencies for both `backend/` and `frontend/` |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Apply Prisma migrations to the database |
| `npm run db:seed` | Run the idempotent demo seed script |
| `npm run dev:backend` | Start NestJS API in watch mode |
| `npm run dev:frontend` | Start Next.js frontend in dev mode |
| `npm run build` | Build both backend and frontend for production |
| `npm run test:backend` | Run Jest/Supertest e2e tests against the test database |
| `npm run lint:backend` | Type-check the backend |
| `npm run lint:frontend` | Type-check and lint the frontend |

## AI Assistance Disclosure

AI assistance was used during this assessment for project scaffolding, implementing the NestJS/Prisma backend, designing the Next.js/Tailwind/Framer Motion frontend and reusable component library, generating custom brand imagery (app icon and hero banner), setting up the local PostgreSQL environment, and writing automated tests and documentation. All code, migrations, seeds, automated tests, and production builds were executed and verified locally.
