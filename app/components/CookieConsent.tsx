'use client';

import { useState, useEffect } from 'react';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

export default function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    functional: false,
  });

  useEffect(() => {
    setMounted(true);
    const consent = localStorage.getItem('cookieConsent');
    setShowConsent(!consent);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('cookiePreferences', JSON.stringify({
      essential: true,
      analytics: true,
      marketing: true,
      functional: true,
    }));
    setShowConsent(false);
  };

  const handleDeny = () => {
    localStorage.setItem('cookieConsent', 'denied');
    localStorage.setItem('cookiePreferences', JSON.stringify({
      essential: true,
      analytics: false,
      marketing: false,
      functional: false,
    }));
    setShowConsent(false);
  };

  const handleCustomize = () => {
    setShowCustomize(true);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookieConsent', 'customized');
    localStorage.setItem('cookiePreferences', JSON.stringify(preferences));
    setShowCustomize(false);
    setShowConsent(false);
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'essential') return; // Essential cookies cannot be disabled
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!mounted || !showConsent) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white text-black z-50 shadow-lg border border-black rounded-xl overflow-hidden transition-all duration-300">
      <div className="p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm truncate">
              We use cookies to improve your experience.
              <a href="/cookie" target="_blank" rel="noopener noreferrer" className="underline ml-1 hover:text-gray-600">Learn more</a>
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={handleCustomize}
              className="p-2 hover:bg-gray-100 rounded transition-colors"
              aria-label="Customize cookie preferences"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </button>
            <button
              onClick={handleDeny}
              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-transparent border border-black text-black rounded hover:bg-black hover:text-white transition-colors text-xs sm:text-sm"
            >
              Deny
            </button>
            <button
              onClick={handleAccept}
              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors text-xs sm:text-sm"
            >
              Accept
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            showCustomize ? 'max-h-[500px] opacity-100 mt-3' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-gray-200 pt-3 space-y-3">
            <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
              <input
                type="checkbox"
                id="essential"
                checked={preferences.essential}
                disabled
                className="mt-0.5 w-4 h-4 cursor-not-allowed rounded"
              />
              <div className="flex-1">
                <label htmlFor="essential" className="font-semibold text-sm text-black block">
                  Essential
                </label>
                <p className="text-xs text-gray-600 mt-0.5">
                  Required for the site to function. Cannot be disabled.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
              <input
                type="checkbox"
                id="analytics"
                checked={preferences.analytics}
                onChange={() => togglePreference('analytics')}
                className="mt-0.5 w-4 h-4 cursor-pointer rounded"
              />
              <div className="flex-1">
                <label htmlFor="analytics" className="font-semibold text-sm text-black block cursor-pointer">
                  Analytics
                </label>
                <p className="text-xs text-gray-600 mt-0.5">
                  Help us understand how visitors use our site.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
              <input
                type="checkbox"
                id="marketing"
                checked={preferences.marketing}
                onChange={() => togglePreference('marketing')}
                className="mt-0.5 w-4 h-4 cursor-pointer rounded"
              />
              <div className="flex-1">
                <label htmlFor="marketing" className="font-semibold text-sm text-black block cursor-pointer">
                  Marketing
                </label>
                <p className="text-xs text-gray-600 mt-0.5">
                  Used for personalized advertisements.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 p-2 bg-gray-50 rounded">
              <input
                type="checkbox"
                id="functional"
                checked={preferences.functional}
                onChange={() => togglePreference('functional')}
                className="mt-0.5 w-4 h-4 cursor-pointer rounded"
              />
              <div className="flex-1">
                <label htmlFor="functional" className="font-semibold text-sm text-black block cursor-pointer">
                  Functional
                </label>
                <p className="text-xs text-gray-600 mt-0.5">
                  Remember your preferences and settings.
                </p>
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                onClick={() => setShowCustomize(false)}
                className="px-3 py-1.5 bg-transparent border border-black text-black rounded hover:bg-gray-100 transition-colors text-xs sm:text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePreferences}
                className="px-3 py-1.5 bg-black text-white rounded hover:bg-gray-800 transition-colors text-xs sm:text-sm"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
