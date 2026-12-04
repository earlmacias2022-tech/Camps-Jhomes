# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Families and friend groups planning overnight cabin or house stays in Malaybalay City, Bukidnon, along with day-tour visitors and tent campers comparing group capacities and rates before booking.

## Product Purpose

Let visitors browse Camp J Homes accommodations and day-tour options and complete an online booking with dates and reservation details. Currently the codebase presents the showcase, rates, and a preview-only inquiry form while bookings route through Facebook Messenger until reservation backend logic is connected.

## Positioning

Pine-sheltered overnight stays and day visits in Malaybalay City, Bukidnon with transparent per-group rates spanning solo/small-group tent camping (`₱300` base), private houses (`₱800`/night) and cabins (`₱1,800`/night), 12- and 20-guest family packages (`₱3,500`–`₱4,500`/night), and day tours (`₱50`–`₱100`).

## Operating Context

Visitors compare accommodation capacities, extra-person fees, and day-visit options on phone or desktop, then choose dates and submit a reservation or inquiry.

## Capabilities and Constraints

- Preserve confirmed rates and capacities:
  - Bring Your Own Tent: `₱300` base rate, `+ ₱50 per person`
  - Cabin: `₱1,800` per night, `4–6 guests`
  - House: `₱800` per night, `2–3 guests`
  - Family Package (12 guests): `₱3,500` per night, `+ ₱200 per additional guest`
  - Family Package (20 guests): `₱4,500` per night, `+ ₱200 per additional guest`
  - Day Tour: `₱100` (whole day)
  - Picture Only: `₱50` (30 minutes)
- Current app state: Single-page React + Vite showcase (`src/pages/Home.jsx`) with a non-persisted demo inquiry form; full date selection, availability checks, and booking persistence are not yet implemented.
- Do not invent fake availability, unverified reviews, or fabricated property photographs.

## Brand Commitments

- Name: Camp J Homes (`CampJHomes` in the wordmark).
- Location: Malaybalay City, Bukidnon, Philippines.
- Preserve existing brand assets: `src/assets/images/logo.png`, `src/assets/images/campjhomes-logo.png`, and `public/herobg.jpg`.

## Evidence on Hand

- Confirmed pricing, capacity, and FAQ copy in `src/data/accommodations.js`, `src/data/dayTourOptions.js`, and `src/components/FAQSection.jsx`.
- Official logo files and twilight pine-forest A-frame cabin photograph (`public/herobg.jpg`).
- Missing assets: Individual accommodation photos (`image: null`) and gallery photos (`src/data/galleryItems.js`) are not yet provided.

## Product Principles

- Keep overnight rates, guest limits, and extra-guest charges clear at a glance across all group sizes.
- Design booking and date selection flows to work cleanly for families planning from mobile phones.
- Ground every visual and copy decision in Camp J Homes' actual Malaybalay pine grounds and real assets.
