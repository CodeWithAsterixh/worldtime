/**
 * Represents a country with its associated timezone information and metadata.
 */
export interface Country {
  /** Unique identifier for the country. */
  id: string;
  /** Full name of the country. */
  name: string;
  /** ISO 3166-1 alpha-2 country code. */
  code: string;
  /** URL or emoji representing the country's flag. */
  flag: string;
  /** List of timezones associated with the country. */
  timezones: Timezone[];
  /** Geographic region of the country. */
  region: string;
  /** Geographic subregion of the country. */
  subregion: string;
  /** Capital city of the country. */
  capital?: string;
  /** Total population of the country. */
  population?: number;
}

/**
 * Represents a specific timezone with its current time and offset.
 */
export interface Timezone {
  /** Unique identifier for the timezone (e.g., 'UTC', 'EST'). */
  id: string;
  /** Descriptive name of the timezone. */
  name: string;
  /** Timezone offset from UTC (e.g., '+05:30', '-08:00'). */
  offset: string;
  /** Offset from UTC in minutes. */
  offsetMinutes: number;
  /** Abbreviated timezone name (e.g., 'GMT', 'IST'). */
  abbreviation: string;
  /** Indicates if the timezone is currently observing Daylight Saving Time. */
  isDST: boolean;
  /** The current local time in this timezone. */
  currentTime: Date;
}

/**
 * Represents a single result from a country or timezone search.
 */
export interface SearchResult {
  /** Unique identifier for the search result. */
  id: string;
  /** Name of the specific location or timezone. */
  name: string;
  /** Name of the country the result belongs to. */
  country: string;
  /** The timezone string for this result. */
  timezone: string;
  /** Flag emoji or icon representing the country. */
  flag: string;
}

/**
 * Props for the ClockDisplay component.
 */
export interface ClockDisplayProps {
  /** The time to display. */
  time: Date;
  /** The timezone string to label the clock. */
  timezone: string;
  /** Whether to display time in 24-hour format. Defaults to false. */
  format24Hour?: boolean;
  /** Whether to show the seconds component. Defaults to false. */
  showSeconds?: boolean;
  /** Additional CSS classes for styling. */
  className?: string;
}

/**
 * Props for the CountryCard component.
 */
export interface CountryCardProps {
  /** The country data to display in the card. */
  country: Country;
  /** Callback function triggered when the card is selected. */
  onSelect: (country: Country) => void;
  /** Indicates if the card is in a loading state. */
  isLoading?: boolean;
  /** The current search query to highlight matches in the name. */
  searchQuery?: string;
}

/**
 * Props for the CountryList component.
 */
export interface CountryListProps {
  /** Array of country objects to display. */
  countries: Country[];
  /** Callback function triggered when a country is selected from the list. */
  onCountrySelect: (country: Country) => void;
  /** The current search query for filtering/highlighting. */
  searchQuery: string;
  /** Indicates if the list is currently loading data. */
  isLoading: boolean;
}

/**
 * Props for the SearchBar component.
 */
export interface SearchBarProps {
  /** The current search query string. */
  query: string;
  /** Callback triggered when the search query changes. */
  onQueryChange: (query: string) => void;
  /** Callback triggered when a search result is selected. */
  onResultSelect: (result: SearchResult) => void;
  /** Indicates if a search operation is in progress. */
  isSearching: boolean;
  /** Total number of search results found. */
  resultCount: number;
}

/**
 * Props for the GeolocationPrompt component.
 */
export interface GeolocationPromptProps {
  /** Callback triggered when the user accepts the geolocation request. */
  onAccept: () => void;
  /** Callback triggered when the user declines the geolocation request. */
  onDecline: () => void;
  /** Controls the visibility of the prompt. */
  isVisible: boolean;
}

/**
 * Props for the PWAInstallPrompt component.
 */
export interface PWAInstallPromptProps {
  /** Callback triggered when the user initiates PWA installation. */
  onInstall: () => void;
  /** Callback triggered when the user dismisses the prompt. */
  onDismiss: () => void;
  /** Controls the visibility of the prompt. */
  isVisible: boolean;
}

/**
 * Represents the internal state of the World Clock Dashboard.
 */
export interface DashboardState {
  /** All available countries. */
  countries: Country[];
  /** Countries filtered by the current search query. */
  filteredCountries: Country[];
  /** Current search query string. */
  searchQuery: string;
  /** Global loading state for the dashboard. */
  isLoading: boolean;
  /** Indicates if a search is currently being performed. */
  isSearching: boolean;
  /** The country currently selected for detailed view. */
  selectedCountry: Country | null;
  /** The user's local timezone string. */
  userTimezone: string;
  /** Whether to show the geolocation permission prompt. */
  showGeolocationPrompt: boolean;
  /** Whether to show the PWA installation prompt. */
  showPWAPrompt: boolean;
  /** Timestamp of the last data update. */
  lastUpdated: Date | null;
  /** Error message if an operation fails. */
  error: string | null;
}

/**
 * Filters and sorting options for the dashboard.
 */
export interface DashboardFilters {
  /** Optional region to filter by. */
  region?: string;
  /** Search query string. */
  searchQuery: string;
  /** Field to sort the country list by. */
  sortBy: 'name' | 'timezone' | 'region';
  /** Direction of the sort. */
  sortOrder: 'asc' | 'desc';
}