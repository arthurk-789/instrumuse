import { useEffect } from 'react';
import { useLocation } from 'react-router';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Run after the route renders and the browser has handled history restoration.
    const frame = window.requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1);
      let anchor = document.getElementById(hash);

      if (!anchor && hash) {
        try {
          anchor = document.getElementById(decodeURIComponent(hash));
        } catch {
          // An invalid fragment should not prevent the page from opening at the top.
        }
      }

      if (anchor) anchor.scrollIntoView({ block: 'start', behavior: 'instant' });
      else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
