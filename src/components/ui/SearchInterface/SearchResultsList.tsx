import React from 'react';
import Icon from 'components/common/AppIcon';
import { SearchResult } from './types';
import SearchResultItem from './SearchResultItem';

interface SearchResultsListProps {
  results: SearchResult[];
  query: string;
  highlightedIndex: number;
  onSelect: (result: SearchResult) => void;
  highlightMatch: (text: string, query: string) => React.ReactNode;
}

const SearchResultsList: React.FC<SearchResultsListProps> = ({
  results,
  query,
  highlightedIndex,
  onSelect,
  highlightMatch,
}) => {
  if (results.length === 0) {
    return (
      <div className="px-4 py-8 text-center text-muted-foreground">
        <Icon name="Search" size={24} className="mx-auto mb-2 opacity-50" />
        <p className="text-sm">No results found for "{query}"</p>
        <p className="text-xs mt-1">Try searching for a country, city, or timezone</p>
      </div>
    );
  }

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-lg shadow-elevation-lg max-h-80 overflow-y-auto">
      <div className="px-4 py-2 text-xs text-muted-foreground border-b border-border bg-muted/30">
        {results.length} result{results.length !== 1 ? 's' : ''} found
      </div>
      {results.map((result, index) => (
        <SearchResultItem
          key={result.id}
          result={result}
          index={index}
          highlightedIndex={highlightedIndex}
          query={query}
          onSelect={onSelect}
          highlightMatch={highlightMatch}
        />
      ))}
    </div>
  );
};

export default SearchResultsList;


