# Charis Looks — Salon Website Template

A fast, mobile-first website for independent hair, beauty and bridal salons, with a built-in appointment booking flow that sends requests straight to the salon's WhatsApp.

The live demo is styled as **Aurelia Salon & Studio**, a *fictional* boutique salon in Indiranagar, Bengaluru. Every business detail lives in one config file, so the same codebase can be turned into a real salon's site by editing data rather than components.

> **Demo notice:** the salon, prices, team, reviews and address in this repository are fictional. While `demoMode` is on, the site shows a "Demo project — fictional salon" badge and asks search engines not to index it.

<!-- Add a screenshot here once deployed, e.g. ![Home page](docs/screenshot-home.png) -->

---

## Why this project exists

Most small salons in India run their business through Instagram DMs, phone calls and WhatsApp. They often have no website, or a slow page that only shows a price list. That causes the same problems again and again:

- **Clients can't see prices, durations or availability** without messaging and waiting for a reply.
- **Booking requests arrive incomplete** ("Are you free Saturday?"), so staff spend time going back and forth.
- **Opening hours and policies** (deposits, cancellations, patch tests) get asked about repeatedly.
- **Booking platforms charge commissions** and take the client relationship away from the salon.
- **Salons are hard to find on Google** without proper local-business data.

Charis Looks solves this without a backend or a paid booking tool. Clients browse services with clear prices, pick a date and time that fits the salon's real hours, and send one complete, formatted request on WhatsApp. The salon still confirms every booking personally, using the app it already uses all day.

## Features

