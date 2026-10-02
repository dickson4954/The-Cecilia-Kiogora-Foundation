'use client';

import CancerStatsCircle from './CancerStatsCircle';

export default function CancerCareArticle() {
  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: '#F8F4E8' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
            Cancer Care in Kenya
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Understanding the cancer burden in Kenya and how The Cecilia Kiogora Foundation supports patients and families affected by cancer
          </p>
        </div>

        {/* Cancer Statistics Section */}
        <div className="rounded-lg shadow-lg p-6 md:p-8 mb-8" style={{ backgroundColor: '#F8F4E8' }}>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Cancer Statistics in Kenya</h2>
          
          <CancerStatsCircle
            annualCases={35867}
            annualDeaths={22888}
            cancerTypes={[
              { name: 'Breast Cancer', cases: 5822, percentage: '16.2%' },
              { name: 'Cervical Cancer', cases: 4294, percentage: '12.0%' },
              { name: 'Prostate Cancer', cases: 3601, percentage: '10.0%' },
              { name: 'Oesophageal Cancer', cases: 2532, percentage: '7.1%' },
              { name: 'Colorectal Cancer', cases: 2525, percentage: '7.0%' }
            ]}
          />
        </div>

        {/* Cancer Facilities Section */}
        <div className="rounded-lg shadow-lg p-6 md:p-8 mb-8" style={{ backgroundColor: '#F8F4E8' }}>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Cancer Treatment Facilities in Kenya</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 pl-4" style={{ borderColor: '#C85A32' }}>
              <h3 className="text-xl font-bold text-black mb-2">Kenyatta University Teaching, Referral & Research Hospital (KUTRRH)</h3>
              <p className="text-gray-700 mb-2">Location: Along Northern Bypass, Kahawa West, Nairobi</p>
              <p className="text-gray-600">
                Comprehensive Cancer Care Centre with state-of-the-art equipment including modern Linear Accelerator for precision radiotherapy. Provides surgery, chemotherapy, and radiotherapy. Can treat 60 patients daily with radiotherapy.
              </p>
            </div>

            <div className="border-l-4 pl-4" style={{ borderColor: '#DA9B38' }}>
              <h3 className="text-xl font-bold text-black mb-2">Aga Khan University Hospital, Nairobi</h3>
              <p className="text-gray-700 mb-2">Location: Nairobi, Kenya</p>
              <p className="text-gray-600">
                Regional Comprehensive Cancer Programme offering early detection, specialized diagnostics, chemotherapy, radiotherapy, and palliative care. Features a specialized Breast Centre and Brachytherapy for cervical cancer treatment.
              </p>
            </div>

            <div className="border-l-4 pl-4" style={{ borderColor: '#2C3E4C' }}>
              <h3 className="text-xl font-bold text-black mb-2">HCG CCK Cancer Centre</h3>
              <p className="text-gray-700 mb-2">Location: Shivachi Road, Parklands, Nairobi</p>
              <p className="text-gray-600">
                First private comprehensive cancer centre in East Africa. State-of-the-art technology for radiation therapy with world-class cancer treatment and oncologists with expansive knowledge.
              </p>
            </div>

            <div className="border-l-4 pl-4" style={{ borderColor: '#6C8293' }}>
              <h3 className="text-xl font-bold text-black mb-2">Jaramogi Oginga Odinga Teaching & Referral Hospital (JOOTRH)</h3>
              <p className="text-gray-700 mb-2">Location: Along Kisumu – Kakamega Road, Kisumu</p>
              <p className="text-gray-600">
                Level 6A National Teaching and Referral Hospital serving Western Kenya. Provides comprehensive cancer care including medical, surgical, and gynae-oncology plus palliative care. Features mobile &ldquo;Clinic on Wheels&rdquo; for community cancer screening.
              </p>
            </div>
          </div>
        </div>

        {/* Our Cancer Support Activities */}
        <div className="rounded-lg shadow-lg p-6 md:p-8 mb-8" style={{ backgroundColor: '#F8F4E8' }}>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Our Cancer Support Initiatives</h2>
          
          <p className="text-gray-700 mb-6">
            The Cecilia Kiogora Foundation is committed to supporting cancer patients and their families through various awareness and support activities. We believe in standing together with those affected by cancer and creating a supportive community.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-pink-800">Cancer Awareness Walks</h3>
              </div>
              <p className="text-gray-700">
                We organize and participate in cancer awareness walks to raise consciousness about early detection, prevention, and the importance of regular screening. These walks bring together survivors, families, and supporters.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-purple-800">Cancer Survivors Day</h3>
              </div>
              <p className="text-gray-700">
                We celebrate National Cancer Survivors Day to honor those who have survived cancer, inspire those recently diagnosed, and recognize the contributions of families and caregivers.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-800">Patient Support</h3>
              </div>
              <p className="text-gray-700">
                We provide emotional and practical support to cancer patients and their families, connecting them with resources, treatment facilities, and support groups throughout their journey.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800">Partnerships</h3>
              </div>
              <p className="text-gray-700">
                We collaborate with leading cancer treatment facilities and organizations to ensure our beneficiaries have access to quality care and support services.
              </p>
            </div>
          </div>
        </div>

        {/* Important Dates Section */}
        <div className="rounded-lg shadow-lg p-6 md:p-8 mb-8" style={{ backgroundColor: '#A3B899' }}>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Important Cancer Awareness Dates</h2>
          
          <div className="space-y-4">
            <div className="flex items-start p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg">
              <div className="w-16 h-16 bg-red-500 rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                <span className="text-white font-bold text-lg">Feb</span>
                <span className="text-white font-bold text-2xl">4</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-1">World Cancer Day</h3>
                <p className="text-gray-700">Global awareness day to raise awareness about cancer prevention, detection, and treatment. Theme 2026: &ldquo;United by Unique&rdquo;</p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
              <div className="w-16 h-16 bg-purple-500 rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                <span className="text-white font-bold text-lg">Jun</span>
                <span className="text-white font-bold text-2xl">6</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-1">National Cancer Survivors Day</h3>
                <p className="text-gray-700">Celebrated annually on the first Sunday of June. In 2026, the Kenya Network of Cancer Organizations (KENCO) organized a walk at Kenyatta National Hospital under the theme &ldquo;Celebrate Life: Walk for Affordable Cancer Care.&rdquo;</p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-pink-50 to-pink-100 rounded-lg">
              <div className="w-16 h-16 bg-pink-500 rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                <span className="text-white font-bold text-lg">Oct</span>
                <span className="text-white font-bold text-2xl">varies</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-1">Breast Cancer Awareness Month</h3>
                <p className="text-gray-700">October is dedicated to raising awareness about breast cancer, early detection, and supporting those affected by breast cancer.</p>
              </div>
            </div>

            <div className="flex items-start p-4 bg-gradient-to-r from-teal-50 to-teal-100 rounded-lg">
              <div className="w-16 h-16 bg-teal-500 rounded-lg flex flex-col items-center justify-center mr-4 flex-shrink-0">
                <span className="text-white font-bold text-lg">Nov</span>
                <span className="text-white font-bold text-2xl">varies</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-black mb-1">Cervical Cancer Awareness Month</h3>
                <p className="text-gray-700">November focuses on cervical cancer awareness, screening, and HPV vaccination to prevent cervical cancer.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="rounded-lg shadow-lg p-8 text-center" style={{ backgroundColor: '#F8F4E8' }}>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Join Us in the Fight Against Cancer</h2>
          <p className="text-black mb-6 max-w-2xl mx-auto">
            Your support can make a difference in the lives of cancer patients and their families. Together, we can raise awareness, provide support, and ensure access to quality cancer care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block bg-[#2C3E4C] text-white  px-8 py-3 rounded-lg font-semibold"
            >
              Donate to Support Cancer Care
            </a>
            <a
              href="/contact"
              className="inline-block bg-black border-2 border-white text-white px-8 py-3 rounded-lg font-semibold "
            >
              Get Involved
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}