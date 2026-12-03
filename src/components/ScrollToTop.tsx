import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Resets scroll on route change. */
export function ScrollToTop() {
  const location = useLocation();

  // location.key changes on every navigation, including re-clicking the current route.
  useEffect(() => {
    // Jump instantly even though the document opts into smooth scrolling.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.key]);

  return null;
}
