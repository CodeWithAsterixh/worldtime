/**
 * Represents a single search result from the global search interface.
 */
export interface SearchResult {
  /** Unique identifier for the search result. */
  id: string;
  /** The name of the city or location. */
  name: string;
  /** The country name. */
  country: string;
  /** The timezone identifier (e.g., "America/New_York"). */
  timezone: string;
  /** Emoji flag representing the country. */
  flag: string;
}

/**
 * Props for the SearchInterface component.
 * @interface SearchInterfaceProps
 */
export interface SearchInterfaceProps {
  /** Callback triggered when the search query changes. */
  onSearch?: (query: string) => void;
  /** Callback triggered when a search result is selected. */
  onResultSelect?: (result: SearchResult) => void;
  /** Placeholder text for the search input. */
  placeholder?: string;
  /** Additional CSS classes to apply to the interface container. */
  className?: string;
}
