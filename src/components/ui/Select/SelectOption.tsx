import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { useSelectContext } from './SelectContext';
import { SelectOption as SelectOptionType } from '../Select';

interface SelectOptionProps {
  option: SelectOptionType;
}

/**
 * An individual option within the Select dropdown.
 */
export const SelectOption: React.FC<SelectOptionProps> = ({ option }) => {
  const { value, multiple, onChange, setIsOpen, setSearchTerm } = useSelectContext();

  const isSelected = (optionValue: string | number): boolean => {
    if (multiple) {
      const valueArray = Array.isArray(value) ? value : [];
      return valueArray.includes(optionValue);
    }
    return value === optionValue;
  };

  const handleSelect = () => {
    if (option.disabled) return;

    if (multiple) {
      const currentValue = Array.isArray(value) ? value : [];
      const updatedValue = currentValue.includes(option.value)
        ? currentValue.filter((v: any) => v !== option.value)
        : [...currentValue, option.value];
      onChange(updatedValue);
    } else {
      onChange(option.value);
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <div
      role="option"
      tabIndex={option.disabled ? -1 : 0}
      aria-selected={isSelected(option.value)}
      aria-disabled={option.disabled}
      className={cn(
        'relative flex cursor-pointer select-none items-center rounded-sm px-3 py-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
        isSelected(option.value) && 'bg-primary text-primary-foreground',
        option.disabled && 'pointer-events-none opacity-50'
      )}
      onClick={handleSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleSelect();
        }
      }}
    >
      <span className="flex-1">{option.label}</span>
      {multiple && isSelected(option.value) && <Check className="h-4 w-4" />}
      {option.description && (
        <span className="text-xs text-muted-foreground ml-2">{option.description}</span>
      )}
    </div>
  );
};
