'use client';

export default function HealthcareSupportArticle() {
  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: '#Ffffff' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        <style>{`
          p {
            font-family: var(--font-neutral-sans) !important;
          }
          h1, h2, h3 {
            font-family: var(--font-power-grotesque) !important;
          }
        `}</style>
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
            Healthcare Support
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Providing medical assistance and health education to communities in need across the region, with special focus on cancer awareness and support
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Our Healthcare Impact</h2>
          
          <p className="text-gray-700 mb-6">
            The Cecilia Kiogora Foundation recognizes that health is fundamental to community development. Our healthcare support programs focus on increasing access to medical services, promoting preventive care, and providing specialized support for cancer patients and their families. We work closely with local health facilities and medical professionals to deliver impactful health interventions.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-green-800 mb-2">Medical Camps Conducted</h3>
              <p className="text-4xl font-bold text-green-900 mb-2">25+</p>
              <p className="text-gray-700">Free medical screening camps across various communities</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-800 mb-2">Patients Served</h3>
              <p className="text-4xl font-bold text-blue-900 mb-2">2,000+</p>
              <p className="text-gray-700">Individuals accessed free medical services through our programs</p>
            </div>
          </div>
        </div>

        {/* Where We Helped */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Where the Foundation Helped</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Machakos County health outreach</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Machakos Town, Kangundo, and Mwala areas
              </p>
              <p className="text-gray-600">
                The foundation organized comprehensive medical camps in partnership with Machakos Level 5 Hospital. These camps provided free general health checkups, blood pressure screening, diabetes testing, and cancer screening for breast and cervical cancer. We also distributed basic medications and provided referrals for specialized treatment when needed.
              </p>
              <div className="mt-3 p-3 bg-green-50 rounded">
                <p className="text-sm text-green-800">
                  <strong>Impact:</strong> Screened 800+ community members, identified 45 cases requiring immediate medical attention, and facilitated treatment for 20 cancer patients through partner facilities.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Cancer patient support in Nairobi</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Kenyatta National Hospital and surrounding communities
              </p>
              <p className="text-gray-600">
                Through partnerships with Kenyatta National Hospital and private cancer centers, the foundation has supported cancer patients by covering treatment costs, providing transport to medical appointments, and offering nutritional support. We established a patient navigation system to help newly diagnosed patients understand their treatment options and access available resources.
              </p>
              <div className="mt-3 p-3 bg-blue-50 rounded">
                <p className="text-sm text-blue-800">
                  <strong>Impact:</strong> Supported 35 cancer patients with treatment costs, provided 200+ transport vouchers, and created a support network connecting patients with survivors for emotional support.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Maternal and child health programs</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Rural health centers in Kiambu County
              </p>
              <p className="text-gray-600">
                The foundation implemented maternal health programs focusing on antenatal care, safe delivery support, and postnatal care. We provided maternal health kits containing essential supplies for expectant mothers and partnered with local health facilities to ensure regular checkups. Child health initiatives included immunization drives and nutrition education for mothers.
              </p>
              <div className="mt-3 p-3 bg-purple-50 rounded">
                <p className="text-sm text-purple-800">
                  <strong>Impact:</strong> Supported 150 expectant mothers with maternal health kits, facilitated 200+ antenatal visits, and conducted child health education sessions reaching 300+ families.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Health education and awareness</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Community centers, schools, and churches across Nairobi
              </p>
              <p className="text-gray-600">
                The foundation conducts regular health education sessions covering topics such as cancer prevention, HIV/AIDS awareness, nutrition, hygiene, and mental health. These sessions are delivered by healthcare professionals and tailored to different audience groups including youth, women, and elderly community members.
              </p>
              <div className="mt-3 p-3 bg-orange-50 rounded">
                <p className="text-sm text-orange-800">
                  <strong>Impact:</strong> Conducted 50+ health education sessions reaching 1,500+ community members. Increased awareness about cancer screening by 60% in target communities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Healthcare Programs */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Key Healthcare Programs</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-pink-800">Cancer Screening</h3>
              </div>
              <p className="text-gray-700">
                Free cancer screening for breast, cervical, and prostate cancer in partnership with specialized hospitals and oncologists.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-purple-800">Patient Support</h3>
              </div>
              <p className="text-gray-700">
                Financial assistance, transport support, and nutritional supplements for cancer patients undergoing treatment.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-800">Medical Camps</h3>
              </div>
              <p className="text-gray-700">
                Regular free medical camps providing general checkups, screening, and basic treatment to underserved communities.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800">Health Education</h3>
              </div>
              <p className="text-gray-700">
                Community health education on disease prevention, nutrition, hygiene, and healthy lifestyle practices.
              </p>
            </div>
          </div>
        </div>

        {/* Partnerships */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Healthcare Partnerships</h2>
          
          <div className="space-y-4">
            <div className="flex items-start p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-1">Kenyatta National Hospital</h3>
                <p className="text-gray-700">Partnership for cancer patient support and medical camp coordination</p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-1">Machakos Level 5 Hospital</h3>
                <p className="text-gray-700">Collaboration for medical camps and specialized healthcare services</p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg aria-hidden="true" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-1">Kenya Network of Cancer Organizations (KENCO)</h3>
                <p className="text-gray-700">Strategic partnership for cancer awareness and patient support initiatives</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Support Healthcare Access</h2>
          <p className="text-black mb-6 max-w-2xl mx-auto">
            Your support can help us provide essential healthcare services to communities that need them most. Together, we can ensure that quality healthcare is accessible to all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block bg-[#2C3E4C] text-white px-8 py-3 rounded-lg font-semibold"
            >
              Support Healthcare Programs
            </a>
            <a
              href="/contact"
              className="inline-block bg-black border-2 border-white text-white px-8 py-3 rounded-lg font-semibold"
            >
              Partner With Us
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}