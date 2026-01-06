import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Country, DashboardState, SearchResult } from '../types';
import { mockCountries } from '../constants';

/**
 * Custom hook that manages the state and business logic for the World Clock Dashboard.
 * 
 * Why it exists: To decouple the complex state management, data fetching, and event 
 * handling from the UI presentation of the dashboard page.
 * 
 * Logic handled:
 * - Initializing country data from mock API.
 * - Managing real-time clock updates every second.
 * - Handling search and filtering of countries.
 * - Managing geolocation and PWA installation prompt states.
 * - Navigation to country details.
 * 
 * @returns {Object} An object containing:
 * - state: The current dashboard state (loading, error, data).
 * - handleSearch: Function to trigger search filtering.
 * - handleCountrySelect: Function to navigate to country details.
 * - handleSearchResultSelect: Function to handle selection from search suggestions.
 * - handleGeolocationAccept: Function to handle user accepting geolocation.
 * - handleGeolocationDecline: Function to handle user declining geolocation.
 * - handlePWAInstall: Function to handle PWA installation.
 * - handlePWADismiss: Function to handle dismissing PWA prompt.
 */
export const useWorldClockDashboard = () => {
  const navigate = useNavigate();
  
  const [state, setState] = useState<DashboardState>({
    countries: [],
    filteredCountries: [],
    searchQuery: '',
    isLoading: true,
    isSearching: false,
    selectedCountry: null,
    userTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    showGeolocationPrompt: false,
    showPWAPrompt: false,
    lastUpdated: null,
    error: null
  });

  /**
   * Initializes the dashboard data and checks for necessary user prompts.
   * Assumes mock data is available in the constants file.
   */
  useEffect(() => {
    const initializeDashboard = async () => {
      setState(prev => ({ ...prev, isLoading: true }));
      
      try {
        // Simulate API loading delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setState(prev => ({
          ...prev,
          countries: mockCountries,
          filteredCountries: mockCountries,
          isLoading: false,
          lastUpdated: new Date()
        }));

        // Check for geolocation prompt
        const hasAskedGeolocation = localStorage.getItem('geolocation-asked');
        if (!hasAskedGeolocation && 'geolocation' in navigator) {
          setTimeout(() => {
            setState(prev => ({ ...prev, showGeolocationPrompt: true }));
          }, 2000);
        }

        // Check for PWA install prompt
        const hasAskedPWA = localStorage.getItem('pwa-asked');
        if (!hasAskedPWA && 'serviceWorker' in navigator) {
          setTimeout(() => {
            setState(prev => ({ ...prev, showPWAPrompt: true }));
          }, 5000);
        }
      } catch (error) {
        setState(prev => ({
          ...prev,
          error: 'Failed to load country data',
          isLoading: false
        }));
      }
    };

    initializeDashboard();
  }, []);

  /**
   * Sets up a timer to update all clock displays every second.
   * Side effects: Clears the interval on unmount.
   */
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        countries: prev.countries.map(country => ({
          ...country,
          timezones: country.timezones.map(tz => ({
            ...tz,
            currentTime: new Date(Date.now() + tz.offsetMinutes * 60 * 1000)
          }))
        })),
        filteredCountries: prev.filteredCountries.map(country => ({
          ...country,
          timezones: country.timezones.map(tz => ({
            ...tz,
            currentTime: new Date(Date.now() + tz.offsetMinutes * 60 * 1000)
          }))
        }))
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  /**
   * Filters the list of countries based on the user's search query.
   * Uses a slight delay to simulate an asynchronous search process.
   * 
   * @param {string} query - The search string.
   */
  const handleSearch = useCallback((query: string) => {
    setState(prev => ({ 
      ...prev, 
      searchQuery: query,
      isSearching: true 
    }));

    // Simulate search delay
    setTimeout(() => {
      const filtered = query.trim() 
        ? mockCountries.filter(country =>
            country.name.toLowerCase().includes(query.toLowerCase()) ||
            country.region.toLowerCase().includes(query.toLowerCase()) ||
            country.subregion.toLowerCase().includes(query.toLowerCase()) ||
            country.capital?.toLowerCase().includes(query.toLowerCase()) ||
            country.timezones.some(tz => 
              tz.abbreviation.toLowerCase().includes(query.toLowerCase()) ||
              tz.name.toLowerCase().includes(query.toLowerCase())
            )
          )
        : mockCountries;

      setState(prev => ({
        ...prev,
        filteredCountries: filtered,
        isSearching: false
      }));
    }, 300);
  }, []);

  /**
   * Navigates to the details page for a specific country.
   * 
   * @param {Country} country - The country object selected.
   */
  const handleCountrySelect = (country: Country) => {
    setState(prev => ({ ...prev, selectedCountry: country }));
    navigate('/country-timezone-details', { state: { country } });
  };

  /**
   * Handles selection of a country from the search result suggestions.
   * 
   * @param {SearchResult} result - The search result item.
   */
  const handleSearchResultSelect = (result: SearchResult) => {
    const country = mockCountries.find(c => c.id === result.id);
    if (country) {
      handleCountrySelect(country);
    }
  };

  /**
   * Requests user's geolocation and stores the preference.
   */
  const handleGeolocationAccept = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('Location granted:', position.coords);
        localStorage.setItem('geolocation-asked', 'true');
        setState(prev => ({ ...prev, showGeolocationPrompt: false }));
      },
      (error) => {
        console.error('Geolocation error:', error);
        localStorage.setItem('geolocation-asked', 'true');
        setState(prev => ({ ...prev, showGeolocationPrompt: false }));
      }
    );
  };

  /**
   * Records that the user declined the geolocation prompt.
   */
  const handleGeolocationDecline = () => {
    localStorage.setItem('geolocation-asked', 'true');
    setState(prev => ({ ...prev, showGeolocationPrompt: false }));
  };

  /**
   * Initiates the PWA installation process.
   */
  const handlePWAInstall = () => {
    localStorage.setItem('pwa-asked', 'true');
    setState(prev => ({ ...prev, showPWAPrompt: false }));
  };

  /**
   * Dismisses the PWA installation prompt.
   */
  const handlePWADismiss = () => {
    localStorage.setItem('pwa-asked', 'true');
    setState(prev => ({ ...prev, showPWAPrompt: false }));
  };

  return {
    state,
    handleSearch,
    handleCountrySelect,
    handleSearchResultSelect,
    handleGeolocationAccept,
    handleGeolocationDecline,
    handlePWAInstall,
    handlePWADismiss
  };
};
