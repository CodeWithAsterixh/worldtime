/**
 * Props for the ContrastTool component.
 * @interface ContrastToolProps
 */
export interface ContrastToolProps {
  /** The primary hex color to analyze and generate secondary colors for. */
  primaryColor: string;
  /** Callback function triggered when a new secondary color is selected or generated. */
  onSecondaryColorChange: (color: string) => void;
  /** Additional CSS classes to apply to the tool container. */
  className?: string;
}

/**
 * Defines the type of background the colors will be displayed on.
 */
export type BackgroundType = 'light' | 'dark';
