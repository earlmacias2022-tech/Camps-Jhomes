# Camp J Homes — Product Documentation

## 1. Product Overview

**Product Name:** Camp J Homes  
**Platform:** Web application  
**Business Location:** Malaybalay City, Bukidnon, Philippines  
**Project Type:** Accommodation showcase with an early administrator interface and authentication API

Camp J Homes offers overnight stays, family packages, tent camping, and day-tour experiences. The website helps visitors explore the property, compare accommodation options, see prices, and find inquiry information. Online reservations remain a future goal.

## 2. Product Goal

The goal is to help potential guests discover Camp J Homes and inquire about a visit. The longer-term direction is to let guests browse accommodations, choose dates, submit reservation requests, and receive updates. Booking functionality is planned and is not currently operational.

## 3. Target Users

- **Families and groups:** seeking private accommodations or family packages.
- **Tent campers:** visitors who bring their own tents.
- **Day visitors:** people visiting without an overnight stay.
- **Potential guests:** visitors comparing options, prices, location, and contact information.
- **Administrators:** staff using the protected admin interface; booking management is not yet connected.

## 4. Accommodation and Pricing Information

These prices and capacities are represented in the current project catalog.

| Accommodation | Price | Capacity / Additional Charge |
| --- | ---: | --- |
| Bring Your Own Tent | ₱300 base rate | + ₱50 per person |
| Cabin | ₱1,800 per night | 4–6 guests |
| House | ₱800 per night | 2–3 guests |
| Family Package | ₱3,500 per night | 12 guests |
| Family Package | ₱4,500 per night | 20 guests |

Both family packages have an additional charge of ₱200 per guest beyond their stated capacity.

### Pricing Notes

- The exact pricing basis for the tent base rate is not confirmed; do not assume it is per night or per person.
- Do not invent additional charges, discounts, deposits, or payment policies.
- The listed rates are the initial catalog values. Day-tour rates can be updated by an administrator; do not invent additional charges, deposits, discounts, or payment policies.
- Display guest capacities and additional-person charges clearly.

## 5. Day-Tour Options

| Option | Price | Duration |
| --- | ---: | --- |
| Day Tour | ₱100 | Whole day |
| Picture Only | ₱50 | 30 minutes |

Day-tour option details are stored in PostgreSQL. Administrators can edit both options; adding or deleting options is not available.

## 6. Current Implementation

### Implemented

- Public-facing website with home/hero, navigation, about, accommodation and day-tour catalog sections, gallery, FAQs, contact section, and footer.
- Admin login interface connected to the Express authentication API.
- Express authentication API with customer registration, login, logout, session lookup, and administrator access checks.
- PostgreSQL user and session persistence using `pg` and direct SQL.
- Protected administrator access enforced by backend middleware.
- Admin accommodation CRUD with fixed categories, optional guest capacity, unlimited uploaded photos stored in PostgreSQL (10 MB maximum per photo), active/inactive status, and permanent deletion.
- Admin editing for the two day-tour options; names, descriptions, durations, notes, and prices are stored in PostgreSQL and shown on the public site.
- Public accommodation catalog loaded from active PostgreSQL records; no existing catalog items are seeded automatically.
- Admin dashboard with catalog management, planned booking views, and API/database health status.
- System health checks at `/api/health` and `/api/health/db`.
- Contact/inquiry form interface, which currently provides a local preview/success state only.

### Planned

- Reservation database and booking API.
- Availability checking.
- Booking approval and rejection.
- Customer booking history.
- Persistent inquiry management and actual message delivery.
- Payment integration, if approved later.

The dashboard does not contain live reservations or inquiry records. The contact form does not save or send messages. Each accommodation can store any number of JPEG, PNG, or WebP photos directly in PostgreSQL, with a 10 MB limit per photo. The day-tour list is limited to two fixed records; administrators can edit their details but cannot add or remove records. Actual inquiries should use the official Camp J Homes contact channel; the site currently points visitors to Facebook Messenger.

## 7. Technical Architecture

**Frontend**

- React, JavaScript, Vite, React Router, HTML, and CSS.
- GSAP and `@gsap/react` for animation.
- ESLint with React Hooks and React Refresh configurations.

**Backend**

- Node.js and Express 5.
- PostgreSQL accessed with `pg` and traditional SQL; no ORM is used.
- Argon2id password hashing.
- Cookie-based sessions: random session tokens are sent in HTTP-only cookies; SHA-256 token hashes are stored in PostgreSQL.
- CORS allows the configured frontend origin with credentials. Sessions have a configurable lifetime; production cookies are marked Secure.
- Authentication routes are rate-limited. Health endpoints report API and database availability.

**Backend layout**

```text
server/
  sql/                 PostgreSQL schema
  src/
    app.js             Express app, API routes, health checks
    server.js          Environment loading, listener, graceful shutdown
    controllers/       Authentication and accommodation handlers
    db/                PostgreSQL connection pool
    middleware/        Session authentication and admin role checks
    models/            SQL queries for users, sessions, and accommodations
    routes/            Authentication and accommodation routes
    scripts/           First-admin bootstrap script
    services/          Authentication helpers and cookie/session settings
```

PostgreSQL connection configuration is provided through `server/.env`. The server loads environment variables before starting; the admin script also loads dotenv when run directly through its npm command. `FRONTEND_ORIGIN` controls the credentialed CORS origin, and `SESSION_TTL_HOURS` configures session duration.

## 8. Brand and Design Direction

The website should communicate a peaceful, natural, welcoming, and comfortable campsite experience. Keep the interface modern, clean, easy to navigate, and mobile responsive. Make accommodation pricing and guest capacities easy to understand. Use real property images and approved brand assets; do not fabricate reviews, photographs, or business claims. Keep animations subtle and purposeful, and preserve the established visual design when updating functionality.

Existing important assets:

- `src/assets/images/logo.png`
- `src/assets/images/campjhomes-logo.png`
- `public/herobg.jpg`

## 9. Product Rules for AI Agents

1. Treat this document and the application source as primary references.
2. Never invent business information, prices, capacities, or booking policies.
3. Clearly distinguish implemented from planned features.
4. Keep business data in the appropriate data files.
5. Preserve existing functionality and design direction.
6. Do not introduce booking or payment behavior without an agreed plan.
7. Ask for clarification when important business information is missing.

## 10. Current Development Status

**Stage:** Accommodation and day-tour catalog management; booking workflows remain planned.

The public website, login interface, Express authentication API, PostgreSQL user/session persistence, protected admin access, dashboard interface, system health checks, accommodation management CRUD, and editing for the two day-tour options are implemented. Accommodation records start empty and active entries feed the public catalog. Day-tour records are initialized by the day-tour migration and can be edited in the dashboard. Reservation workflows, availability, persistent inquiries, and payment processing are not implemented. No online booking or payment should be represented as available.

Update this document when confirmed business information, application behavior, or technical architecture changes.
