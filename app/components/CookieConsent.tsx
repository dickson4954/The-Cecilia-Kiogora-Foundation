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
    <>
      <div className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white text-black p-4 sm:p-6 z-50 shadow-lg border border-black rounded-xl">
        <div className="container mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-sm sm:text-base">
                We use cookies to improve your experience. By continuing to use this site, you agree to our use of cookies.
                <a href="/cookie" target="_blank" rel="noopener noreferrer" className="underline ml-2 hover:text-gray-600">Learn more</a>
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0 flex-wrap">
              <button
                onClick={handleCustomize}
                className="px-4 py-2 sm:px-6 sm:py-2 bg-transparent border border-black text-black rounded hover:bg-gray-100 transition-colors text-sm sm:text-base"
              >
                Customize
              </button>
              <button
                onClick={handleDeny}
                className="px-4 py-2 sm:px-6 sm:py-2 bg-transparent border border-black text-black rounded hover:bg-black hover:text-white transition-colors text-sm sm:text-base"
              >
                Deny
              </button>
              <button
                onClick={handleAccept}
                className="px-4 py-2 sm:px-6 sm:py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors text-sm sm:text-base"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      </div>

      {showCustomize && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <h2 className="text-2xl font-bold mb-6">Cookie Preferences</h2>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded">
                <input
                  type="checkbox"
                  id="essential"
                  checked={preferences.essential}
                  disabled
                  className="mt-1 w-5 h-5 cursor-not-allowed rounded-full"
                />
                <div className="flex-1">
                  <label htmlFor="essential" className="font-semibold text-black block">
                    Essential Cookies
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Required for the site to function properly. These cannot be disabled.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded">
                <input
                  type="checkbox"
                  id="analytics"
                  checked={preferences.analytics}
                  onChange={() => togglePreference('analytics')}
                  className="mt-1 w-5 h-5 cursor-pointer rounded-full"
                />
                <div className="flex-1">
                  <label htmlFor="analytics" className="font-semibold text-black block cursor-pointer">
                    Analytics Cookies
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Help us understand how visitors use our site by collecting anonymous data.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded">
                <input
                  type="checkbox"
                  id="marketing"
                  checked={preferences.marketing}
                  onChange={() => togglePreference('marketing')}
                  className="mt-1 w-5 h-5 cursor-pointer rounded-full"
                />
                <div className="flex-1">
                  <label htmlFor="marketing" className="font-semibold text-black block cursor-pointer">
                    Marketing Cookies
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Used to deliver personalized advertisements and track marketing campaigns.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded">
                <input
                  type="checkbox"
                  id="functional"
                  checked={preferences.functional}
                  onChange={() => togglePreference('functional')}
                  className="mt-1 w-5 h-5 cursor-pointer rounded-full"
                />
                <div className="flex-1">
                  <label htmlFor="functional" className="font-semibold text-black block cursor-pointer">
                    Functional Cookies
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Remember your preferences and settings to enhance your experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCustomize(false)}
                className="px-4 py-2 bg-transparent border border-black text-black rounded hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePreferences}
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
