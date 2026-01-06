/**
 * Represents the global application settings state.
 */
export interface SettingsState {
  /** The active theme mode. */
  theme: 'light' | 'dark';
  /** The active color scheme for primary and accent colors. */
  colorScheme: 'blue' | 'green' | 'purple' | 'orange';
  /** Permissions granted by the user. */
  permissions: {
    /** Access to device geolocation. */
    location: boolean;
    /** Ability to send browser notifications. */
    notifications: boolean;
    /** Permission to use persistent offline storage. */
    offlineStorage: boolean;
  };
  /** User preferences for application behavior. */
  preferences: {
    /** Time display format (12-hour or 24-hour). */
    timeFormat: '12' | '24';
    /** Whether to automatically detect location on startup. */
    autoLocation: boolean;
    /** Interval in seconds for refreshing data. */
    refreshInterval: number;
  };
}

/**
 * Represents an option for the color scheme picker.
 */
export interface ColorSchemeOption {
  /** Unique identifier for the color scheme. */
  id: 'blue' | 'green' | 'purple' | 'orange';
  /** Human-readable name of the scheme. */
  name: string;
  /** Hex code for the primary color. */
  primary: string;
  /** Hex code for the accent color. */
  accent: string;
  /** Preview colors for the UI elements in the picker. */
  preview: {
    /** Background color for the preview. */
    background: string;
    /** Text color for the preview. */
    text: string;
    /** Border color for the preview. */
    border: string;
  };
}

/**
 * Props for the ThemeToggle component.
 * @interface ThemeToggleProps
 */
export interface ThemeToggleProps {
  /** The currently active theme. */
  theme: 'light' | 'dark';
  /** Callback triggered when the theme is toggled. */
  onThemeChange: (theme: 'light' | 'dark') => void;
}

/**
 * Props for the ColorSchemePicker component.
 * @interface ColorSchemePickerProps
 */
export interface ColorSchemePickerProps {
  /** The currently selected color scheme identifier. */
  selectedScheme: 'blue' | 'green' | 'purple' | 'orange';
  /** Callback triggered when a new scheme is selected. */
  onSchemeChange: (scheme: 'blue' | 'green' | 'purple' | 'orange') => void;
}

/**
 * Props for the PermissionToggle component.
 * @interface PermissionToggleProps
 */
export interface PermissionToggleProps {
  /** The current permissions state. */
  permissions: SettingsState['permissions'];
  /** Callback triggered when a permission is toggled. */
  onPermissionChange: (permission: keyof SettingsState['permissions'], enabled: boolean) => void;
}

/**
 * Props for the PWAInstall component/section.
 * @interface PWAInstallProps
 */
export interface PWAInstallProps {
  /** Callback triggered when the install button is clicked. */
  onInstallClick: () => void;
  /** Whether the browser considers the app installable as a PWA. */
  isInstallable: boolean;
  /** Whether the app is already installed. */
  isInstalled: boolean;
}