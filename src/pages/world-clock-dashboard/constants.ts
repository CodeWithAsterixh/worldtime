import { Country } from './types';

export const mockCountries: Country[] = [
  {
    id: 'us',
    name: 'United States',
    code: 'US',
    flag: '🇺🇸',
    region: 'Americas',
    subregion: 'North America',
    capital: 'Washington, D.C.',
    population: 331000000,
    timezones: [
      {
        id: 'us-est',
        name: 'America/New_York',
        offset: 'UTC-5',
        offsetMinutes: -300,
        abbreviation: 'EST',
        isDST: false,
        currentTime: new Date(Date.now() - 5 * 60 * 60 * 1000)
      },
      {
        id: 'us-pst',
        name: 'America/Los_Angeles',
        offset: 'UTC-8',
        offsetMinutes: -480,
        abbreviation: 'PST',
        isDST: false,
        currentTime: new Date(Date.now() - 8 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'gb',
    name: 'United Kingdom',
    code: 'GB',
    flag: '🇬🇧',
    region: 'Europe',
    subregion: 'Northern Europe',
    capital: 'London',
    population: 67000000,
    timezones: [
      {
        id: 'gb-gmt',
        name: 'Europe/London',
        offset: 'UTC+0',
        offsetMinutes: 0,
        abbreviation: 'GMT',
        isDST: false,
        currentTime: new Date()
      }
    ]
  },
  {
    id: 'jp',
    name: 'Japan',
    code: 'JP',
    flag: '🇯🇵',
    region: 'Asia',
    subregion: 'Eastern Asia',
    capital: 'Tokyo',
    population: 125800000,
    timezones: [
      {
        id: 'jp-jst',
        name: 'Asia/Tokyo',
        offset: 'UTC+9',
        offsetMinutes: 540,
        abbreviation: 'JST',
        isDST: false,
        currentTime: new Date(Date.now() + 9 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'au',
    name: 'Australia',
    code: 'AU',
    flag: '🇦🇺',
    region: 'Oceania',
    subregion: 'Australia and New Zealand',
    capital: 'Canberra',
    population: 25700000,
    timezones: [
      {
        id: 'au-aest',
        name: 'Australia/Sydney',
        offset: 'UTC+11',
        offsetMinutes: 660,
        abbreviation: 'AEDT',
        isDST: true,
        currentTime: new Date(Date.now() + 11 * 60 * 60 * 1000)
      },
      {
        id: 'au-acst',
        name: 'Australia/Adelaide',
        offset: 'UTC+10:30',
        offsetMinutes: 630,
        abbreviation: 'ACDT',
        isDST: true,
        currentTime: new Date(Date.now() + 10.5 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'ae',
    name: 'United Arab Emirates',
    code: 'AE',
    flag: '🇦🇪',
    region: 'Asia',
    subregion: 'Western Asia',
    capital: 'Abu Dhabi',
    population: 9900000,
    timezones: [
      {
        id: 'ae-gst',
        name: 'Asia/Dubai',
        offset: 'UTC+4',
        offsetMinutes: 240,
        abbreviation: 'GST',
        isDST: false,
        currentTime: new Date(Date.now() + 4 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'sg',
    name: 'Singapore',
    code: 'SG',
    flag: '🇸🇬',
    region: 'Asia',
    subregion: 'South-Eastern Asia',
    capital: 'Singapore',
    population: 5900000,
    timezones: [
      {
        id: 'sg-sgt',
        name: 'Asia/Singapore',
        offset: 'UTC+8',
        offsetMinutes: 480,
        abbreviation: 'SGT',
        isDST: false,
        currentTime: new Date(Date.now() + 8 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'de',
    name: 'Germany',
    code: 'DE',
    flag: '🇩🇪',
    region: 'Europe',
    subregion: 'Western Europe',
    capital: 'Berlin',
    population: 83200000,
    timezones: [
      {
        id: 'de-cet',
        name: 'Europe/Berlin',
        offset: 'UTC+1',
        offsetMinutes: 60,
        abbreviation: 'CET',
        isDST: false,
        currentTime: new Date(Date.now() + 1 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'fr',
    name: 'France',
    code: 'FR',
    flag: '🇫🇷',
    region: 'Europe',
    subregion: 'Western Europe',
    capital: 'Paris',
    population: 67400000,
    timezones: [
      {
        id: 'fr-cet',
        name: 'Europe/Paris',
        offset: 'UTC+1',
        offsetMinutes: 60,
        abbreviation: 'CET',
        isDST: false,
        currentTime: new Date(Date.now() + 1 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'ca',
    name: 'Canada',
    code: 'CA',
    flag: '🇨🇦',
    region: 'Americas',
    subregion: 'North America',
    capital: 'Ottawa',
    population: 38000000,
    timezones: [
      {
        id: 'ca-est',
        name: 'America/Toronto',
        offset: 'UTC-5',
        offsetMinutes: -300,
        abbreviation: 'EST',
        isDST: false,
        currentTime: new Date(Date.now() - 5 * 60 * 60 * 1000)
      },
      {
        id: 'ca-pst',
        name: 'America/Vancouver',
        offset: 'UTC-8',
        offsetMinutes: -480,
        abbreviation: 'PST',
        isDST: false,
        currentTime: new Date(Date.now() - 8 * 60 * 60 * 1000)
      }
    ]
  },
  {
    id: 'in',
    name: 'India',
    code: 'IN',
    flag: '🇮🇳',
    region: 'Asia',
    subregion: 'Southern Asia',
    capital: 'New Delhi',
    population: 1380000000,
    timezones: [
      {
        id: 'in-ist',
        name: 'Asia/Kolkata',
        offset: 'UTC+5:30',
        offsetMinutes: 330,
        abbreviation: 'IST',
        isDST: false,
        currentTime: new Date(Date.now() + 5.5 * 60 * 60 * 1000)
      }
    ]
  }
];
