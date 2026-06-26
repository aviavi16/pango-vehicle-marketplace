# Pango Vehicle Marketplace

**Site:** https://aviavi16.github.io/pango-vehicle-marketplace/

## Screenshots

### Screenshot

<p>
  <img src="./docs/screenshots/demo-flow.png" alt="Demo Flow" width="180" />
  <img src="./docs/screenshots/valuation.png" alt="Vehicle Valuation" width="180" />
  <img src="./docs/screenshots/market.png" alt="Marketplace" width="180" />
</p>

Static hackathon proof of concept for a new Pango tab that lets a user inspect a vehicle valuation, publish a car for sale, and browse a marketplace.

## Why It Fits Pango

- Feels like a new tab inside the app
- Uses the same RTL, card-based visual language as the reference screens
- Keeps the journey short: valuation, publish, browse, contact
- No backend, no auth, no database, and no paid APIs

## What’s in the App

- `My vehicles` screen with a saved vehicle and vehicle data
- `Vehicle valuation` screen with an estimated value of `₪58,200`
- Listing creation flow with prefilled details and `localStorage` persistence
- `Marketplace` screen with 8 demo cars, search, and filters
- Listing details screen with a Pango valuation comparison and mock contact flow
- `Demo Flow` screen for a 2-3 minute presentation

## Tech Stack

- Vite
- React
- TypeScript
- Vitest

## Local Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tests

```bash
npm run test
```

## GitHub Pages Deployment

This project is configured for static deployment through GitHub Actions.

- Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
- Vite base path: [`vite.config.ts`](vite.config.ts) is set to `/pango-vehicle-marketplace/`
- If the repository name changes, update the Vite `base` path too

Deployment steps:

1. Push to `main`
2. Enable GitHub Pages in the repository settings if it is not already enabled
3. Let the GitHub Actions workflow build and deploy the site

## Future Integration Points

- Real vehicle data
- Real valuation service
- Real image upload
- User identity
- Seller contact handling
- Analytics
- Legal and compliance checks

## Recommended Demo Flow

1. `My vehicles`
2. `Vehicle valuation`
3. `Publish my car`
4. `Marketplace`
5. Open a listing
6. `Contact seller`

## Notes

- Demo listings live in [`src/data/mockData.ts`](src/data/mockData.ts)
- New listings persist only in browser `localStorage`
- Navigation uses hash routing so the app works well on GitHub Pages
