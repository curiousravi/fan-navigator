# Fan Navigator — FIFA World Cup 2026 Toronto

Fan Navigator is a Progressive Web App (PWA) built specifically to help visiting football fans attending the FIFA World Cup 2026 matches in Toronto. It allows users to discover matches, find Fan Fest activities, explore hand-picked nearby places for dining and transit, and build a personal offline-ready visit itinerary, complete with one-tap deep links for native Maps navigation.

## Phase 1 Scope

This version (Phase 1) is designed to be highly reliable, fast, and fully offline capable without relying on external APIs. It contains **no API keys**, uses strictly bundled static data for all matches and places, and delegates all turn-by-turn navigation directly to the device's native mapping application (Apple Maps for iOS, Google Maps for Android and desktop) via deep-links.

## Local Development

Getting started locally is straightforward as no environment variables are needed for Phase 1:

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)

*Note: The `.env.local` file is deliberately omitted for Phase 1.*

## Deployment to Cloudflare Pages

This application is configured for a zero-configuration deployment to Cloudflare Pages:

- **Framework Preset**: Next.js
- **Build command**: `npm run build`
- **Output directory**: `.next`
- **Environment variables**: None required for Phase 1

Simply connect this repository to Cloudflare Pages and deploy.

## Updating Match Data

All match data is static. To update or add matches (such as knockout stage teams), edit the array in `lib/data/matches.ts`. No other code changes are necessary; the schedule and match pages will automatically reflect the new data.

## Updating Nearby Places

Curated nearby places (restaurants, transit, bars) are stored statically. Edit `lib/data/nearby.ts` to add or remove places. Ensure any new entries conform to the `CuratedPlace` interface defined in `lib/types.ts`.

## Phase 2 Roadmap

Future development in Phase 2 will introduce dynamic and live data via several external APIs:

- `// TODO Phase 2: Replace curated data with live Google Places API Nearby Search`
  - Unlocks real-time place discovery and live opening hours instead of hand-curated static lists.
- `// TODO Phase 2: Add embedded Google Map tile using @googlemaps/js-api-loader`
  - Unlocks inline map previews on venue and activity cards directly within the app.
- `// TODO Phase 2: Show live transit disruptions from TTC API`
  - Unlocks real-time warnings on the Match Detail page to help fans avoid delayed subway or streetcar lines.
- `// TODO Phase 2: Replace static FAN_FEST_ACTIVITIES with live CMS fetch`
  - Unlocks the ability for administrators to add, change, or cancel daily Fan Fest events without a code deployment.
- `// TODO Phase 2: Add AI Itinerary Builder — POST to /api/itinerary with Claude API`
  - Unlocks automatic schedule generation on the "My Plan" page based on a user's match tickets and interests.
- `// TODO Phase 2: Add multi-language support — i18next with EN/FR/ES/AR/DE/PT`
  - Unlocks the app for a global audience in their native language.
