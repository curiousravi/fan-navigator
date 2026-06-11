export interface Match {
  id: string;
  team1: string;       team1_code: string;   // ISO 3166-1 alpha-2, e.g. "CA"
  team2: string;       team2_code: string;
  date: string;        // ISO 8601 date "YYYY-MM-DD"
  kickoff_et: string;  // display string "3:00 PM ET"
  venue: string;
  venue_address: string;
  venue_lat: number;   venue_lng: number;
  group?: string;      // "Group F" — omit for knockout rounds
  match_type: 'group' | 'round_of_32';
}

export interface FanFestActivity {
  id: string;
  name: string;
  category: 'music' | 'food' | 'skills' | 'viewing' | 'culture' | 'family';
  description: string;
  schedule: string;       // "Daily 12 PM – 10 PM"
  location_name: string;
  lat: number; lng: number;
  is_free: boolean;
  tags: string[];
}

export interface FanFestVenue {
  name: string;
  address: string;
  lat: number; lng: number;
  open_date: string;   // ISO 8601
  close_date: string;
  daily_hours: string;
  transit_tips: string[];
}

export interface CuratedPlace {
  id: string;
  name: string;
  category: 'restaurant' | 'bar' | 'transit' | 'attraction' | 'pharmacy' | 'accommodation';
  address: string;
  lat: number; lng: number;
  distance_label: string; // "~800m · 10 min walk"
  tags: string[];         // ['halal', 'sports-bar', 'outdoor-patio', 'family-friendly']
  tip?: string;           // one insider sentence
  timing?: string;        // "Best for: pre-match" or "Open 24h"
  maps_url?: string;      // direct link to the place's Google Maps listing
}

export interface PlanItem {
  id: string;           // uuid — generate with crypto.randomUUID()
  type: 'match' | 'fanfest' | 'place';
  ref_id: string;       // match.id, activity.id, or place.id
  name: string;
  time_start: string;   // "HH:mm"
  duration_min: number;
  lat: number; lng: number;
  notes?: string;
}
