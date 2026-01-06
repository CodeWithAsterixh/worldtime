/**
 * Help page content and configuration.
 * Defines the structure and content for each section of the help page.
 */

/**
 * Interface representing a subsection within a nested help section.
 */
export interface HelpSubsection {
  /** The title of the subsection. */
  title: string;
  /** The display type for the subsection's items. */
  type: 'list' | 'ordered-list';
  /** The list items for the subsection. Can be strings or nested objects with subitems. */
  items: (string | { text: string; subitems: string[] })[];
}

/**
 * Interface representing an individual help section.
 */
export interface HelpSection {
  /** Unique identifier for the section, used for anchor links. */
  id: string;
  /** The title of the section. */
  title: string;
  /** The display type for the section's content. */
  type: 'list' | 'ordered-list' | 'text-with-list' | 'faq' | 'nested';
  /** The main list items for the section (for list/ordered-list/faq types). */
  items?: any[];
  /** Subsections for the 'nested' type. */
  subsections?: HelpSubsection[];
  /** Primary text for 'text-with-list' type. */
  text?: string;
}

/**
 * The collection of all help sections displayed on the help page.
 * Organized by category to provide a structured user guide.
 * 
 * @constant
 * @type {HelpSection[]}
 */
export const HELP_SECTIONS: HelpSection[] = [
  {
    id: 'what-it-does',
    title: 'What WorldTime does',
    type: 'list',
    items: [
      'Shows the current local time for countries, regions, and timezones worldwide.',
      'Lets you build a personalized dashboard of clocks to monitor multiple locations.',
      'Provides detailed per-country timezone information and region-level time displays.',
      'Contains a fast search interface to find countries, regions, or timezones.',
      'Works offline for previously-viewed data and supports installing the site as a PWA.',
      'Offers theme and accessibility controls so you can adjust colors and contrast.'
    ]
  },
  {
    id: 'dashboard',
    title: 'Quick start — main screens and actions',
    type: 'nested',
    subsections: [
      {
        title: 'Home / World Clock Dashboard',
        type: 'ordered-list',
        items: [
          'Open the website and you land on the World Clock Dashboard.',
          {
            text: 'Add a clock:',
            subitems: [
              'Use the search input and type a country, city, or timezone name.',
              'Select a result to add that location to your dashboard.'
            ]
          },
          'Rearrange or remove clocks: drag cards (if a drag handle is shown) or use the card menu to remove a clock.',
          'Your dashboard selections are stored locally so returning to the site shows your saved clocks.'
        ]
      },
      {
        title: 'Searching and filtering',
        type: 'ordered-list',
        items: [
          'Click the search box or press the keyboard shortcut (if shown) to focus it.',
          'Type a country name (for example, “Japan”), a city (for example, “London”), or a timezone name.',
          'Results appear instantly. Use the arrow keys and Enter to select via keyboard.',
          'Tip: partial terms and common spellings are supported.'
        ]
      },
      {
        title: 'Country & timezone details page',
        type: 'ordered-list',
        items: [
          'From a dashboard card or search result, click the country name to open its detail page.',
          {
            text: 'What you’ll see:',
            subitems: [
              'Country header with flag and basic info.',
              'A list of regions/timezones for that country.',
              'For each timezone: current time, UTC offset, and daylight saving status (if applicable).'
            ]
          },
          'Use region cards to quickly add that timezone to your dashboard.'
        ]
      },
      {
        title: 'Understanding a Timezone Card',
        type: 'list',
        items: [
          'Current local time — updated live.',
          'UTC offset (for example, +02:00).',
          'DST indicator — shows if daylight saving is active or scheduled.',
          'Add / Remove button — sync this timezone with your dashboard.'
        ]
      }
    ]
  },
  {
    id: 'offline',
    title: 'Offline mode (working without internet)',
    type: 'list',
    items: [
      'The site caches previously visited country lists and your dashboard settings.',
      'If you lose connection, you’ll see an offline banner and the cached UI becomes active.',
      'Available offline features: view cached country lists, cached timecards, search within cached entries, and view your saved dashboard clocks.',
      'Limitations: new or rarely used lookups may be unavailable until you reconnect.'
    ]
  },
  {
    id: 'geolocation',
    title: 'Geolocation and permissions',
    type: 'ordered-list',
    items: [
      'The site may ask permission to access your location to show your local timezone.',
      'If you allow it: the app displays a “Your location” clock and suggests nearby timezones.',
      'If you deny it: you can still use the site fully — add locations manually via search.',
      'Change permissions via your browser or device privacy settings.'
    ]
  },
  {
    id: 'settings',
    title: 'Settings & personalization',
    type: 'text-with-list',
    text: 'Open the settings page to change preferences. Common options include:',
    items: [
      'Theme (Light / Dark / System)',
      'Color scheme — pick an accent color for UI elements.',
      'Contrast tool — utility to adjust contrast for readability.',
      'Notification / PWA install controls.'
    ]
  },
  {
    id: 'pwa',
    title: 'How to install as an app (PWA)',
    type: 'ordered-list',
    items: [
      'If your browser supports PWA install, the site will show an install prompt in Settings or near the address bar.',
      'Click “Install” and follow the browser prompts to add WorldTime to your device.',
      'Once installed, WorldTime behaves like a native app and can be launched from your app list.'
    ]
  },
  {
    id: 'accessibility',
    title: 'Accessibility and keyboard usage',
    type: 'list',
    items: [
      'Keyboard navigation: interactive elements are reachable via Tab and actionable with Enter/Space.',
      'Screen reader labels are included for key buttons and inputs.',
      'Use the Contrast tool in Settings to ensure color combinations meet your readability needs.'
    ]
  },
  {
    id: 'faq',
    title: 'Frequently asked questions (FAQ)',
    type: 'faq',
    items: [
      {
        question: 'Does the site show seconds or update in real time?',
        answer: 'Time displays update live. Primary clocks show hours and minutes continuously; seconds may be shown on expanded cards depending on layout.'
      },
      {
        question: 'Why can’t I find a small or obscure place?',
        answer: 'Search focuses on country/region and common timezone names. If a place is very small, try searching the nearest major city or the canonical timezone name (for example: America/Los_Angeles).'
      },
      {
        question: 'Is my data shared or sent to third parties?',
        answer: 'Local settings (dashboard choices, theme) are stored in your browser. If the site uses a remote API for timezone data, it may fetch timezone rules — consult the privacy statement (if available) for details.'
      }
    ]
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting (user-side)',
    type: 'list',
    items: [
      'If recently-added clocks disappeared while offline: refresh after reconnecting — cached clocks sync back if stored locally.',
      'If the install prompt didn’t appear: use the browser menu and choose “Install” or “Add to home screen”.',
      'If time seems wrong: confirm your device clock/timezone is correct and that you granted geolocation permission if using the local timezone feature.'
    ]
  },
  {
    id: 'privacy',
    title: 'Privacy & data',
    type: 'list',
    items: [
      'Local storage: dashboard and display preferences are stored in your browser only.',
      'Geolocation: only used locally to determine your timezone; optional and revocable.',
      'External APIs: may be queried for timezone metadata (offsets, DST rules) to compute local times.'
    ]
  }
];
