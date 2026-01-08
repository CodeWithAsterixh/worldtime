import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { CountryTimezoneData, LoadingState as LoadingStateType } from "../types";
import { mockCountryData } from "../constants";

/**
 * Custom hook that manages the state and data fetching for the Country Timezone Details page.
 * 
 * Why it exists: To separate the complex data loading logic, error handling, and 
 * region expansion state from the UI presentation of the country details page.
 * 
 * Logic handled:
 * - Fetching detailed timezone data for a country based on URL search parameters.
 * - Managing loading and error states during data retrieval.
 * - Controlling the expansion/collapse state of geographic regions.
 * - Handling retry logic for failed data loads.
 * 
 * @returns {Object} An object containing:
 * - countryData: The detailed timezone information for the country.
 * - expandedRegions: A set of region IDs that are currently expanded in the UI.
 * - loadingState: Current status of data fetching (loading, error, lastUpdated).
 * - toggleRegion: Function to expand or collapse a specific region.
 * - handleRetry: Function to reload the page and retry data fetching.
 * - handleSearch: Mock search handler for UI components.
 * - handleResultSelect: Mock selection handler for UI components.
 * - handleOfflineRetry: Mock offline retry handler for UI components.
 */
export const useCountryTimezoneDetails = () => {
  const [searchParams] = useSearchParams();
  const [countryData, setCountryData] = useState<CountryTimezoneData | null>(
    null
  );
  const [expandedRegions, setExpandedRegions] = useState<Set<string>>(
    new Set()
  );
  const [loadingState, setLoadingState] = useState<LoadingStateType>({
    isLoading: true,
    error: null,
    lastUpdated: null,
  });

  /**
   * Loads country-specific timezone data.
   * Side effects: Simulates an API call with a delay and random error generation.
   */
  useEffect(() => {
    const loadCountryData = async () => {
      setLoadingState({ isLoading: true, error: null, lastUpdated: null });

      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // In a real app, this would fetch data based on searchParams
        // const countryId = searchParams.get("country") || "us";

        // Simulate potential error
        if (Math.random() < 0.1) {
          throw new Error("Failed to fetch timezone data from server");
        }

        setCountryData(mockCountryData);
        setLoadingState({
          isLoading: false,
          error: null,
          lastUpdated: new Date(),
        });

        // Expand first region by default
        if (mockCountryData.regions.length > 0) {
          setExpandedRegions(new Set([mockCountryData.regions[0].id]));
        }
      } catch (error) {
        setLoadingState({
          isLoading: false,
          error:
            error instanceof Error ? error.message : "Unknown error occurred",
          lastUpdated: null,
        });
      }
    };

    loadCountryData();
  }, [searchParams]);

  /**
   * Resets the state and reloads the page to retry fetching data.
   */
  const handleRetry = () => {
    setCountryData(null);
    setExpandedRegions(new Set());
    globalThis.window.location.reload();
  };

  /**
   * Toggles the expanded state of a specific geographic region.
   * 
   * @param {string} regionId - The unique identifier for the region.
   */
  const toggleRegion = (regionId: string) => {
    setExpandedRegions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(regionId)) {
        newSet.delete(regionId);
      } else {
        newSet.add(regionId);
      }
      return newSet;
    });
  };

  // Mock handlers for required component props
  const handleSearch = (query: string) => {
    console.log("Search:", query);
  };

  const handleResultSelect = (result: any) => {
    console.log("Selected:", result);
  };

  const handleOfflineRetry = () => {
    globalThis.window.location.reload();
  };

  return {
    countryData,
    expandedRegions,
    loadingState,
    toggleRegion,
    handleRetry,
    handleSearch,
    handleResultSelect,
    handleOfflineRetry
  };
};
