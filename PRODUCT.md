# Camp J Homes — Product Documentation

## 1. Product Overview

**Product Name:** Camp J Homes  
**Platform:** Web application  
**Business Location:** Malaybalay City, Bukidnon, Philippines  
**Project Type:** Accommodation showcase and booking-system prototype

Camp J Homes is a campsite and accommodation business that offers overnight stays, family packages, tent camping, and day-tour experiences.

The website is being developed to help visitors explore the property, compare accommodation options, understand pricing, and eventually make reservations online.

## 2. Product Goal

The main goal is to make it easier for potential guests to discover Camp J Homes and inquire about their preferred accommodation or visit.

The long-term direction is to develop an online booking system that allows guests to:

- Browse available accommodations.
- Compare prices and guest capacities.
- Select their preferred dates.
- Submit booking requests.
- Receive booking confirmations and updates.

These booking capabilities are planned and should not be treated as implemented features until the backend is connected.

## 3. Target Users

**Families and Groups**

People looking for private accommodations or family packages for overnight stays.

**Tent Campers**

Visitors who prefer bringing their own tents and experiencing an outdoor stay.

**Day Visitors**

People interested in visiting the property without staying overnight.

**Potential Guests**

Visitors who want to check accommodation options, prices, location, and booking information before contacting the business.

## 4. Accommodation and Pricing Information

The following prices are currently represented in the project's data files.

| Accommodation       |            Price | Capacity / Additional Charge |
| ------------------- | ---------------: | ---------------------------- |
| Bring Your Own Tent |   ₱300 base rate | + ₱50 per person             |
| Cabin               | ₱1,800 per night | 4–6 guests                   |
| House               |   ₱800 per night | 2–3 guests                   |
| Family Package      | ₱3,500 per night | 12 guests                    |
| Family Package      | ₱4,500 per night | 20 guests                    |

Both family packages have an additional charge of ₱200 per guest beyond their stated capacity.

### Pricing Notes

- Do not assume the tent base rate is per night or per person. Its exact pricing basis still needs business confirmation.
- Do not invent additional charges, discounts, deposits, or payment policies.
- Preserve the prices stored in `src/data/accommodations.js` unless updated business information is provided.
- Display guest capacities and additional-person charges clearly.

## 5. Day-Tour Options

| Option       | Price | Duration   |
| ------------ | ----: | ---------- |
| Day Tour     |  ₱100 | Whole day  |
| Picture Only |   ₱50 | 30 minutes |

The data is maintained in `src/data/dayTourOptions.js`.

## 6. Current Website Features

The current application includes:

- Home and hero section.
- Navigation bar.
- About section.
- Accommodation listings.
- Day-tour options.
- Gallery section.
- Frequently Asked Questions section.
- Contact section with an inquiry form.
- Footer.
- Preview-only login page.

### Important Current Limitations

The following functionality is not yet implemented:

- Real user authentication.
- Database integration.
- Online booking submission.
- Date selection and availability checking.
- Reservation management.
- Payment processing.
- Persistent inquiry storage.
- Actual message delivery from the contact form.

The contact form currently displays a local success/preview state only. It does not send or save messages.

The login page is a frontend preview and must not be treated as a working authentication system.

Until a booking backend is implemented, visitors should be directed to the official Camp J Homes Facebook Messenger channel for actual booking inquiries and confirmation.

## 7. Technical Stack

**Frontend**

- React
- JavaScript
- Vite
- React Router
- HTML and CSS

**Animation**

- GSAP
- @gsap/react

**Development Tools**

- Node.js
- npm
- ESLint
- Playwright

No production backend or database has been established in the current application.

## 8. Project Structure

```text
src/
├── components/    # Reusable website sections and UI components
├── data/          # Accommodation, day-tour, and gallery data
├── pages/         # Application pages
├── services/      # Service-layer code
├── styles/        # Component and page stylesheets
├── App.jsx        # Application routes
└── main.jsx       # Application entry point

public/             # Public assets
PRODUCT.md          # Product documentation
AGENTS.md           # AI agent instructions
README.md           # Developer documentation
```

## 9. Brand and Design Direction

The website should communicate a peaceful, natural, welcoming, and comfortable campsite experience.

Design decisions should be grounded in the actual Camp J Homes identity and available assets.

Guidelines:

- Keep the interface modern, clean, and easy to navigate.
- Prioritize mobile responsiveness.
- Make accommodation pricing and guest capacities easy to understand.
- Use real property images and approved brand assets.
- Avoid fabricated reviews, property photographs, and business claims.
- Keep animations subtle and purposeful.
- Maintain visual consistency throughout the website.

Existing important assets:

- `src/assets/images/logo.png`
- `src/assets/images/campjhomes-logo.png`
- `public/herobg.jpg`

## 10. Product Rules for AI Agents

When working on this project:

1. Treat this document and the actual application source code as the primary references.
2. Never invent business information, prices, capacities, or booking policies.
3. Do not describe planned features as completed features.
4. Keep business data separate from presentation components where appropriate.
5. Preserve existing functionality when making changes.
6. Do not introduce a backend, database, or authentication system without an agreed implementation plan.
7. Check mobile responsiveness when modifying the interface.
8. Ask for clarification when important business information is missing.

## 11. Current Development Status

**Stage:** Frontend development and project foundation.

The website currently provides a public-facing showcase of Camp J Homes and its accommodation and day-tour options.

The next major development direction is to establish the booking-system requirements and gradually connect the frontend to a backend and database.

This document should be updated whenever confirmed business information, application functionality, or technical architecture changes.
