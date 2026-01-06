/**
 * Detailed information about a specific timezone.
 */
export interface TimezoneInfo {
  /** Unique identifier for the timezone. */
  id: string;
  /** Full descriptive name of the timezone. */
  name: string;
  /** Short abbreviation (e.g., 'EST', 'GMT'). */
  abbreviation: string;
  /** Offset from UTC (e.g., '+05:30'). */
  gmtOffset: string;
  /** The current local time in this timezone. */
  currentTime: Date;
  /** Whether Daylight Saving Time is currently active. */
  isDaylightSaving: boolean;
  /** Information about the next DST transition, if applicable. */
  dstTransition?: {
    /** Date of the next transition. */
    next: Date;
    /** Whether the next transition starts or ends DST. */
    type: 'start' | 'end';
  };
}

/**
 * Represents a geographic region (state, province, etc.) within a country.
 */
export interface RegionData {
  /** Unique identifier for the region. */
  id: string;
  /** Name of the region. */
  name: string;
  /** The administrative type of the region. */
  type: 'state' | 'province' | 'territory' | 'region';
  /** List of timezones observed within this region. */
  timezones: TimezoneInfo[];
}

/**
 * Comprehensive data for a country's timezone details page.
 */
export interface CountryTimezoneData {
  /** Unique identifier for the country. */
  id: string;
  /** Full name of the country. */
  name: string;
  /** ISO 3166-1 alpha-2 country code. */
  code: string;
  /** URL to the country's flag image. */
  flag: string;
  /** Alternative text for the flag image. */
  flagAlt: string;
  /** Capital city of the country. */
  capital: string;
  /** Total population of the country. */
  population: number;
  /** Land area in square kilometers. */
  area: number;
  /** Official currency name/code. */
  currency: string;
  /** List of official languages. */
  languages: string[];
  /** Breakdown of timezones by region. */
  regions: RegionData[];
  /** Total number of unique timezones across the country. */
  totalTimezones: number;
  /** The primary or most widely used timezone in the country. */
  mainTimezone: TimezoneInfo;
}

/**
 * Props for the TimeDisplay component.
 */
export interface TimeDisplayProps {
  /** The date/time object to display. */
  time: Date;
  /** The timezone label to show alongside the time. */
  timezone: string;
  /** Time display format. Defaults to '12h'. */
  format?: '12h' | '24h';
  /** Whether to show the seconds component. Defaults to true. */
  showSeconds?: boolean;
  /** Additional CSS classes for styling. */
  className?: string;
}

/**
 * Props for the TimezoneCard component.
 */
export interface TimezoneCardProps {
  /** Detailed timezone data to display. */
  timezone: TimezoneInfo;
  /** Name of the region this timezone belongs to. */
  regionName: string;
  /** Whether the card is currently expanded to show more details. */
  isExpanded?: boolean;
  /** Callback triggered when the expansion state is toggled. */
  onToggle?: () => void;
}

/**
 * Props for the RegionSection component.
 */
export interface RegionSectionProps {
  /** The region data to display. */
  region: RegionData;
  /** Whether the region's timezone list is expanded. */
  isExpanded: boolean;
  /** Callback triggered when the region's expansion state is toggled. */
  onToggle: () => void;
}

/**
 * Props for the CountryHeader component.
 */
export interface CountryHeaderProps {
  /** The country data to display in the header. */
  country: CountryTimezoneData;
  /** Callback triggered when the user clicks the back button. */
  onBack: () => void;
}

/**
 * Represents the loading and error state for the details page.
 */
export interface LoadingState {
  /** Indicates if data is currently being fetched. */
  isLoading: boolean;
  /** Error message if the fetch operation failed. */
  error: string | null;
  /** Timestamp of the last successful data update. */
  lastUpdated: Date | null;
}