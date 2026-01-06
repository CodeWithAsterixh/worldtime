import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from 'components/layout/Header';
import Navbar from 'components/layout/Navbar';
import OfflineStatusBanner from 'components/layout/OfflineStatusBanner';
import Icon from 'components/common/AppIcon';
import Button from 'components/ui/Button';

import SearchBar from './components/SearchBar';
import CountryList from './components/CountryList';
import GeolocationPrompt from './components/GeolocationPrompt';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import { useWorldClockDashboard } from './hooks/useWorldClockDashboard';

/**
 * The main dashboard page for the World Clock application.
 * Displays a list of countries with their current times across different timezones.
 * Includes search functionality, geolocation prompts, and PWA installation prompts.
 *
 * This component is now a pure presentation layer, with logic managed by useWorldClockDashboard.
 *
 * @component
 * @returns {JSX.Element} The rendered dashboard page.
 */
const WorldClockDashboard = () => {
  const navigate = useNavigate();
  const {
    state,
    handleSearch,
    handleSearchResultSelect,
    handleCountrySelect,
    handleGeolocationAccept,
    handleGeolocationDecline,
    handlePWAInstall,
    handlePWADismiss
  } = useWorldClockDashboard();

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navbar />

      <OfflineStatusBanner onRetry={handleRetry} />
      
      <main className="pt-16 pb-8 lg:pl-72">
        <SearchBar
          query={state.searchQuery}
          onQueryChange={handleSearch}
          onResultSelect={handleSearchResultSelect}
          isSearching={state.isSearching}
          resultCount={state.filteredCountries.length}
        />

        <div className="max-w-7xl mx-auto px-4 py-8 lg:px-6">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  World Clock Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Real-time timezone information for countries worldwide
                </p>
              </div>

              <div className="hidden lg:flex items-center space-x-4">
                <div className="flex items-center space-x-2 px-3 py-2 bg-muted/50 rounded-lg">
                  <Icon name="Clock" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Live updates
                  </span>
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/offline-mode')}
                  iconName="WifiOff"
                  iconPosition="left"
                  iconSize={16}
                >
                  Offline Mode
                </Button>
              </div>
            </div>

            {state.lastUpdated && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="RefreshCw" size={14} />
                <span>
                  Last updated: {state.lastUpdated.toLocaleTimeString()}
                </span>
              </div>
            )}
          </div>

          {state.error ? (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <Icon name="AlertCircle" size={48} className="mx-auto mb-4 text-error" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Unable to Load Data
                </h3>
                <p className="text-muted-foreground mb-6">
                  {state.error}
                </p>
                <Button
                  variant="default"
                  onClick={handleRetry}
                  iconName="RefreshCw"
                  iconPosition="left"
                  iconSize={16}
                >
                  Try Again
                </Button>
              </div>
            </div>
          ) : (
            <CountryList
              countries={state.filteredCountries}
              onCountrySelect={handleCountrySelect}
              searchQuery={state.searchQuery}
              isLoading={state.isLoading}
            />
          )}
        </div>
      </main>

      <GeolocationPrompt
        onAccept={handleGeolocationAccept}
        onDecline={handleGeolocationDecline}
        isVisible={state.showGeolocationPrompt}
      />

      <PWAInstallPrompt
        onInstall={handlePWAInstall}
        onDismiss={handlePWADismiss}
        isVisible={state.showPWAPrompt}
      />
    </div>
  );
};

export default WorldClockDashboard;
