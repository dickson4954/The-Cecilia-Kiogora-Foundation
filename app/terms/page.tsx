import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | The Cecilia Kiogora Foundation',
  description: 'Read the Terms of Service for The Cecilia Kiogora Foundation website, including donation policies, volunteer guidelines, and user conduct rules.',
  keywords: ['terms of service', 'terms and conditions', 'donation policy', 'volunteer agreement', 'legal terms'],
  openGraph: {
    title: 'Terms of Service | The Cecilia Kiogora Foundation',
    description: 'Read our Terms of Service including donation policies and volunteer guidelines.',
    type: 'website',
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen py-20" style={{ backgroundColor: ' #F8F4E8' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-8">Terms of Service</h1>

          <div className="bg-white rounded-lg p-8 md:p-12 space-y-8">
            <section>
              <p className="text-black leading-relaxed">
                Welcome to the Cecilia Kiogora Foundation website. By accessing or using our website and services, you agree to be bound by these Terms of Service (&quot;Terms&quot;). Please read these Terms carefully before using our platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">About the Cecilia Kiogora Foundation</h2>
              <p className="text-black leading-relaxed">
                The Cecilia Kiogora Foundation is a non-profit organization registered in Kenya, dedicated to making a difference in our community through dedicated service and commitment. Our mission is to support community development, education, healthcare initiatives, and social welfare programs across Kenya and beyond.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Acceptance of Terms</h2>
              <p className="text-black leading-relaxed">
                By accessing our website, donating, volunteering, or otherwise engaging with the Cecilia Kiogora Foundation, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, please do not use our website or services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Donations and Contributions</h2>
              <h3 className="text-xl font-semibold text-black mb-3">Voluntary Contributions</h3>
              <p className="text-black leading-relaxed">
                All donations to the Cecilia Kiogora Foundation are voluntary and non-refundable unless otherwise specified by law or agreed upon in writing. Donations are used to support our charitable programs and operational expenses as outlined in our mission.
              </p>

              <h3 className="text-xl font-semibold text-black mb-3 mt-6">Donation Methods</h3>
              <p className="text-black leading-relaxed">
                We accept donations through various channels including M-Pesa, bank transfers (Family Bank), and credit/debit cards (Visa/Mastercard). By making a donation, you confirm that you are authorized to use the payment method and that the donation does not violate any applicable laws.
              </p>

              <h3 className="text-xl font-semibold text-black mb-3 mt-6">Tax Deductibility</h3>
              <p className="text-black leading-relaxed">
                Donations to the Cecilia Kiogora Foundation may be tax-deductible in accordance with Kenyan tax laws and applicable international tax regulations. Please consult with your tax advisor regarding the deductibility of your contribution.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Volunteer Services</h2>
              <p className="text-black leading-relaxed mb-4">
                Volunteers who wish to contribute their time and skills to the Cecilia Kiogora Foundation must:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>Complete the volunteer application process accurately</li>
                <li>Comply with all foundation policies and procedures</li>
                <li>Maintain confidentiality of beneficiary information</li>
                <li>Represent the foundation professionally at all times</li>
                <li>Complete assigned responsibilities with due diligence</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">User Conduct and Responsibilities</h2>
              <p className="text-black leading-relaxed mb-4">Users of our website agree to:</p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>Use the website for lawful purposes only</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Not post or transmit harmful, offensive, or illegal content</li>
                <li>Respect the rights and dignity of other users and beneficiaries</li>
                <li>Not impersonate the Cecilia Kiogora Foundation or its representatives</li>
                <li>Not use our platform for fraudulent or deceptive activities</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Intellectual Property</h2>
              <p className="text-black leading-relaxed mb-4">
                All content on the Cecilia Kiogora Foundation website, including but not limited to text, images, logos, graphics, and software, is the property of the foundation or its licensors and is protected by copyright and other intellectual property laws.
              </p>
              <p className="text-black leading-relaxed">
                You may not reproduce, modify, distribute, or create derivative works from our content without prior written permission from the Cecilia Kiogora Foundation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Privacy and Data Protection</h2>
              <p className="text-black leading-relaxed">
                Your use of our website is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information. By using our services, you consent to the collection and use of your information as described in our Privacy Policy, in compliance with the Kenya Data Protection Act, 2019 and applicable international data protection laws including GDPR.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Limitation of Liability</h2>
              <p className="text-black leading-relaxed">
                The Cecilia Kiogora Foundation shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or services. To the maximum extent permitted by law, our total liability shall not exceed the amount of any donation you have made to the foundation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Indemnification</h2>
              <p className="text-black leading-relaxed">
                You agree to indemnify and hold harmless the Cecilia Kiogora Foundation, its directors, officers, employees, and volunteers from any claims, damages, or expenses arising from your use of our website or services, or your violation of these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Governing Law and Jurisdiction</h2>
              <p className="text-black leading-relaxed mb-4">
                These Terms shall be governed by and construed in accordance with the laws of the Republic of Kenya. Any disputes arising from these Terms or your use of our services shall be subject to the exclusive jurisdiction of the courts of Kenya.
              </p>
              <p className="text-black leading-relaxed">
                For international users, these Terms are also intended to comply with applicable international laws and regulations. However, where there is a conflict between these Terms and mandatory local laws, the local laws shall prevail to the extent of such conflict.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Kenyan Legal Compliance</h2>
              <p className="text-black leading-relaxed mb-4">
                The Cecilia Kiogora Foundation complies with all applicable Kenyan laws and regulations, including but not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-black">
                <li>The Non-Governmental Organizations Coordination Act</li>
                <li>The Kenya Data Protection Act, 2019</li>
                <li>The Public Benefits Organizations Act</li>
                <li>The Companies Act (where applicable)</li>
                <li>The Anti-Corruption and Economic Crimes Act</li>
                <li>The Proceeds of Crime and Anti-Money Laundering Act</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Modifications to Terms</h2>
              <p className="text-black leading-relaxed">
                The Cecilia Kiogora Foundation reserves the right to modify these Terms at any time. We will notify users of material changes by posting the updated Terms on our website. Your continued use of our services after such changes constitutes acceptance of the modified Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Termination</h2>
              <p className="text-black leading-relaxed">
                We reserve the right to suspend or terminate your access to our website and services at any time, without prior notice, for any reason, including but not limited to violation of these Terms or applicable laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Severability</h2>
              <p className="text-black leading-relaxed">
                If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. The invalid or unenforceable provision shall be replaced with a valid provision that most closely reflects the original intent of the parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Entire Agreement</h2>
              <p className="text-black leading-relaxed">
                These Terms, together with our Privacy Policy and any other legal notices published on our website, constitute the entire agreement between you and the Cecilia Kiogora Foundation regarding your use of our website and services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Contact Information</h2>
              <p className="text-black leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="mt-4 space-y-2 text-black">
                <p><strong>Email:</strong> info@ceciliakiogorafoundation.org</p>
                <p><strong>Phone:</strong> (+254) 0119009000</p>
                <p><strong>Address:</strong> Spurmall, off Thika Superhighway, First Floor F29, Nairobi, Kenya</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-black mb-4">Acknowledgment</h2>
              <p className="text-black leading-relaxed">
                By using the Cecilia Kiogora Foundation website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. You also acknowledge that the foundation operates as a charitable organization and that your support helps us achieve our mission of serving communities in Kenya and beyond.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
