import type { FanFestVenue, FanFestActivity } from '../types';

export const FAN_FEST_VENUE: FanFestVenue = {
  name: 'FIFA Fan Fest — Fort York & The Bentway',
  address: '250 Fort York Blvd, Toronto, ON M5V 3K9',
  lat: 43.6393, lng: -79.4028,
  open_date: '2026-06-11', close_date: '2026-07-19',
  daily_hours: '12:00 PM – 11:00 PM',
  transit_tips: [
    'Bathurst Street bus (511) southbound to Fort York Blvd',
    'Streetcar 509 Harbourfront to Exhibition Loop, then 10 min walk north',
    '20 min walk west from Union Station along the waterfront trail',
  ],
};

export const FAN_FEST_ACTIVITIES: FanFestActivity[] = [
  {
    id: 'ff-1', name: 'FIFA World Cup Trophy Tour', category: 'culture', is_free: true,
    description: 'Get your photo with the real FIFA World Cup Trophy.',
    schedule: 'Daily 12 PM – 8 PM', location_name: 'Main Pavilion',
    lat: 43.6393, lng: -79.4028,
    tags: ['photo', 'iconic', 'bucket-list'],
  },
  {
    id: 'ff-2', name: 'Live Concert Stage', category: 'music', is_free: true,
    description: 'International and Canadian artists perform nightly at the main stage.',
    schedule: 'Daily 6 PM – 10 PM', location_name: 'Fort York Main Stage',
    lat: 43.6394, lng: -79.4027,
    tags: ['music', 'evening', 'atmosphere'],
  },
  {
    id: 'ff-3', name: 'FIFA Skills Challenge Zone', category: 'skills', is_free: true,
    description: 'Test your penalty kicks, freestyle, and speed in official FIFA challenges.',
    schedule: 'Daily 12 PM – 9 PM', location_name: 'South Pitch',
    lat: 43.6390, lng: -79.4032,
    tags: ['interactive', 'football', 'kids-friendly'],
  },
  {
    id: 'ff-4', name: 'Giant Screen Match Viewing', category: 'viewing', is_free: true,
    description: 'Watch all World Cup matches live on the big screen with thousands of fans.',
    schedule: 'Match days only — see schedule', location_name: 'Viewing Bowl',
    lat: 43.6392, lng: -79.4030,
    tags: ['matches', 'atmosphere', 'big-screen'],
  },
  {
    id: 'ff-5', name: 'Global Food Market', category: 'food', is_free: false,
    description: 'Street food representing all 48 World Cup nations — halal, vegan, and local options.',
    schedule: 'Daily 11 AM – 11 PM', location_name: 'Bentway Food Court',
    lat: 43.6391, lng: -79.4029,
    tags: ['food', 'halal', 'vegan', 'multicultural', 'paid'],
  },
  {
    id: 'ff-6', name: 'Family Fan Village', category: 'family', is_free: true,
    description: 'Face painting, FIFA history exhibits, and a dedicated kids viewing area.',
    schedule: 'Daily 11 AM – 8 PM', location_name: 'East Family Zone',
    lat: 43.6395, lng: -79.4025,
    tags: ['family', 'kids', 'accessible'],
  },
];