**For clients**
- Service menu of 28 services across 6 categories (Hair, Skin, Nails, Makeup & Bridal, Lashes & Brows, Men's Grooming), with prices, "from" pricing and durations
- 3-step booking: choose services → pick a date and time slot → enter details
  - Running total of price and duration
  - Calendar disables past dates and closed days
  - Time slots fit inside opening hours based on the total service duration
  - Phone and email validation, plus a required policy agreement
- "Book" buttons anywhere on the page pre-select that service in the booking form
- Live "Open now / Closed — opens …" status from the configured hours
- Before/after image slider, gallery, team, offers, testimonials, FAQ, hours and location
- Floating WhatsApp and call buttons on mobile

**For the salon / developer**
- **One source of truth:** all business details are in `data/siteConfig.js`, and services, team, gallery, offers, FAQ and reviews each have their own file in `data/`
- **Swappable booking channel:** WhatsApp, email, phone or an external booking URL, set with one config value
- **Backend-ready:** the whole UI calls a single `submitBooking()` function in `lib/booking.js`, so connecting a real API later needs no UI changes
- **Local SEO:** Open Graph and Twitter metadata, `HairSalon` JSON-LD structured data (address, opening hours, service catalogue), `robots` and `sitemap` routes
- **Accessibility:** skip link, labelled form fields, `aria` states and keyboard-friendly controls, plus a script that checks hero text contrast against WCAG
- **Performance:** Next.js image optimisation (AVIF/WebP), locally served compressed photos (no hot-linking) and an image budget script

## Tech stack

| Layer | Tool |
|---|---|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| UI | React 18 (JavaScript / JSX, no TypeScript) |
| Styling | Tailwind CSS 3 |
| Fonts | Inter and Playfair Display via `next/font` |
| Image tooling | `sharp` (dev scripts only) |
| Linting | ESLint with `next/core-web-vitals` |

There is no database and no environment variables are required.

## Getting started

### Prerequisites

- **Node.js 18.17 or newer** (Node 20 LTS recommended). Check with `node -v`.
- **npm** (comes with Node)
- **Git**

### 1. Clone the repository

```bash
git clone https://github.com/het-visariya/charis-looks.git
cd charis-looks
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Changes to files in `app/`, `components/` and `data/` reload automatically.

### 4. Build for production (optional)

```bash
npm run build
npm start
```

This creates an optimised build and serves it at [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm run images:optimize` | Resizes and recompresses photos in `public/images` (add `-- --check` to only report) |
| `npm run images:verify` | Checks images are unique, referenced paths exist, no remote image URLs are used, and hero text contrast passes |

## Make it your own salon

Almost everything is edited in the `data/` folder. You should not need to touch components.

1. **Business details:** open `data/siteConfig.js` and set the name, tagline, address, phone (`phone` and `phoneHref`), WhatsApp number (country code + number, digits only), email, opening hours, socials and production URL.
2. **Booking channel:** in `siteConfig.booking`, set `method` to `"whatsapp"`, `"email"`, `"phone"` or `"external"` (with `externalUrl`). You can also set the deposit and cancellation policy text, the slot step and how many months ahead clients can book.
3. **Content:** edit `data/services.js`, `team.js`, `gallery.js`, `offers.js`, `faq.js` and `testimonials.js`.
4. **Images:** replace files in `public/images/`, then run `npm run images:optimize` and `npm run images:verify`. Update `public/images/CREDITS.md`.
5. **Brand colours and fonts:** `tailwind.config.js` and `app/layout.jsx`.
6. **Go live:** set `demoMode: false` in `siteConfig.js`. This removes the demo badge and allows search engines to index the site.

## How booking works

```
Client picks services ─► picks date and slot ─► enters details ─► "Confirm booking"
                                                                          │
                                                   submitBooking()  (lib/booking.js)
                                                                          │
                     ┌────────────────────┬───────────────────────┬───────┴───────────┐
                  WhatsApp              Email                  Phone              External URL
          (wa.me link with a      (mailto with the        (tel: link)          (your booking tool)
           pre-filled message)     same message)
```

Nothing is stored on a server. The salon receives a complete request (services, date, time, name, phone, notes) and confirms it manually. To add a real backend later, replace the body of `submitBooking()` with a `fetch()` to your API.

## Project structure

```
charis-looks/
├── app/                  # Next.js App Router: layout, page, robots, sitemap, icon
├── components/           # Page sections (Hero, Booking, ServiceMenu, ...)
│   ├── sections/         # Offers, Team, FAQ, Hours & Location
│   └── ui/               # Small reusable pieces (Icon, OpenStatus, StarRating, ...)
├── data/                 # All content: siteConfig, services, team, gallery, offers, faq, testimonials
├── lib/                  # booking.js (submission and validation), hours.js, format.js
├── public/images/        # Locally hosted, optimised photos and CREDITS.md
└── scripts/              # Image optimisation and verification scripts
```

## Deployment

The easiest option is [Vercel](https://vercel.com/):

1. Push the repository to GitHub.
2. Import it on Vercel. The Next.js settings are detected automatically.
3. Deploy. No environment variables are needed.

Any host that supports Next.js 14 (Netlify, Render, a Node server running `npm run build && npm start`) will also work. Remember to update `url` in `siteConfig.js` to your real domain.

## Roadmap

- [ ] Connect the newsletter form to a provider. It currently validates the email and shows a success message but does not store anything.
- [ ] Optional backend for bookings (database, admin view, confirmation messages)
- [ ] Real-time slot availability per stylist
- [ ] Google Maps embed and coordinates for the location section
- [ ] Online deposit payments for bridal bookings
- [ ] Multi-language support (for example Hindi and Kannada)

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you would like to change. Run `npm run lint` before submitting.

## Credits

- Photographs are from [Pexels](https://www.pexels.com/) under the Pexels License. Photographers are listed in [`public/images/CREDITS.md`](public/images/CREDITS.md).
- Built with Next.js, React and Tailwind CSS.

## License

<!-- Choose a license (for example MIT), add a LICENSE file, and update this section. -->
No license has been chosen yet. Until one is added, all rights are reserved by the author.

## Author

**Het Visariya**: [GitHub](https://github.com/het-visariya)
