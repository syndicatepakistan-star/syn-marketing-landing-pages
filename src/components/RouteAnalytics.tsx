import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEngaged, trackPageView } from "@/lib/analytics";

const ENGAGED_SECONDS = 10;

/** Pushes `landing_page_view` on every route change, then `landing_engaged_10s` once per page. */
export function RouteAnalytics() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackPageView(pathname);

    // Count only seconds when the tab is visible.
    let seconds = 0;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      if (seconds < ENGAGED_SECONDS) return;
      window.clearInterval(timer);
      trackEngaged(pathname);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [pathname]);
  return null;
}
