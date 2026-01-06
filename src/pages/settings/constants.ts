import { ColorSchemeOption, SettingsState } from "./types";

/**
 * Default settings state for the application.
 * Provides the initial configuration for theme, color scheme, permissions, and preferences.
 */
export const DEFAULT_SETTINGS: SettingsState = {
  theme: 'light',
  colorScheme: 'blue',
  permissions: {
    location: false,
    notifications: false,
    offlineStorage: true,
  },
  preferences: {
    timeFormat: '12',
    autoLocation: false,
    refreshInterval: 300,
  },
};

/**
 * Available color schemes for the application.
 * Each scheme includes primary and accent colors along with preview colors for the settings UI.
 * 
 * @constant
 * @type {ColorSchemeOption[]}
 */
export const COLOR_SCHEMES: ColorSchemeOption[] = [
  {
    id: 'blue',
    name: 'Ocean Blue',
    primary: '#2563EB',
    accent: '#F59E0B',
    preview: {
      background: '#F8FAFC',
      text: '#1E293B',
      border: '#E2E8F0',
    },
  },
  {
    id: 'green',
    name: 'Forest Green',
    primary: '#10B981',
    accent: '#8B5CF6',
    preview: {
      background: '#F0FDF4',
      text: '#14532D',
      border: '#BBF7D0',
    },
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    primary: '#8B5CF6',
    accent: '#F59E0B',
    preview: {
      background: '#FAF5FF',
      text: '#581C87',
      border: '#DDD6FE',
    },
  },
  {
    id: 'orange',
    name: 'Sunset Orange',
    primary: '#EA580C',
    accent: '#06B6D4',
    preview: {
      background: '#FFF7ED',
      text: '#9A3412',
      border: '#FDBA74',
    },
  },
];

/**
 * Configuration for application permissions.
 * Defines the icon, title, description, and warning text for each permission type.
 * 
 * @constant
 */
export const PERMISSION_CONFIG = [
  {
    key: 'location' as const,
    icon: 'MapPin',
    title: 'Location Access',
    description: 'Automatically detect your timezone and show local time',
    warningText: 'Required for automatic timezone detection',
  },
  {
    key: 'notifications' as const,
    icon: 'Bell',
    title: 'Notifications',
    description: 'Receive alerts for timezone changes and updates',
    warningText: 'Enable to receive important time zone notifications',
  },
  {
    key: 'offlineStorage' as const,
    icon: 'HardDrive',
    title: 'Offline Storage',
    description: 'Store timezone data locally for offline access',
    warningText: 'Required for offline functionality',
  },
];

/**
 * Options for the data refresh interval preference.
 * Values are in seconds.
 * 
 * @constant
 */
export const REFRESH_INTERVAL_OPTIONS = [
  { value: 30, label: '30 seconds' },
  { value: 60, label: '1 minute' },
  { value: 300, label: '5 minutes' },
  { value: 900, label: '15 minutes' },
  { value: 1800, label: '30 minutes' },
];
