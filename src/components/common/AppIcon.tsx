import React from 'react';
import * as LucideIcons from 'lucide-react';
import { HelpCircle, LucideProps } from 'lucide-react';

/**
 * Props for the Icon component.
 * @interface IconProps
 * @extends {Omit<LucideProps, 'size'>}
 */
interface IconProps extends Omit<LucideProps, 'size'> {
    /** The name of the Lucide icon to display (e.g., 'clock' or 'Clock'). Supports kebab-case. */
    name: string | keyof typeof LucideIcons;
    /** The size of the icon in pixels. Defaults to 24. */
    size?: number;
    /** The color of the icon. Defaults to 'currentColor'. */
    color?: string;
    /** Additional CSS classes to apply to the icon. */
    className?: string;
    /** The stroke width of the icon. Defaults to 2. */
    strokeWidth?: number;
}

/**
 * A dynamic icon component that renders a Lucide icon based on the provided name.
 * Automatically handles kebab-case to PascalCase conversion for icon names.
 * Falls back to a HelpCircle icon if the specified icon name is not found.
 *
 * @example
 * ```tsx
 * <Icon name="clock" size={20} color="blue" />
 * ```
 *
 * @param {IconProps} props - The props for the icon component.
 * @returns {JSX.Element} The rendered Lucide icon or a fallback.
 */
function Icon({
    name,
    size = 24,
    color = "currentColor",
    className = "",
    strokeWidth = 2,
    ...props
}: IconProps) {
    const formattedName = typeof name === 'string' ? name.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('')
        : name;
    const IconComponent = LucideIcons[formattedName as keyof typeof LucideIcons] as React.ComponentType<LucideProps>;

    if (!IconComponent) {
        return (
            <HelpCircle
                size={size}
                color="gray"
                strokeWidth={strokeWidth}
                className={className}
                {...props}
            />
        );
    }

    return (
        <IconComponent
            size={size}
            color={color}
            strokeWidth={strokeWidth}
            className={className}
            {...props}
        />
    );
}

export default Icon;


