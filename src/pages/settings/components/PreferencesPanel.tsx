import React from 'react';
import { SettingsState } from '../types';
import Icon from 'components/common/AppIcon';
import Button from 'components/ui/Button';
import { REFRESH_INTERVAL_OPTIONS } from '../constants';

/**
 * Props for the PreferencesPanel component.
 * @interface PreferencesPanelProps
 */
interface PreferencesPanelProps {
  /** The current user preferences state. */
  preferences: SettingsState['preferences'];
  /** Callback triggered when a preference value is changed. */
  onPreferenceChange: (key: keyof SettingsState['preferences'], value: any) => void;
}

/**
 * A panel that allows users to customize their application preferences.
 * Includes settings for time format, automatic location detection, and data refresh intervals.
 *
 * @component
 * @param {PreferencesPanelProps} props - The props for the PreferencesPanel component.
 * @returns {JSX.Element} The rendered preferences panel.
 */
const PreferencesPanel = ({ preferences, onPreferenceChange }: PreferencesPanelProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3 mb-4">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="Settings" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Preferences</h3>
          <p className="text-sm text-muted-foreground">
            Customize your WorldTime Pro experience
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Time Format */}
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <Icon name="Clock" size={20} className="text-primary" />
              <div>
                <h4 className="font-medium text-foreground">Time Format</h4>
                <p className="text-sm text-muted-foreground">
                  Choose 12-hour or 24-hour format
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant={preferences.timeFormat === '12' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onPreferenceChange('timeFormat', '12')}
              className="flex-1"
            >
              12 Hour (2:30 PM)
            </Button>
            <Button
              variant={preferences.timeFormat === '24' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onPreferenceChange('timeFormat', '24')}
              className="flex-1"
            >
              24 Hour (14:30)
            </Button>
          </div>
        </div>

        {/* Auto Location */}
        <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Navigation" size={20} className="text-primary" />
            <div>
              <h4 className="font-medium text-foreground">Auto Location Detection</h4>
              <p className="text-sm text-muted-foreground">
                Automatically detect and update your timezone
              </p>
            </div>
          </div>
          
          <button
            onClick={() => onPreferenceChange('autoLocation', !preferences.autoLocation)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              preferences.autoLocation ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                preferences.autoLocation ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Refresh Interval */}
        <div className="p-4 bg-surface border border-border rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="RefreshCcw" size={20} className="text-primary" />
            <div>
              <h4 className="font-medium text-foreground">Refresh Interval</h4>
              <p className="text-sm text-muted-foreground">
                How often to update timezone data
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {REFRESH_INTERVAL_OPTIONS.map((option) => (
              <Button
                key={option.value}
                variant={preferences.refreshInterval === option.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => onPreferenceChange('refreshInterval', option.value)}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreferencesPanel;


