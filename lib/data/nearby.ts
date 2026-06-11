import type { CuratedPlace } from '../types';

// TODO Phase 2: Replace curated data with live Google Places API Nearby Search

export const NEARBY_BY_VENUE: Record<string, CuratedPlace[]> = {
  'toronto-stadium': [

    // ── Transit ────────────────────────────────────────────────────────────────
    {
      id: 'np-transit-1', name: 'Exhibition GO Station',
      category: 'transit',
      address: 'Lakeshore Blvd W & Strachan Ave, Toronto',
      lat: 43.6328, lng: -79.4156,
      distance_label: '~350m · 4 min walk',
      tags: ['GO Train', 'Lakeshore West line'],
      tip: 'Trains run every 15 min on match days. Buy a Presto card at the station.',
      timing: 'Last train varies — check gotransit.com',
    },
    {
      id: 'np-transit-2', name: '509 Harbourfront Streetcar',
      category: 'transit',
      address: 'Exhibition Loop, Lakeshore Blvd W',
      lat: 43.6322, lng: -79.4185,
      distance_label: '~150m · 2 min walk',
      tags: ['TTC', 'streetcar', 'downtown'],
      tip: 'Runs directly to Union Station in 20 min. Pay with Presto or credit card.',
      timing: 'Runs until ~1:30 AM on weekdays',
    },

    // ── Bars & pre-match spots ─────────────────────────────────────────────────
    {
      id: 'np-bar-1', name: 'The Brazen Head Irish Pub',
      category: 'bar',
      address: '165 East Liberty St, Liberty Village',
      lat: 43.6380, lng: -79.4178,
      distance_label: '~1.1km · 14 min walk',
      tags: ['sports-bar', 'multiple-screens', 'beer', 'patio'],
      tip: 'Arrive 90 min before kickoff to guarantee a table. Huge screens on every wall.',
      timing: 'Best for: pre-match and post-match',
      maps_url: 'https://maps.google.com/maps?q=The+Brazen+Head+Irish+Pub+Toronto',
    },
    {
      id: 'np-bar-2', name: 'Liberty Village (bars district)',
      category: 'bar',
      address: 'East Liberty St, Toronto, ON M6K 3R1',
      lat: 43.6388, lng: -79.4192,
      distance_label: '~900m · 12 min walk',
      tags: ['sports-bars', 'multiple-venues', 'lively', 'patio'],
      tip: '10+ bars and restaurants in one walkable strip. The best pre-match atmosphere near the stadium.',
      timing: 'Gets packed 2 hours before kickoff',
    },

    // ── Restaurants ───────────────────────────────────────────────────────────
    {
      id: 'np-rest-1', name: 'The Lakeview Restaurant',
      category: 'restaurant',
      address: '1132 Dundas St W, Toronto',
      lat: 43.6483, lng: -79.4255,
      distance_label: '~2km · 25 min walk / 8 min TTC',
      tags: ['diner', 'all-day-breakfast', 'budget-friendly'],
      tip: 'Classic Toronto diner open very late. Great for a post-match meal at any hour.',
      timing: 'Open until 4 AM on weekends',
    },
    {
      id: 'np-rest-2', name: 'Osmow\'s Shawarma',
      category: 'restaurant',
      address: '900 King St W, Toronto',
      lat: 43.6417, lng: -79.4132,
      distance_label: '~1.4km · 17 min walk',
      tags: ['halal', 'shawarma', 'affordable', 'fast'],
      tip: 'Halal-certified, cash-friendly, massive portions. Popular with fans from Arabic-speaking countries.',
      timing: 'Open until midnight most days',
    },
    {
      id: 'np-rest-3', name: 'The Ricoh (Budweiser Stage food)  ',
      category: 'restaurant',
      address: 'Exhibition Place, Toronto',
      lat: 43.6341, lng: -79.4157,
      distance_label: '~500m · 6 min walk',
      tags: ['concession', 'quick', 'on-site'],
      tip: 'Food concessions inside Exhibition Place grounds open on match days.',
      timing: 'Match days only',
    },

    // ── Attractions nearby ─────────────────────────────────────────────────────
    {
      id: 'np-attr-1', name: 'CN Tower',
      category: 'attraction',
      address: '290 Bremner Blvd, Toronto, ON M5V 3L9',
      lat: 43.6426, lng: -79.3871,
      distance_label: '~2.5km · 12 min by streetcar',
      tags: ['landmark', 'views', 'iconic', 'photo'],
      tip: 'Buy tickets online to skip the queue. Go at dusk for the best city + lake view.',
      timing: 'Open daily 9 AM – 10:30 PM',
      maps_url: 'https://maps.google.com/maps?q=CN+Tower+Toronto',
    },
    {
      id: 'np-attr-2', name: 'Ripley\'s Aquarium of Canada',
      category: 'attraction',
      address: '288 Bremner Blvd, Toronto, ON M5V 3L9',
      lat: 43.6424, lng: -79.3865,
      distance_label: '~2.5km · 12 min by streetcar',
      tags: ['family', 'indoor', 'air-conditioned', 'kids'],
      tip: 'Great option for the morning of a night match. Right beside CN Tower.',
      timing: 'Open daily 9 AM – 11 PM',
    },

    // ── Pharmacy / essentials ──────────────────────────────────────────────────
    {
      id: 'np-pharmacy-1', name: 'Shoppers Drug Mart',
      category: 'pharmacy',
      address: '900 King St W, Toronto, ON M5V 1P2',
      lat: 43.6417, lng: -79.4131,
      distance_label: '~1.4km · 17 min walk',
      tags: ['pharmacy', 'sunscreen', 'snacks', 'ATM'],
      tip: 'Stock up on sunscreen, water, and snacks before the match. Has an ATM inside.',
      timing: 'Open 8 AM – 10 PM',
    },
  ],
};

// Fan Fest uses the same nearby places list for the Fort York area
export const NEARBY_FANFEST: CuratedPlace[] = [
  {
    id: 'ff-near-1', name: 'Stackt Market',
    category: 'attraction',
    address: '28 Bathurst St, Toronto, ON M5V 0C3',
    lat: 43.6425, lng: -79.4018,
    distance_label: '~800m · 10 min walk',
    tags: ['food', 'local-vendors', 'outdoor', 'unique'],
    tip: 'Container-market with indie food stalls and shops. Great post-Fan Fest stop.',
    timing: 'Open Wed–Sun 12 PM – 9 PM',
  },
  {
    id: 'ff-near-2', name: 'Bathurst Street Bus (511)',
    category: 'transit',
    address: 'Bathurst St & Fort York Blvd',
    lat: 43.6393, lng: -79.4012,
    distance_label: '~300m · 4 min walk',
    tags: ['TTC', 'bus', 'north-south'],
    tip: 'Takes you north to Bloor Street and the subway network in about 15 minutes.',
    timing: 'Runs daily until 1:30 AM',
  },
];
