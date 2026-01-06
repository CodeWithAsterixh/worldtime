/**
 * Represents a country stored in the application's offline cache.
 */
export interface CachedCountry {
  /** Unique identifier for the country. */
  id: string;
  /** The name of the country. */
  name: string;
  /** Emoji flag for the country. */
  flag: string;
  /** Primary timezone identifier. */
  timezone: string;
  /** UTC offset string (e.g., "UTC-5"). */
  utcOffset: string;
  /** ISO string of the current time at the moment of caching. */
  currentTime: string;
  /** The date when this entry was last updated in the cache. */
  lastUpdated: Date;
  /** Optional list of regions within the country. */
  regions?: CachedRegion[];
}

/**
 * Represents a region within a country stored in the offline cache.
 */
export interface CachedRegion {
  /** Unique identifier for the region. */
  id: string;
  /** The name of the region or city. */
  name: string;
  /** Timezone identifier for the region. */
  timezone: string;
  /** UTC offset string for the region. */
  utcOffset: string;
  /** ISO string of the current time in the region. */
  currentTime: string;
}

/**
 * Represents the device's geolocation and associated timezone data.
 */
export interface GeolocationData {
  /** Latitude coordinate. */
  latitude: number;
  /** Longitude coordinate. */
  longitude: number;
  /** Timezone identifier based on coordinates. */
  timezone: string;
  /** Country name detected from coordinates. */
  country: string;
  /** City name detected from coordinates. */
  city: string;
  /** ISO string of the current local time at the location. */
  currentTime: string;
  /** UTC offset string for the location. */
  utcOffset: string;
  /** Accuracy of the geolocation in meters. */
  accuracy: number;
}

/**
 * Represents the current offline and connection retry status.
 */
export interface OfflineStatus {
  /** Whether the device is currently offline. */
  isOffline: boolean;
  /** The last time the device was confirmed to be online. */
  lastOnline: Date | null;
  /** Number of failed connection retry attempts. */
  connectionAttempts: number;
  /** Whether a connection retry is currently in progress. */
  isRetrying: boolean;
}

/**
 * Information about the state and health of the application's offline cache.
 */
export interface CacheInfo {
  /** Total number of country records currently in the cache. */
  totalCountries: number;
  /** The last time the entire cache was refreshed. */
  lastCacheUpdate: Date | null;
  /** The estimated size of the cache on disk. */
  cacheSize: string;
  /** Whether the cached data is considered stale or expired. */
  isExpired: boolean;
}

/**
 * Represents a result in the offline search interface.
 */
export interface SearchResult {
  /** Unique identifier for the search result. */
  id: string;
  /** The name of the location or country. */
  name: string;
  /** The country the location belongs to. */
  country: string;
  /** The timezone identifier. */
  timezone: string;
  /** Emoji flag for the location. */
  flag: string;
  /** Whether this result was retrieved from the offline cache. */
  isFromCache: boolean;
}