import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * A utility component that automatically scrolls the window to the top whenever the route changes.
 * This component does not render any visible UI.
 * 
 * @returns {null} Always returns null as it's a behavior-only component.
 */
const ScrollToTop = (): null => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;


