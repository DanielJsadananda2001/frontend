// src/hooks/useDisableBackAndForward.ts
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useDisableBackAndForward() {
  const location = useLocation();

  useEffect(() => {
    // Push current state so back/forward won't work
    window.history.pushState(null, '', window.location.href);

    const onPopState = () => {
      // Whenever back or forward is triggered, push the current location again
      window.history.pushState(null, '', window.location.href);
    };

    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, [location]);
}
