import React, { createContext, useContext } from 'react';
import { SelectOption } from '../Select';

/**
 * Interface for the Select context state.
 */
interface SelectContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  value: any;
  multiple: boolean;
  onChange: (value: any) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  options: SelectOption[];
  disabled: boolean;
}

const SelectContext = createContext<SelectContextValue | undefined>(undefined);

/**
 * Hook to use the Select context.
 * 
 * @throws {Error} If used outside of a SelectProvider.
 */
export const useSelectContext = () => {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error('useSelectContext must be used within a SelectProvider');
  }
  return context;
};

export const SelectProvider: React.FC<{
  value: SelectContextValue;
  children: React.ReactNode;
}> = ({ value, children }) => {
  return (
    <SelectContext.Provider value={value}>
      {children}
    </SelectContext.Provider>
  );
};
