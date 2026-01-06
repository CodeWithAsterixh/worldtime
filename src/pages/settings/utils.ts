/**
 * Applies the specified theme to the document element.
 * 
 * @param {('light' | 'dark')} theme - The theme to apply.
 */
export const applyTheme = (theme: 'light' | 'dark'): void => {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

/**
 * Applies the specified color scheme to the document element by setting CSS variables.
 * 
 * @param {('blue' | 'green' | 'purple' | 'orange')} scheme - The color scheme to apply.
 */
export const applyColorScheme = (scheme: 'blue' | 'green' | 'purple' | 'orange'): void => {
  const root = document.documentElement;
  
  switch (scheme) {
    case 'green':
      root.style.setProperty('--color-primary', '#10B981');
      root.style.setProperty('--color-accent', '#8B5CF6');
      break;
    case 'purple':
      root.style.setProperty('--color-primary', '#8B5CF6');
      root.style.setProperty('--color-accent', '#F59E0B');
      break;
    case 'orange':
      root.style.setProperty('--color-primary', '#EA580C');
      root.style.setProperty('--color-accent', '#06B6D4');
      break;
    default: // blue
      root.style.setProperty('--color-primary', '#2563EB');
      root.style.setProperty('--color-accent', '#F59E0B');
  }
};
