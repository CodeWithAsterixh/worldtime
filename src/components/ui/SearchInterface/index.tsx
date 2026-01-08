import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Input from '../Input';
import Icon from 'components/common/AppIcon';
import { SearchResult, SearchInterfaceProps } from './types';
import { MOCK_RESULTS } from './constants';
import SearchResultsList from './SearchResultsList';

/**
 * A comprehensive search interface for finding countries, cities, and timezones.
 * Includes debounced searching, keyboard navigation (arrow keys, enter, escape),
 * and click-away dismissal. Only visible on the main dashboard routes.
 *
 * @component
 * @param {SearchInterfaceProps} props - The props for the SearchInterface component.
 * @returns {JSX.Element | null} The rendered search interface or null if on an incompatible route.
 */
const SearchInterface = ({ 
  onSearch, 
  onResultSelect, 
  placeholder = "Search countries, cities, or timezones...",
  className = '' 
}: SearchInterfaceProps) => {
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Determines if the search interface should be displayed based on the current route.
   */
  const shouldShowSearch = location.pathname === '/world-clock-dashboard' || location.pathname === '/';

  /**
   * Effect to handle clicking outside the search interface to close the results dropdown.
   * 
   * @listens MouseEvent#mousedown
   */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /**
   * Effect to handle the debounced search logic.
   * Updates results state based on the search query after a 300ms delay.
   * 
   * @param {string} query - The current search input value.
   */
  useEffect(() => {
    if (query.trim()) {
      setIsSearching(true);
      
      const timer = setTimeout(() => {
        const filtered = MOCK_RESULTS.filter(
          result =>
            result.name.toLowerCase().includes(query.toLowerCase()) ||
            result.country.toLowerCase().includes(query.toLowerCase()) ||
            result.timezone.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
        setIsSearching(false);
        setShowResults(true);
        setHighlightedIndex(-1);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setResults([]);
      setShowResults(false);
      setIsSearching(false);
      setHighlightedIndex(-1);
    }
  }, [query]);

  /**
   * Handles changes to the search input field.
   * 
   * @param {React.ChangeEvent<HTMLInputElement>} e - The input change event.
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
  };

  /**
   * Handles selection of a search result.
   * Closes the dropdown and triggers the selection callback.
   * 
   * @param {SearchResult} result - The selected search result item.
   */
  const handleResultClick = (result: SearchResult) => {
    setQuery(result.name);
    setShowResults(false);
    setHighlightedIndex(-1);
    onResultSelect?.(result);
  };

  /**
   * Manages keyboard navigation within the search results.
   * Supports ArrowUp, ArrowDown, Enter, and Escape keys.
   * 
   * @param {React.KeyboardEvent} e - The keyboard event.
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showResults || results.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < results.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev > 0 ? prev - 1 : results.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && results[highlightedIndex]) {
          handleResultClick(results[highlightedIndex]);
        }
        break;
      case 'Escape':
        setShowResults(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  /**
   * Wraps matching parts of a text string with a highlight element.
   * Used to visually indicate search matches in the results dropdown.
   * 
   * @param {string} text - The full text to process.
   * @param {string} query - The search query to highlight within the text.
   * @returns {React.ReactNode} The processed text with highlight markers.
   */
  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index+1} className="bg-accent/30 text-accent-foreground rounded px-0.5">
          {part}
        </mark>
      ) : part
    );
  };

  if (!shouldShowSearch) {
    return null;
  }

  return (
    <div 
      ref={searchRef}
      className={`sticky top-16 z-90 bg-background/95 backdrop-blur-sm border-b border-border ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 lg:px-6">
        <div className="relative max-w-2xl mx-auto">
          <div className="relative">
            <Input
              ref={inputRef}
              type="search"
              placeholder={placeholder}
              value={query}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => query.trim() && setShowResults(true)}
              className="w-full pl-12 pr-12 h-12 text-base bg-surface shadow-elevation border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              {isSearching ? (
                <Icon name="Loader2" size={20} className="animate-spin" />
              ) : (
                <Icon name="Search" size={20} />
              )}
            </div>

            {query && (
              <button
                onClick={() => {
                  setQuery('');
                  setShowResults(false);
                  onSearch?.('');
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
              >
                <Icon name="X" size={20} />
              </button>
            )}
          </div>

          {showResults && (
            <SearchResultsList
              results={results}
              query={query}
              highlightedIndex={highlightedIndex}
              onSelect={handleResultClick}
              highlightMatch={highlightMatch}
            />
          )}
        </div>

        {query && (
          <div className="flex items-center justify-center mt-3 text-xs text-muted-foreground">
            <Icon name="Zap" size={14} className="mr-1" />
            <span>Press Enter to search • Use ↑↓ to navigate • Esc to close</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchInterface;
