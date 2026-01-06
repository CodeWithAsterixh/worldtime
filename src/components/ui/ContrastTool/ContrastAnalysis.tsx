import React from 'react';
import { meetsWCAGStandards, generateAccessibleSecondary } from 'utils/color';

interface ContrastAnalysisProps {
  primaryColor: string;
  selectedSecondary: string;
  targetBackground: string;
  primaryContrast: ReturnType<typeof meetsWCAGStandards>;
  secondaryContrast: ReturnType<typeof meetsWCAGStandards>;
  generatedColors: ReturnType<typeof generateAccessibleSecondary> | null;
}

const ContrastAnalysis: React.FC<ContrastAnalysisProps> = ({
  primaryColor,
  selectedSecondary,
  targetBackground,
  primaryContrast,
  secondaryContrast,
  generatedColors,
}) => {
  return (
    <div className="space-y-4">
      <h4 className="font-medium text-foreground">Contrast Analysis</h4>
      
      {/* Primary Color Analysis */}
      <div className="p-4 border border-border rounded-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div 
              className="w-8 h-8 rounded border border-border"
              style={{ backgroundColor: primaryColor }}
            />
            <div>
              <p className="text-sm font-medium text-foreground">Primary Color</p>
              <p className="text-xs text-muted-foreground font-mono">{primaryColor}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">
              {primaryContrast.ratio.toFixed(2)}:1
            </p>
            <div className="flex space-x-1">
              <span className={`text-xs px-2 py-1 rounded ${
                primaryContrast.passes ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {primaryContrast.passes ? 'AA ✓' : 'AA ✗'}
              </span>
              <span className={`text-xs px-2 py-1 rounded ${
                primaryContrast.ratio >= 7 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {primaryContrast.ratio >= 7 ? 'AAA ✓' : 'AAA ✗'}
              </span>
            </div>
          </div>
        </div>
        
        {/* Preview */}
        <div 
          className="p-3 rounded border"
          style={{ 
            backgroundColor: targetBackground,
            color: primaryColor 
          }}
        >
          <p className="text-sm font-medium">Sample text in primary color</p>
          <p className="text-xs opacity-80">This shows how the primary color looks on the target background</p>
        </div>
      </div>

      {/* Generated Secondary Color */}
      {generatedColors && (
        <div className="p-4 border border-border rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div 
                className="w-8 h-8 rounded border border-border"
                style={{ backgroundColor: selectedSecondary }}
              />
              <div>
                <p className="text-sm font-medium text-foreground">Generated Secondary</p>
                <p className="text-xs text-muted-foreground font-mono">{selectedSecondary}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">
                {secondaryContrast.ratio.toFixed(2)}:1
              </p>
              <div className="flex space-x-1">
                <span className={`text-xs px-2 py-1 rounded ${
                  generatedColors.meetsAA ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {generatedColors.meetsAA ? 'AA ✓' : 'AA ✗'}
                </span>
                <span className={`text-xs px-2 py-1 rounded ${
                  generatedColors.meetsAAA ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {generatedColors.meetsAAA ? 'AA ✓' : 'AA ✗'}
                </span>
              </div>
            </div>
          </div>
          
          {/* Preview */}
          <div 
            className="p-3 rounded border"
            style={{ 
              backgroundColor: targetBackground,
              color: selectedSecondary 
            }}
          >
            <p className="text-sm font-medium">Sample text in secondary color</p>
            <p className="text-xs opacity-80">This shows how the secondary color looks on the target background</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContrastAnalysis;

