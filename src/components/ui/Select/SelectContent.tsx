import { Search } from 'lucide-react';
import React from 'react';
import Input from '../Input';
import { useSelectContext } from './SelectContext';

interface SelectContentProps {
  searchable?: boolean;
  children?: React.ReactNode;
}

/**
 * The dropdown content for the Select component.
 * Handles searching and rendering the list of options.
 */
export const SelectContent: React.FC<SelectContentProps> = ({ searchable, children }) => {
  const { isOpen, searchTerm, setSearchTerm } = useSelectContext();

  if (!isOpen) return null;

  return (
    <div className="absolute z-50 w-full mt-1 bg-white text-black border border-border rounded-md shadow-md">
      {searchable && (
        <div className="p-2 border-b">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search options..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
      )}

      <div className="py-1 max-h-60 overflow-auto">
        {children}
      </div>
    </div>
  );
};
