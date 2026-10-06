'use client';

import { useState } from 'react';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

export function useCookiePreferences() {
  const [preferences] = useState<CookiePreferences>(() => {
    if (typeof window === 'undefined') {
      return {
        essential: true,
        analytics: false,
        marketing: false,
        functional: false,
      };
    }
    const stored = localStorage.getItem('cookiePreferences');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      essential: true,
      analytics: false,
      marketing: false,
      functional: false,
    };
  });
  const [isLoaded] = useState(true);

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
