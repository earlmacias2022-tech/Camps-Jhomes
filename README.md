# Camp J Homes

Camp J Homes is a public website and early administration interface for an accommodation and campsite business in Malaybalay City, Bukidnon, Philippines. The repository contains a React/Vite frontend and an Express 5 API backed by PostgreSQL using direct SQL through `pg`.

## Implemented features

- Public home page with about, accommodation, day-tour, gallery, FAQ, and contact sections.
- Public accommodation catalog loaded from active PostgreSQL accommodation records.
- Admin accommodation CRUD: create, list, edit, deactivate/reactivate, and permanently delete.
- Optional guest capacity, fixed accommodation categories, and unlimited photo uploads stored in PostgreSQL (10 MB per image).
- Admin-editable day-tour names, descriptions, durations, notes, and prices stored in PostgreSQL; the catalog remains fixed at two options.
- Admin login interface connected to the authentication API.
- Customer registration and login using Argon2id password hashing.
- Cookie-based sessions with random session tokens, SHA-256 token hashes in PostgreSQL, expiry, logout, and protected administrator access.
- Admin dashboard interface, protected by a server-side role check. Accommodation management is connected to PostgreSQL; booking views remain informational only.
- API and PostgreSQL health endpoints.

## Planned features and limitations

Online booking, date availability, reservation management, customer booking history, persistent inquiry storage, and payment processing are not operational. The contact form does not store or deliver messages. Use the business's official contact channel for real inquiries. Accommodations can have any number of JPEG, PNG, or WebP images, each up to 10 MB; image bytes are stored in PostgreSQL without an external image service.

## Technology

- Frontend: React, JavaScript, Vite, React Router, CSS, GSAP, and `@gsap/react`.
- Backend: Node.js, Express 5, `pg`, PostgreSQL, `argon2` (Argon2id), cookie utilities, CORS, Helmet, and `express-rate-limit`.
- Tooling: npm, ESLint with React Hooks and React Refresh configurations.
- Persistence: PostgreSQL with SQL in `server/sql/`; no ORM is used.

## Local setup

Requirements: Node.js, npm, and a local PostgreSQL instance (or another PostgreSQL database you are authorized to use).

```bash
git clone https://github.com/earlmacias2022-tech/Camps-Jhomes.git
cd Camps-Jhomes
npm install
npm --prefix server install
```

Create a PostgreSQL database and copy `server/.env.example` to `server/.env`. Set `DATABASE_URL`, then apply the SQL files in order using that connection string:

```bash
psql "postgresql://USER:PASSWORD@localhost:5432/campjhomes_dev" -f server/sql/001_init.sql
psql "postgresql://USER:PASSWORD@localhost:5432/campjhomes_dev" -f server/sql/002_accommodation_catalog.sql
psql "postgresql://USER:PASSWORD@localhost:5432/campjhomes_dev" -f server/sql/003_accommodation_images.sql
psql "postgresql://USER:PASSWORD@localhost:5432/campjhomes_dev" -f server/sql/004_accommodation_image_gallery.sql
psql "postgresql://USER:PASSWORD@localhost:5432/campjhomes_dev" -f server/sql/005_day_tour_management.sql
```

If the initial schema and earlier catalog migrations are already installed, apply any later numbered migration that is missing, in order. These migrations add catalog/image fields and an image table without inserting accommodation records. Keep `.env` files private and do not commit them. The other optional settings are described below. Start the API and frontend in separate terminals:

```bash
npm run dev:server
npm run dev
```

The API defaults to `http://localhost:3001`; Vite prints the frontend URL (usually `http://localhost:5173`). `FRONTEND_ORIGIN` must match the frontend origin so credentialed browser requests can use the session cookie.

## Environment variables

Set these in `server/.env`:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Required PostgreSQL connection string. |
| `FRONTEND_ORIGIN` | Allowed frontend origin for credentialed CORS requests; defaults to `http://localhost:5173`. |
| `SESSION_TTL_HOURS` | Session lifetime, from 1 to 720 hours; defaults to 24. |
| `PORT` | API listening port; defaults to 3001. |
| `BOOTSTRAP_ADMIN_FULL_NAME` | Temporary name used by the admin bootstrap command. |
| `BOOTSTRAP_ADMIN_EMAIL` | Temporary email used by the admin bootstrap command. |
| `BOOTSTRAP_ADMIN_PASSWORD` | Temporary password (8–128 characters) used by the admin bootstrap command. |

