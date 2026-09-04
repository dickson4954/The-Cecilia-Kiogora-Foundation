'use client';

import { useState } from 'react';

export default function CookiePage() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = async (text: string, item: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(item);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#F8F4E8' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-8">Cookie Policy</h1>

          <div className="bg-white rounded-lg p-8 md:p-12 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Last Updated: August 2026</h2>
              <p className="text-black leading-relaxed">
                The Cecilia Kiogora Foundation (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) uses cookies and similar technologies on our website to enhance your browsing experience, analyze site traffic, and improve our services. This Cookie Policy explains how we use cookies and your choices regarding their use.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">What Are Cookies?</h2>
              <p className="text-black leading-relaxed">
                Cookies are small text files that are stored on your device when you visit a website. They help the website remember information about your visit, such as your preferences and login details, to provide a more personalized experience on subsequent visits.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Types of Cookies We Use</h2>
              <h3 className="text-xl font-semibold text-black mb-3">Essential Cookies</h3>
              <p className="text-black leading-relaxed mb-4">
                These cookies are necessary for the website to function properly. They enable basic functions like page navigation, access to secure areas, and authentication. Without these cookies, the website cannot operate correctly.
              </p>

              <h3 className="text-xl font-semibold text-black mb-3 mt-6">Performance Cookies</h3>
              <p className="text-black leading-relaxed mb-4">
                These cookies help us understand how visitors interact with our website by collecting information about pages visited, time spent on pages, and error messages. This information helps us improve the performance and user experience of our website.
              </p>

              <h3 className="text-xl font-semibold text-black mb-3 mt-6">Functional Cookies</h3>
              <p className="text-black leading-relaxed mb-4">
                These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings. They may be set by us or by third-party providers whose services we have added to our pages.
              </p>

              <h3 className="text-xl font-semibold text-black mb-3 mt-6">Targeting/Advertising Cookies</h3>
              <p className="text-black leading-relaxed">
                These cookies track your browsing habits across websites to show you relevant advertisements based on your interests. They may be used by advertising networks to deliver ads that are more relevant to you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">How We Use Cookies</h2>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>To remember your preferences and settings</li>
                <li>To analyze website traffic and usage patterns</li>
                <li>To improve website performance and functionality</li>
                <li>To provide personalized content and recommendations</li>
                <li>To enhance security and prevent fraud</li>
                <li>To comply with legal and regulatory requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Third-Party Cookies</h2>
              <p className="text-black leading-relaxed mb-4">
                We may allow third-party service providers to place cookies on your device for the purposes described above. These third parties include:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>Analytics providers (e.g., Google Analytics)</li>
                <li>Social media platforms (e.g., Facebook, Instagram)</li>
                <li>Payment processors (e.g., M-Pesa, card processors)</li>
                <li>Advertising networks</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Managing Cookies</h2>
              <p className="text-black leading-relaxed mb-4">
                You can control and manage cookies in various ways:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li><strong>Browser Settings:</strong> Most web browsers allow you to control cookies through their settings. You can block all cookies, accept only certain types, or delete existing cookies.</li>
                <li><strong>Cookie Consent Banner:</strong> Our website may display a cookie consent banner that allows you to accept or reject non-essential cookies.</li>
                <li><strong>Opt-Out Links:</strong> Some third-party services provide opt-out mechanisms for their tracking cookies.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Browser-Specific Instructions</h2>
              <p className="text-black leading-relaxed mb-4">
                For detailed instructions on how to manage cookies in your specific browser, please refer to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li><strong>Chrome:</strong> chrome://settings/cookies</li>
                <li><strong>Firefox:</strong> about:preferences#privacy</li>
                <li><strong>Safari:</strong> Safari &gt; Preferences &gt; Privacy</li>
                <li><strong>Edge:</strong> edge://settings/cookies</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Cookie Lifespan</h2>
              <p className="text-black leading-relaxed">
                Cookies can be classified by their lifespan:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li><strong>Session Cookies:</strong> These are temporary cookies that are deleted when you close your browser.</li>
                <li><strong>Persistent Cookies:</strong> These remain on your device for a set period or until you delete them manually.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Updates to This Cookie Policy</h2>
              <p className="text-black leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in our cookie practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the new policy on our website and updating the &quot;Last Updated&quot; date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Contact Us</h2>
              <p className="text-black leading-relaxed">
                If you have any questions about this Cookie Policy or our use of cookies, please contact us:
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-black"><strong>Email:</strong> info@ceciliakiogorafoundation.org</span>
                  <button
                    onClick={() => handleCopy('info@ceciliakiogorafoundation.org', 'email')}
                    className="text-black hover:text-gray-700 transition-colors"
                    title="Copy email"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  </button>
                  {copiedItem === 'email' && (
                    <span className="text-black text-sm font-medium animate-pulse">Copied!</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-black"><strong>Phone:</strong> (+254) 0119009000</span>
                  <button
                    onClick={() => handleCopy('+254 0119009000', 'phone')}
                    className="text-black hover:text-gray-700 transition-colors"
                    title="Copy phone"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  </button>
                  {copiedItem === 'phone' && (
                    <span className="text-black text-sm font-medium animate-pulse">Copied!</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-black"><strong>Address:</strong> Spurmall, off Thika Superhighway, First Floor F29, Nairobi, Kenya</span>
                  <button
                    onClick={() => handleCopy('Spurmall, off Thika Superhighway, First Floor F29, Nairobi, Kenya', 'address')}
                    className="text-black hover:text-gray-700 transition-colors"
                    title="Copy address"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  </button>
                  {copiedItem === 'address' && (
                    <span className="text-black text-sm font-medium animate-pulse">Copied!</span>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
