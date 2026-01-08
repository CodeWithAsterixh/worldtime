import { useState, useEffect } from "react";
import {
  OfflineStatus,
  CacheInfo,
  CachedCountry,
  GeolocationData,
  SearchResult,
} from "../types";
import {
  INITIAL_OFFLINE_STATUS,
  INITIAL_CACHE_INFO,
  MOCK_CACHED_COUNTRIES,
} from "../constants";

/**
 * Custom hook for managing offline mode state and logic.
 * 
 * Why it exists: To encapsulate connectivity monitoring, cache management,
 * and offline-specific interactions (like connection retries and location updates)
 * away from the UI components.
 * 
 * Logic handled:
 * - Monitoring browser online/offline status via globalThis.window events.
 * - Managing offline status state (connection attempts, last online time).
 * - Simulating connection retry logic.
 * - Providing access to cached country data and derived search results.
 * 
 * @returns {Object} An object containing:
 * - offlineStatus: Current connectivity status and metadata.
 * - cacheInfo: Information about the current state of the local cache.
 * - cachedCountries: List of countries currently available in the cache.
 * - searchResults: Derived search results formatted for UI components.
 * - handleRetryConnection: Function to trigger a connection retry simulation.
 * - handleLocationUpdate: Function to handle geolocation updates while offline.
 * - handleSearchResultSelect: Function to handle selection of a cached result.
 */
export const useOfflineMode = () => {
  const [offlineStatus, setOfflineStatus] = useState<OfflineStatus>(
    INITIAL_OFFLINE_STATUS
  );
  const [cacheInfo] = useState<CacheInfo>(INITIAL_CACHE_INFO);
  const [cachedCountries] = useState<CachedCountry[]>(MOCK_CACHED_COUNTRIES);

  /**
   * Derived search results from cached country data.
   */
  const searchResults: SearchResult[] = cachedCountries.map((country) => ({
    id: country.id,
    name: country.name,
    country: country.name,
    timezone: country.timezone,
    flag: country.flag,
    isFromCache: true,
  }));

  /**
   * Effect to register and unregister online/offline event listeners.
   */
  useEffect(() => {
    const handleOnline = () => {
      setOfflineStatus((prev) => ({
        ...prev,
        isOffline: false,
        lastOnline: new Date(),
        isRetrying: false,
      }));
    };

    const handleOffline = () => {
      setOfflineStatus((prev) => ({
        ...prev,
        isOffline: true,
        isRetrying: false,
      }));
    };

    globalThis.window.addEventListener("online", handleOnline);
    globalThis.window.addEventListener("offline", handleOffline);

    return () => {
      globalThis.window.removeEventListener("online", handleOnline);
      globalThis.window.removeEventListener("offline", handleOffline);
    };
  }, []);

  /**
   * Simulates an attempt to reconnect to the internet.
   * Updates state to reflect the retry attempt and its outcome.
   */
  const handleRetryConnection = () => {
    setOfflineStatus((prev) => ({
      ...prev,
      isRetrying: true,
      connectionAttempts: prev.connectionAttempts + 1,
    }));

    // Simulate retry attempt with a delay
    setTimeout(() => {
      if (navigator.onLine) {
        setOfflineStatus((prev) => ({
          ...prev,
          isOffline: false,
          lastOnline: new Date(),
          isRetrying: false,
        }));
      } else {
        setOfflineStatus((prev) => ({
          ...prev,
          isRetrying: false,
        }));
      }
    }, 2000);
  };

  /**
   * Handles geolocation updates, typically triggered by a GeolocationCard.
   * 
   * @param {GeolocationData} locationData - The new geolocation information.
   */
  const handleLocationUpdate = (locationData: GeolocationData) => {
    console.log("Location updated:", locationData);
  };

  /**
   * Handles the selection of a search result from the offline search interface.
   * 
   * @param {SearchResult} result - The selected search result.
   */
  const handleSearchResultSelect = (result: SearchResult) => {
    console.log("Search result selected:", result);
  };

  return {
    offlineStatus,
    cacheInfo,
    cachedCountries,
    searchResults,
    handleRetryConnection,
    handleLocationUpdate,
    handleSearchResultSelect,
  };
};
