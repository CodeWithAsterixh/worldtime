import React from 'react';
import { ChevronDown, X } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { useSelectContext } from './SelectContext';
import Button from '../Button';

interface SelectTriggerProps {
  placeholder?: string;
  loading?: boolean;
  clearable?: boolean;
  error?: string;
  id?: string;
  className?: string;
}

/**
 * The trigger button for the Select component.
 * Displays the current selection and handles opening/closing the dropdown.
 */
export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ placeholder = 'Select an option', loading, clearable, error, id, className, ...props }, ref) => {
    const { isOpen, setIsOpen, value, multiple, options, disabled, onChange } = useSelectContext();

    const getSelectedDisplay = (): string => {
      if (!value || (Array.isArray(value) && value.length === 0)) return placeholder;

      if (multiple) {
        const valueArray = Array.isArray(value) ? value : [value];
        const selectedOptions = options.filter((opt) => valueArray.includes(opt.value));
        if (selectedOptions.length === 0) return placeholder;
        if (selectedOptions.length === 1) return selectedOptions[0].label;
        return `${selectedOptions.length} items selected`;
      }

      const selectedOption = options.find((opt) => opt.value === value);
      return selectedOption ? selectedOption.label : placeholder;
    };

    const handleToggle = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange(multiple ? [] : '');
    };

    const hasValue = multiple
      ? Array.isArray(value) && value.length > 0
      : value !== undefined && value !== '';

    return (
      <button
        ref={ref}
        id={id}
        type="button"
        className={cn(
          'flex h-10 w-full items-center justify-between rounded-md border border-input bg-white text-black px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-destructive focus:ring-destructive',
          !hasValue && 'text-muted-foreground',
          className
        )}
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        {...props}
      >
        <span className="truncate">{getSelectedDisplay()}</span>

        <div className="flex items-center gap-1">
          {loading && (
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          )}

          {clearable && hasValue && !loading && (
            <Button variant="ghost" size="icon" className="h-4 w-4" onClick={handleClear}>
              <X className="h-3 w-3" />
            </Button>
          )}

          <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
        </div>
      </button>
    );
  }
);

SelectTrigger.displayName = 'SelectTrigger';
