import React from 'react';
import { SearchResult } from './types';

interface SearchResultItemProps {
  result: SearchResult;
  index: number;
  highlightedIndex: number;
  query: string;
  onSelect: (result: SearchResult) => void;
  highlightMatch: (text: string, query: string) => React.ReactNode;
}

const SearchResultItem: React.FC<SearchResultItemProps> = ({
  result,
  index,
  highlightedIndex,
  query,
  onSelect,
  highlightMatch,
}) => {
  return (
    <button
      onClick={() => onSelect(result)}
      className={`w-full px-4 py-3 text-left hover:bg-muted/50 transition-smooth border-b border-border/30 last:border-b-0 ${
        index === highlightedIndex ? 'bg-muted/70' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-xl">{result.flag}</span>
          <div>
            <div className="font-medium text-foreground">
              {highlightMatch(result.name, query)}
            </div>
            <div className="text-sm text-muted-foreground">
              {highlightMatch(result.country, query)}
            </div>
          </div>
        </div>
        <div className="text-sm font-mono text-muted-foreground">
          {highlightMatch(result.timezone, query)}
        </div>
      </div>
    </button>
  );
};

export default SearchResultItem;


