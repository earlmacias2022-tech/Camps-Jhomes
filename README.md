# Camp J Homes

A React-based website for Camp J Homes, an accommodation and campsite business in Malaybalay City, Bukidnon, Philippines.

The project aims to provide visitors with an easy way to explore accommodations, compare rates, discover day-tour options, and eventually submit online booking requests.

## Features

### Current Features

- Responsive homepage.
- Accommodation listings and pricing.
- Day-tour options.
- About section.
- Property gallery section.
- Frequently Asked Questions.
- Contact and inquiry form preview.
- Login page preview.

### Planned Features

- Real booking requests.
- Date selection and availability checking.
- Backend and database integration.
- User authentication.
- Reservation management.
- Inquiry storage and message delivery.

**Note:** The current contact form and login page are frontend previews. They are not connected to a backend or database.

## Tech Stack

- React
- JavaScript
- Vite
- React Router
- CSS
- GSAP
- ESLint

## Getting Started

### Requirements

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/earlmacias2022-tech/Camps-Jhomes.git
```

### 2. Open the Project

```bash
cd Camps-Jhomes
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Commands

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the development server |
| `npm run build`   | Create a production build    |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Check code using ESLint      |

## Backend Development (In Progress)

The Express API is maintained separately in `server/`. Install its dependencies
from the project root with:

```bash
npm --prefix server install
```

Run the API with `npm run dev:server`. The starter health endpoint is available
at `http://localhost:3001/api/health`.

The database schema uses Prisma and PostgreSQL. Copy `server/.env.example` to
`server/.env` and set `DATABASE_URL` before running either database command:

```bash
npm --prefix server run db:validate
npm --prefix server run db:generate
```

Never commit `server/.env`. The catalog pricing and booking rules are still being
confirmed, so no database migration or live booking behavior has been added yet.

## Project Structure

```text
Camps-Jhomes/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   └── styles/
├── PRODUCT.md
├── AGENTS.md
├── README.md
├── package.json
└── vite.config.js
```

## Project Documentation

- **PRODUCT.md** — Product purpose, business information, pricing, current features, and limitations.
- **AGENTS.md** — Instructions and development guidelines for AI coding agents.
- **README.md** — Project setup and developer information.

## Development Notes

Accommodation information is maintained in:

```text
src/data/accommodations.js
```

Day-tour information is maintained in:

```text
src/data/dayTourOptions.js
```

Keep business information in the appropriate data files instead of duplicating it across UI components.

## Current Development Status

The project is currently focused on frontend development.

A real booking workflow, backend, database, and authentication system are not yet implemented.

All future development should preserve confirmed business information and follow the project's documented development guidelines.
