'use client';

import { useState, useEffect } from 'react';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

export function useCookiePreferences() {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    functional: false,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('cookiePreferences');
    if (stored) {
      setPreferences(JSON.parse(stored));
    }
    setIsLoaded(true);
  }, []);

  const canRunAnalytics = () => {
    return preferences.analytics;
  };

  const canRunMarketing = () => {
    return preferences.marketing;
  };

  const canRunFunctional = () => {
    return preferences.functional;
  };

  return {
    preferences,
    isLoaded,
    canRunAnalytics,
    canRunMarketing,
    canRunFunctional,
  };
}
