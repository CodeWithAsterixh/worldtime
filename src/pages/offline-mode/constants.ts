import { CachedCountry } from "./types";

/**
 * Initial offline status mock data.
 */
export const INITIAL_OFFLINE_STATUS = {
  isOffline: !navigator.onLine,
  lastOnline: new Date(Date.now() - 1800000), // 30 minutes ago
  connectionAttempts: 3,
  isRetrying: false,
};

/**
 * Initial cache info mock data.
 */
export const INITIAL_CACHE_INFO = {
  totalCountries: 195,
  lastCacheUpdate: new Date(Date.now() - 3600000), // 1 hour ago
  cacheSize: "2.4 MB",
  isExpired: false,
};

/**
 * List of countries available in the offline cache.
 */
export const MOCK_CACHED_COUNTRIES: CachedCountry[] = [
  {
    id: "1",
    name: "United States",
    flag: "🇺🇸",
    timezone: "America/New_York",
    utcOffset: "UTC-5",
    currentTime: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    lastUpdated: new Date(Date.now() - 3600000),
    regions: [
      {
        id: "1-1",
        name: "Eastern Time",
        timezone: "America/New_York",
        utcOffset: "UTC-5",
        currentTime: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "1-2",
        name: "Pacific Time",
        timezone: "America/Los_Angeles",
        utcOffset: "UTC-8",
        currentTime: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: "2",
    name: "United Kingdom",
    flag: "🇬🇧",
    timezone: "Europe/London",
    utcOffset: "UTC+0",
    currentTime: new Date().toISOString(),
    lastUpdated: new Date(Date.now() - 3600000),
  },
  {
    id: "3",
    name: "Japan",
    flag: "🇯🇵",
    timezone: "Asia/Tokyo",
    utcOffset: "UTC+9",
    currentTime: new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString(),
    lastUpdated: new Date(Date.now() - 3600000),
  },
  {
    id: "4",
    name: "Australia",
    flag: "🇦🇺",
    timezone: "Australia/Sydney",
    utcOffset: "UTC+11",
    currentTime: new Date(Date.now() + 11 * 60 * 60 * 1000).toISOString(),
    lastUpdated: new Date(Date.now() - 3600000),
    regions: [
      {
        id: "4-1",
        name: "Sydney",
        timezone: "Australia/Sydney",
        utcOffset: "UTC+11",
        currentTime: new Date(Date.now() + 11 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "4-2",
        name: "Perth",
        timezone: "Australia/Perth",
        utcOffset: "UTC+8",
        currentTime: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
];

/**
 * Mock geolocation data for the offline page.
 */
export const MOCK_GEOLOCATION_DATA = {
  isAvailable: true,
  latitude: 51.5074,
  longitude: -0.1278,
  accuracy: 15,
  timestamp: new Date(),
  lastCity: "London",
  lastCountry: "United Kingdom",
};

/**
 * Mock search results for the offline page.
 */
export const MOCK_OFFLINE_SEARCH_RESULTS = [
  {
    id: "1",
    name: "New York",
    country: "United States",
    timezone: "America/New_York",
    flag: "🇺🇸",
  },
  {
    id: "2",
    name: "London",
    country: "United Kingdom",
    timezone: "Europe/London",
    flag: "🇬🇧",
  },
  {
    id: "3",
    name: "Tokyo",
    country: "Japan",
    timezone: "Asia/Tokyo",
    flag: "🇯🇵",
  },
];
