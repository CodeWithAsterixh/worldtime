import React from "react";
import { Helmet } from "react-helmet";
import Header from "components/layout/Header";
import BreadcrumbNavigation from "components/layout/BreadcrumbNavigation";
import OfflineStatusBanner from "components/layout/OfflineStatusBanner";
import Navbar from "components/layout/Navbar";

import OfflineStatusCard from "./components/OfflineStatusCard";
import CacheInfoCard from "./components/CacheInfoCard";
import GeolocationCard from "./components/GeolocationCard";
import CachedCountryList from "./components/CachedCountryList";
import OfflineSearchInterface from "./components/OfflineSearchInterface";
import { useOfflineMode } from "./hooks/useOfflineMode";

/**
 * The offline mode page component.
 * Provides a specialized interface for when the user is disconnected from the internet.
 * Displays cached country data, allows searching within the cache, and provides connection status information.
 *
 * This component is now a pure presentation layer, with state and logic managed by useOfflineMode.
 *
 * @component
 * @returns {JSX.Element} The rendered offline mode page.
 */
const OfflineModePage = () => {
  const {
    offlineStatus,
    cacheInfo,
    cachedCountries,
    searchResults,
    handleRetryConnection,
    handleLocationUpdate,
    handleSearchResultSelect,
  } = useOfflineMode();

  return (
    <>
      <Helmet>
        <title>Offline Mode - WorldTime Pro</title>
        <meta
          name="description"
          content="Access cached timezone data and location-based time information while offline. WorldTime Pro provides essential timezone functionality even without internet connectivity."
        />
        <meta
          name="keywords"
          content="offline timezone, cached time data, location time, offline world clock"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Navbar />

        <OfflineStatusBanner onRetry={handleRetryConnection} />

        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 py-6 lg:px-6">
            <div className="mb-6">
              <BreadcrumbNavigation customItems={[]} />
            </div>

            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-2">
                <div className="flex items-center justify-center w-10 h-10 bg-warning/10 rounded-full">
                  <span className="text-xl">⚡</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">
                    Offline Mode
                  </h1>
                  <p className="text-muted-foreground">
                    Essential timezone functionality with cached data
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <OfflineSearchInterface
                cachedData={searchResults}
                onResultSelect={handleSearchResultSelect}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <OfflineStatusCard
                  status={offlineStatus}
                  onRetry={handleRetryConnection}
                />
              </div>

              <div className="space-y-6">
                <CacheInfoCard cacheInfo={cacheInfo} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2">
                <CachedCountryList countries={cachedCountries} />
              </div>

              <div>
                <GeolocationCard onLocationUpdate={handleLocationUpdate} />
              </div>
            </div>

            <div className="bg-muted/30 border border-border rounded-lg p-6 text-center">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Limited Offline Functionality
                </h3>
                <p className="text-muted-foreground mb-4">
                  While offline, you can access cached timezone data, search
                  previously loaded countries, and view your current location
                  time. Connect to the internet to access full features and
                  real-time updates.
                </p>
                <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span>Cached Data Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span>Location Services</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-warning rounded-full" />
                    <span>Limited Search</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default OfflineModePage;
