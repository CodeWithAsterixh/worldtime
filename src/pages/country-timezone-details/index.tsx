import React from "react";
import { Helmet } from "react-helmet";
import Header from "components/layout/Header";
import SearchInterface from "components/ui/SearchInterface";
import BreadcrumbNavigation from "components/layout/BreadcrumbNavigation";
import OfflineStatusBanner from "components/layout/OfflineStatusBanner";
import Navbar from "components/layout/Navbar";

import CountryHeader from "./components/CountryHeader";
import RegionSection from "./components/RegionSection";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import { useCountryTimezoneDetails } from "./hooks/useCountryTimezoneDetails";

/**
 * A detailed view page that displays comprehensive timezone information for a specific country.
 * Organizes timezones by geographic region and provides additional country metadata.
 * 
 * This component is now focused on layout and presentation, delegating logic to 
 * the useCountryTimezoneDetails custom hook.
 * 
 * @component
 * @returns {JSX.Element} The rendered country timezone details page.
 */
const CountryTimezoneDetails = () => {
  const {
    countryData,
    expandedRegions,
    loadingState,
    toggleRegion,
    handleRetry,
    handleSearch,
    handleResultSelect,
    handleOfflineRetry
  } = useCountryTimezoneDetails();

  const handleBack = () => {
    // This will be handled by CountryHeader component internally or via navigation
  };

  if (loadingState.isLoading) {
    return (
      <>
        <Helmet>
          <title>Loading Timezone Details - WorldTime Pro</title>
          <meta
            name="description"
            content="Loading detailed timezone information for the selected country"
          />
        </Helmet>
        <Header />
        <SearchInterface
          onSearch={handleSearch}
          onResultSelect={handleResultSelect}
        />
        <OfflineStatusBanner onRetry={handleOfflineRetry} />
        <LoadingState />
      </>
    );
  }

  if (loadingState.error) {
    return (
      <>
        <Helmet>
          <title>Error Loading Timezone Details - WorldTime Pro</title>
          <meta
            name="description"
            content="Error occurred while loading timezone information"
          />
        </Helmet>
        <Header />
        <SearchInterface
          onSearch={handleSearch}
          onResultSelect={handleResultSelect}
        />
        <OfflineStatusBanner onRetry={handleOfflineRetry} />
        <ErrorState error={loadingState.error} onRetry={handleRetry} />
      </>
    );
  }

  if (!countryData) {
    return (
      <>
        <Helmet>
          <title>Country Not Found - WorldTime Pro</title>
          <meta
            name="description"
            content="The requested country timezone information could not be found"
          />
        </Helmet>
        <Header />
        <SearchInterface
          onSearch={handleSearch}
          onResultSelect={handleResultSelect}
        />
        <OfflineStatusBanner onRetry={handleOfflineRetry} />
        <ErrorState error="Country data not found" onRetry={handleRetry} />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{countryData.name} Timezone Details - WorldTime Pro</title>
        <meta
          name="description"
          content={`Detailed timezone information for ${countryData.name} including ${countryData.totalTimezones} different time zones across all regions and states`}
        />
        <meta
          name="keywords"
          content={`${countryData.name}, timezone, world clock, time zones, ${countryData.code}, GMT offset`}
        />
      </Helmet>

      <Header />
      <Navbar />

      <div className="w-full">
        <SearchInterface
          onSearch={handleSearch}
          onResultSelect={handleResultSelect}
        />
        <OfflineStatusBanner onRetry={handleOfflineRetry} />

        <main className="min-h-screen bg-background pt-16">
          <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
            <div className="mb-6">
              <BreadcrumbNavigation customItems={[]} />
            </div>

            <CountryHeader country={countryData} onBack={handleBack} />

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">
                  Regional Timezones
                </h2>
                <div className="text-sm text-muted-foreground">
                  {countryData.regions.length} region
                  {countryData.regions.length !== 1 ? "s" : ""} &bull;
                  {countryData.totalTimezones} timezone
                  {countryData.totalTimezones !== 1 ? "s" : ""}
                </div>
              </div>

              <div className="space-y-4">
                {countryData.regions.map((region) => (
                  <RegionSection
                    key={region.id}
                    region={region}
                    isExpanded={expandedRegions.has(region.id)}
                    onToggle={() => toggleRegion(region.id)}
                  />
                ))}
              </div>
            </div>

            {loadingState.lastUpdated && (
              <div className="mt-8 pt-6 border-t border-border text-center">
                <p className="text-xs text-muted-foreground">
                  Last updated: {loadingState.lastUpdated.toLocaleString()}{" "}
                  &bull; Times update automatically every second
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default CountryTimezoneDetails;
