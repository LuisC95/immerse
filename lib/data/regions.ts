export type Region = {
  id: string
  name: string
  country: string
  flag: string
  x: number  // % from left on the map grid
  y: number  // % from top on the map grid
}

export const WORLD_REGIONS: Region[] = [
  { id: 'us', name: 'American',      country: 'USA',         flag: '🇺🇸', x: 18, y: 48 },
  { id: 'uk', name: 'British',       country: 'UK',          flag: '🇬🇧', x: 44, y: 28 },
  { id: 'au', name: 'Australian',    country: 'Australia',   flag: '🇦🇺', x: 80, y: 70 },
  { id: 'ca', name: 'Canadian',      country: 'Canada',      flag: '🇨🇦', x: 22, y: 26 },
  { id: 'ie', name: 'Irish',         country: 'Ireland',     flag: '🇮🇪', x: 38, y: 31 },
  { id: 'za', name: 'South African', country: 'S. Africa',   flag: '🇿🇦', x: 52, y: 72 },
  { id: 'in', name: 'Indian',        country: 'India',       flag: '🇮🇳', x: 68, y: 50 },
  { id: 'sg', name: 'Singaporean',   country: 'Singapore',   flag: '🇸🇬', x: 76, y: 58 },
]

export const MAP_CONNECTIONS = [
  ['us', 'uk'],
  ['us', 'ca'],
  ['uk', 'ie'],
  ['au', 'sg'],
]

export const COUNTRY_TO_REGION: Record<string, string> = {
  'USA':        'us',
  'UK':         'uk',
  'Australia':  'au',
  'Canada':     'ca',
  'Ireland':    'ie',
  'S. Africa':  'za',
  'India':      'in',
  'Singapore':  'sg',
}
