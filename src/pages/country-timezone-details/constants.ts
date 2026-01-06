import { CountryTimezoneData } from './types';

export const mockCountryData: CountryTimezoneData = {
  id: "us",
  name: "United States",
  code: "US",
  flag: "https://images.unsplash.com/photo-1712022803338-2bca695a9899",
  flagAlt: "American flag waving against blue sky with white clouds",
  capital: "Washington, D.C.",
  population: 331900000,
  area: 9833517,
  currency: "USD",
  languages: ["English"],
  totalTimezones: 9,
  mainTimezone: {
    id: "est",
    name: "Eastern Standard Time",
    abbreviation: "EST",
    gmtOffset: "-5:00",
    currentTime: new Date(),
    isDaylightSaving: false,
    dstTransition: {
      next: new Date("2024-03-10"),
      type: "start",
    },
  },
  regions: [
    {
      id: "eastern",
      name: "Eastern Region",
      type: "region",
      timezones: [
        {
          id: "est",
          name: "Eastern Standard Time",
          abbreviation: "EST",
          gmtOffset: "-5:00",
          currentTime: new Date(),
          isDaylightSaving: false,
          dstTransition: {
            next: new Date("2024-03-10"),
            type: "start",
          },
        },
        {
          id: "edt",
          name: "Eastern Daylight Time",
          abbreviation: "EDT",
          gmtOffset: "-4:00",
          currentTime: new Date(Date.now() + 3600000),
          isDaylightSaving: true,
          dstTransition: {
            next: new Date("2024-11-03"),
            type: "end",
          },
        },
      ],
    },
    {
      id: "central",
      name: "Central Region",
      type: "region",
      timezones: [
        {
          id: "cst",
          name: "Central Standard Time",
          abbreviation: "CST",
          gmtOffset: "-6:00",
          currentTime: new Date(Date.now() - 3600000),
          isDaylightSaving: false,
        },
        {
          id: "cdt",
          name: "Central Daylight Time",
          abbreviation: "CDT",
          gmtOffset: "-5:00",
          currentTime: new Date(),
          isDaylightSaving: true,
          dstTransition: {
            next: new Date("2024-11-03"),
            type: "end",
          },
        },
      ],
    },
    {
      id: "mountain",
      name: "Mountain Region",
      type: "region",
      timezones: [
        {
          id: "mst",
          name: "Mountain Standard Time",
          abbreviation: "MST",
          gmtOffset: "-7:00",
          currentTime: new Date(Date.now() - 7200000),
          isDaylightSaving: false,
        },
        {
          id: "mdt",
          name: "Mountain Daylight Time",
          abbreviation: "MDT",
          gmtOffset: "-6:00",
          currentTime: new Date(Date.now() - 3600000),
          isDaylightSaving: true,
          dstTransition: {
            next: new Date("2024-11-03"),
            type: "end",
          },
        },
      ],
    },
    {
      id: "pacific",
      name: "Pacific Region",
      type: "region",
      timezones: [
        {
          id: "pst",
          name: "Pacific Standard Time",
          abbreviation: "PST",
          gmtOffset: "-8:00",
          currentTime: new Date(Date.now() - 10800000),
          isDaylightSaving: false,
        },
        {
          id: "pdt",
          name: "Pacific Daylight Time",
          abbreviation: "PDT",
          gmtOffset: "-7:00",
          currentTime: new Date(Date.now() - 7200000),
          isDaylightSaving: true,
          dstTransition: {
            next: new Date("2024-11-03"),
            type: "end",
          },
        },
      ],
    },
    {
      id: "alaska",
      name: "Alaska",
      type: "state",
      timezones: [
        {
          id: "akst",
          name: "Alaska Standard Time",
          abbreviation: "AKST",
          gmtOffset: "-9:00",
          currentTime: new Date(Date.now() - 14400000),
          isDaylightSaving: false,
        },
      ],
    },
    {
      id: "hawaii",
      name: "Hawaii",
      type: "state",
      timezones: [
        {
          id: "hst",
          name: "Hawaii Standard Time",
          abbreviation: "HST",
          gmtOffset: "-10:00",
          currentTime: new Date(Date.now() - 18000000),
          isDaylightSaving: false,
        },
      ],
    },
  ],
};
