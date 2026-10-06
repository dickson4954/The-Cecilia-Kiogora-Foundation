'use client';

import { useEffect } from 'react';
import { useCookiePreferences } from '../hooks/useCookiePreferences';

export default function AnalyticsLoader() {
  const { isLoaded, canRunAnalytics } = useCookiePreferences();

  useEffect(() => {
    if (!isLoaded) return;

    if (canRunAnalytics()) {
      // Load Google Analytics here
      // Example with Google Analytics 4:
      /*
      const script1 = document.createElement('script');
      script1.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX';
      script1.async = true;
      document.head.appendChild(script1);

      const script2 = document.createElement('script');
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX');
      `;
      document.head.appendChild(script2);
      */

      console.log('Analytics enabled - scripts would load here');
    } else {
      console.log('Analytics disabled by user preference');
    }
  }, [isLoaded, canRunAnalytics]);

  return null;
}
