import { SearchResult } from './types';

export const MOCK_RESULTS: SearchResult[] = [
  { id: '1', name: 'New York', country: 'United States', timezone: 'EST (UTC-5)', flag: '🇺🇸' },
  { id: '2', name: 'London', country: 'United Kingdom', timezone: 'GMT (UTC+0)', flag: '🇬🇧' },
  { id: '3', name: 'Tokyo', country: 'Japan', timezone: 'JST (UTC+9)', flag: '🇯🇵' },
  { id: '4', name: 'Sydney', country: 'Australia', timezone: 'AEDT (UTC+11)', flag: '🇦🇺' },
  { id: '5', name: 'Dubai', country: 'United Arab Emirates', timezone: 'GST (UTC+4)', flag: '🇦🇪' },
  { id: '6', name: 'Singapore', country: 'Singapore', timezone: 'SGT (UTC+8)', flag: '🇸🇬' },
];