The bootstrap settings are only needed when creating an administrator. Remove them from `server/.env` after use. Session cookies are HTTP-only, use `SameSite=Lax`, and are marked `Secure` in production. Configure HTTPS in production.

## Create the first administrator

Set the three `BOOTSTRAP_ADMIN_*` values in `server/.env`, ensure the schema is applied and PostgreSQL is reachable, then run:

```bash
npm --prefix server run auth:create-admin
```

The script validates the name, email, and password, rejects an email already in use, hashes the password with Argon2id, creates the account with the `ADMIN` role, and closes the pool. It exits with a non-zero status on failure. Remove the bootstrap values after successful creation.

## API overview

- `POST /api/auth/register` — create a customer account.
- `POST /api/auth/login` — validate credentials and set the session cookie.
- `POST /api/auth/logout` — delete the current session and clear its cookie.
- `GET /api/auth/me` — return the signed-in user's public account fields.
- `GET /api/accommodations` — return active, categorized accommodations for the public site.
- `GET /api/accommodations/:id/image` — serve an uploaded accommodation image.
- `GET /api/accommodations/:id/images/:imageId` — serve an uploaded gallery image.
- `GET /api/accommodations/admin` — administrator list, including inactive and uncategorized rows.
- `POST /api/accommodations` — create an accommodation (administrator only).
- `PATCH /api/accommodations/:id` — update an accommodation (administrator only).
- `PATCH /api/accommodations/:id/status` — activate or deactivate it (administrator only).
- `DELETE /api/accommodations/:id` — permanently delete it (administrator only).
- `POST /api/accommodations/:id/images` — upload a JPEG, PNG, or WebP image up to 10 MB (administrator only); accommodations can have any number of images.
- `DELETE /api/accommodations/:id/images/:imageId` — permanently delete an uploaded image (administrator only).
- `GET /api/day-tours` — return the two active day-tour options for the public site.
- `GET /api/day-tours/admin` — list both day-tour options (administrator only).
- `PATCH /api/day-tours/:slug` — update one fixed option's name, description, duration, note, and price (administrator only).
- `GET /api/admin/access-check` — verify signed-in administrator access.
- `GET /api/health` and `GET /api/health/db` — API and database health checks.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite frontend. |
| `npm run dev:server` | Start the API in watch mode. |
| `npm run build` | Build the frontend for production. |
| `npm run preview` | Preview the frontend production build. |
| `npm run lint` | Run ESLint across the repository. |
| `npm --prefix server run check` | Check backend JavaScript syntax. |
| `npm --prefix server run db:check` | Check PostgreSQL connectivity using `SELECT 1`. |
| `npm --prefix server run auth:create-admin` | Create an administrator from bootstrap environment values. |

## Folder structure

```text
src/                         React application
  components/                Public site and shared UI sections
  data/                      Accommodation categories, legacy image keys, and gallery data
  pages/                     Home, login, and admin dashboard views
  services/                  Frontend API clients
  styles/                    Frontend stylesheets
server/
  sql/                       PostgreSQL schema
  src/app.js                 Express app, routes, and health endpoints
  src/controllers/           Authentication and accommodation handlers
  src/db/                    PostgreSQL pool
  src/middleware/            Authentication and role checks
  src/models/                SQL user, session, and accommodation queries
  src/routes/                Authentication and accommodation API routes
  src/scripts/               Admin bootstrap script
  src/services/              Authentication helpers
PRODUCT.md                   Product and implementation status
```

## Development limitations

The authentication API and PostgreSQL user/session persistence are implemented. Customer registration is public; administrator accounts are created through the local bootstrap script. The accommodation table starts empty: no existing catalog rows are seeded. Add accommodations through the dashboard after applying the catalog migration. There is no booking API, availability checking, reservation database, inquiry inbox, or payment integration. The dashboard communicates planned booking work but does not store or process reservations. Do not treat the project as an operational online booking service.
