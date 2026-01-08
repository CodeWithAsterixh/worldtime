import React from 'react';
import Button from '../Button';
import { BackgroundType } from './types';

interface BackgroundSelectionProps {
  backgroundType: BackgroundType;
  onBackgroundTypeChange: (type: BackgroundType) => void;
}

const BackgroundSelection: React.FC<BackgroundSelectionProps> = ({
  backgroundType,
  onBackgroundTypeChange,
}) => {
  return (
    <div className="space-y-3">
      <label htmlFor="background-type" className="text-sm font-medium text-foreground">Target Background</label>
      <div className="flex space-x-2">
        <Button
          variant={backgroundType === 'light' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onBackgroundTypeChange('light')}
          iconName="Sun"
          iconPosition="left"
          iconSize={16}
        >
          Light
        </Button>
        <Button
          variant={backgroundType === 'dark' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onBackgroundTypeChange('dark')}
          iconName="Moon"
          iconPosition="left"
          iconSize={16}
        >
          Dark
        </Button>
      </div>
    </div>
  );
};

export default BackgroundSelection;

