import React, { useState } from "react";
import { cn } from "../../utils/cn";
import { SelectProvider } from "./Select/SelectContext";
import { SelectTrigger } from "./Select/SelectTrigger";
import { SelectContent } from "./Select/SelectContent";
import { SelectOption as SelectOptionItem } from "./Select/SelectOption";

/**
 * Represents an individual option within the Select component.
 */
export interface SelectOption {
    /** The underlying value of the option. */
    value: string | number;
    /** The text displayed for the option. */
    label: string;
    /** Whether the option is interactive. */
    disabled?: boolean;
    /** Optional secondary text to describe the option. */
    description?: string;
}

/**
 * Props for the Select component.
 * @interface SelectProps
 * @extends {Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'onChange' | 'defaultValue'>}
 */
export interface SelectProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'onChange' | 'defaultValue'> {
    /** Array of options available for selection. */
    options?: SelectOption[];
    /** The currently selected value(s). */
    value?: string | number | (string | number)[];
    /** The initial selected value(s) for uncontrolled mode. */
    defaultValue?: string | number | (string | number)[];
    /** Placeholder text shown when no option is selected. */
    placeholder?: string;
    /** Whether multiple options can be selected simultaneously. */
    multiple?: boolean;
    /** Whether the component is interactive. */
    disabled?: boolean;
    /** Whether the field is mandatory. */
    required?: boolean;
    /** Label displayed above the select trigger. */
    label?: string;
    /** Helper text displayed below the select trigger. */
    description?: string;
    /** Error message displayed below the trigger, highlights the trigger in red. */
    error?: string;
    /** Whether to show a search input for filtering options. */
    searchable?: boolean;
    /** Whether to show a clear button to reset the selection. */
    clearable?: boolean;
    /** Whether the component is in a loading state. */
    loading?: boolean;
    /** Form field name for the component. */
    name?: string;
    /** Callback triggered when the selected value(s) change. */
    onChange?: (value: any) => void;
    /** Callback triggered when the dropdown menu opens or closes. */
    onOpenChange?: (open: boolean) => void;
}

/**
 * A flexible select component that supports single/multiple selection, searching, and custom labels.
 * Designed to look like a standard form input but with advanced dropdown functionality.
 *
 * @component
 */
const Select = React.forwardRef<HTMLButtonElement, SelectProps>(({
    className,
    options = [],
    value,
    defaultValue,
    placeholder = "Select an option",
    multiple = false,
    disabled = false,
    required = false,
    label,
    description,
    error,
    searchable = false,
    clearable = false,
    loading = false,
    id,
    name,
    onChange,
    onOpenChange,
    ...props
}, ref) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [searchTerm, setSearchTerm] = useState<string>("");

    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

    const filteredOptions = searchable && searchTerm
        ? options.filter(option =>
            option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (option.value && option.value.toString().toLowerCase().includes(searchTerm.toLowerCase()))
        )
        : options;

    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        onOpenChange?.(open);
        if (!open) {
            setSearchTerm("");
        }
    };

    const handleValueChange = (newValue: any) => {
        onChange?.(newValue);
    };

    const contextValue = {
        isOpen,
        setIsOpen: handleOpenChange,
        value,
        multiple,
        onChange: handleValueChange,
        searchTerm,
        setSearchTerm,
        options,
        disabled,
    };

    return (
        <SelectProvider value={contextValue}>
            <div className={cn("relative", className)}>
                {label && (
                    <label
                        htmlFor={selectId}
                        className={cn(
                            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block",
                            error ? "text-destructive" : "text-foreground"
                        )}
                    >
                        {label}
                        {required && <span className="text-destructive ml-1">*</span>}
                    </label>
                )}

                <div className="relative">
                    <SelectTrigger
                        ref={ref}
                        id={selectId}
                        placeholder={placeholder}
                        loading={loading}
                        clearable={clearable}
                        error={error}
                        {...props}
                    />

                    <select
                        name={name}
                        value={Array.isArray(value) ? value.map(v => String(v)) : value ? String(value) : ''}
                        onChange={() => { }}
                        className="sr-only"
                        tabIndex={-1}
                        multiple={multiple}
                        required={required}
                    >
                        <option value="">Select...</option>
                        {options.map(option => (
                            <option key={option.value} value={String(option.value)}>
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <SelectContent searchable={searchable}>
                        {filteredOptions.length === 0 ? (
                            <div className="px-3 py-2 text-sm text-muted-foreground">
                                {searchTerm ? 'No options found' : 'No options available'}
                            </div>
                        ) : (
                            filteredOptions.map((option) => (
                                <SelectOptionItem key={option.value} option={option} />
                            ))
                        )}
                    </SelectContent>
                </div>

                {description && !error && (
                    <p className="text-sm text-muted-foreground mt-1">
                        {description}
                    </p>
                )}

                {error && (
                    <p className="text-sm text-destructive mt-1">
                        {error}
                    </p>
                )}
            </div>
        </SelectProvider>
    );
});

Select.displayName = "Select";

export default Select;



