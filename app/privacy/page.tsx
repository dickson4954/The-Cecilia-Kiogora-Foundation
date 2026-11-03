import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | The Cecilia Kiogora Foundation',
  description: 'Learn about The Cecilia Kiogora Foundation\'s privacy policy and how we protect your personal data in compliance with the Kenya Data Protection Act and GDPR.',
  keywords: ['privacy policy', 'data protection', 'GDPR', 'Kenya Data Protection Act', 'personal data'],
  openGraph: {
    title: 'Privacy Policy | The Cecilia Kiogora Foundation',
    description: 'Learn about our privacy policy and how we protect your personal data.',
    type: 'website',
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen py-20" style={{ backgroundColor: '#F8F4E8' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-8">Privacy Policy</h1>
          
          <div className="bg-white rounded-lg p-8 md:p-12 space-y-8">
            <section>
              <p className="text-black leading-relaxed">
                The Cecilia Kiogora Foundation (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting the privacy and personal data of our donors, beneficiaries, partners, and website visitors. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you interact with our foundation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Information We Collect</h2>
              <h3 className="text-xl font-semibold text-black mb-3">Personal Information</h3>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>Name and contact details (email, phone, address)</li>
                <li>Donation information and payment details</li>
                <li>Volunteer application information</li>
                <li>Communication preferences</li>
                <li>Demographic information (age, location, occupation)</li>
              </ul>
              
              <h3 className="text-xl font-semibold text-black mb-3 mt-6">Automatically Collected Information</h3>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>IP address and device information</li>
                <li>Browser type and operating system</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring websites</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
              <p className="text-black leading-relaxed mb-4">The Cecilia Kiogora Foundation uses your information for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>Processing donations and providing receipts</li>
                <li>Communicating about our programs and impact</li>
                <li>Managing volunteer applications and placements</li>
                <li>Sending newsletters and updates (with your consent)</li>
                <li>Improving our website and services</li>
                <li>Complying with legal and regulatory requirements</li>
                <li>Preventing fraud and ensuring security</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Sharing and Disclosure</h2>
              <p className="text-black leading-relaxed mb-4">We do not sell your personal data. We may share your information only in the following circumstances:</p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li><strong>Service Providers:</strong> With third-party service providers who assist us in operating our foundation (payment processors, email services, analytics providers)</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or government authority</li>
                <li><strong>Partners and Sponsors:</strong> With our partners and sponsors for program coordination (with your consent)</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
              <p className="text-black leading-relaxed">
                The Cecilia Kiogora Foundation implements appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, secure servers, access controls, and regular security assessments.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights Under Kenya Data Protection Act</h2>
              <p className="text-black leading-relaxed mb-4">Under the Kenya Data Protection Act, 2019, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>Access your personal data held by the foundation</li>
                <li>Request correction of inaccurate or incomplete data</li>
                <li>Request deletion of your personal data (right to be forgotten)</li>
                <li>Object to processing of your personal data</li>
                <li>Request restriction of processing</li>
                <li>Data portability (transfer your data to another organization)</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">GDPR Rights (EU Residents)</h2>
              <p className="text-black leading-relaxed mb-4">If you are a resident of the European Union, you have additional rights under the General Data Protection Regulation (GDPR):</p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>Right to be informed about data processing</li>
                <li>Right to access your personal data</li>
                <li>Right to rectification</li>
                <li>Right to erasure</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to object</li>
                <li>Rights related to automated decision-making and profiling</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">International Data Transfers</h2>
              <p className="text-black leading-relaxed">
                Your personal data may be transferred to and processed in countries other than Kenya. When we transfer your data internationally, we ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Children&apos;s Privacy</h2>
              <p className="text-black leading-relaxed">
                The Cecilia Kiogora Foundation&apos;s website and services are not directed to children under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected such information, we will take steps to delete it immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Retention</h2>
              <p className="text-black leading-relaxed">
                We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, unless required by law to retain it longer. Donation records are retained for accounting and regulatory purposes as required by Kenyan law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
              <p className="text-black leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-black leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, or if you wish to exercise your rights, please contact us:
              </p>
              <div className="mt-4 space-y-2 text-black">
                <p><strong>Email:</strong> info@ceciliakiogorafoundation.org</p>
                <p><strong>Phone:</strong> (+254) 0119009000</p>
                <p><strong>Address:</strong> Spurmall, off Thika Superhighway, First Floor F29, Nairobi, Kenya</p>
                <p><strong>Data Protection Officer:</strong> You may also direct data protection inquiries to our designated Data Protection Officer.</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
