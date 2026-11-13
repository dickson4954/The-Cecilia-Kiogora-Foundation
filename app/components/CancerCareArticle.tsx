'use client';

import CancerStatsCircle from './CancerStatsCircle';
import Image from 'next/image';

export default function CancerCareArticle() {
  return (
    <div className="min-h-screen w-full animate-fade-in" style={{ backgroundColor: '#F8F4E8' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-16 md:pt-20 pb-12 md:pb-16">
        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fade-in {
            animation: fadeIn 0.6s ease-out;
          }

          p {
            font-family: var(--font-neutral-sans) !important;
          }
          h1, h2, h3 {
            font-family: var(--font-power-grotesque) !important;
          }
        `}</style>
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
            Cancer Care in Kenya
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-6">
            Understanding the cancer burden in Kenya and how The Cecilia Kiogora Foundation supports patients and families affected by cancer
          </p>
          
          {/* Share Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className="text-sm font-semibold text-gray-600 mr-2">Share:</span>
            
            {/* X (Twitter) */}
            <a
              href="https://twitter.com/intent/tweet?text=Cancer%20Care%20in%20Kenya%20-%20Understanding%20the%20cancer%20burden%20and%20how%20The%20Cecilia%20Kiogora%20Foundation%20supports%20patients%20and%20families%20affected%20by%20cancer&url=https://ceciliakiogorafoundation.org/cancer-care"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black hover:bg-gray-800 transition-colors"
              aria-label="Share on X (Twitter)"
            >
              <svg aria-hidden="true" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/sharer/sharer.php?u=https://ceciliakiogorafoundation.org/cancer-care&quote=Cancer%20Care%20in%20Kenya%20-%20Understanding%20the%20cancer%20burden%20and%20how%20The%20Cecilia%20Kiogora%20Foundation%20supports%20patients%20and%20families%20affected%20by%20cancer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1877F2] hover:bg-[#166fe5] transition-colors"
              aria-label="Share on Facebook"
            >
              <svg aria-hidden="true" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/sharing/share-offsite/?url=https://ceciliakiogorafoundation.org/cancer-care&title=Cancer%20Care%20in%20Kenya&summary=Understanding%20the%20cancer%20burden%20and%20how%20The%20Cecilia%20Kiogora%20Foundation%20supports%20patients%20and%20families%20affected%20by%20cancer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A66C2] hover:bg-[#095bb0] transition-colors"
              aria-label="Share on LinkedIn"
            >
              <svg aria-hidden="true" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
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
            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Kenyatta University Teaching, Referral & Research Hospital (KUTRRH)</h3>
              <p className="text-gray-700 mb-2">Location: Along Northern Bypass, Kahawa West, Nairobi</p>
              <p className="text-gray-600">
                Comprehensive Cancer Care Centre with state-of-the-art equipment including modern Linear Accelerator for precision radiotherapy. Provides surgery, chemotherapy, and radiotherapy. Can treat 60 patients daily with radiotherapy.
              </p>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Aga Khan University Hospital, Nairobi</h3>
              <p className="text-gray-700 mb-2">Location: Nairobi, Kenya</p>
              <p className="text-gray-600">
                Regional Comprehensive Cancer Programme offering early detection, specialized diagnostics, chemotherapy, radiotherapy, and palliative care. Features a specialized Breast Centre and Brachytherapy for cervical cancer treatment.
              </p>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">HCG CCK Cancer Centre</h3>
              <p className="text-gray-700 mb-2">Location: Shivachi Road, Parklands, Nairobi</p>
              <p className="text-gray-600">
                First private comprehensive cancer centre in East Africa. State-of-the-art technology for radiation therapy with world-class cancer treatment and oncologists with expansive knowledge.
              </p>
            </div>

            <div className="pl-4">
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
            <div className="bg-white p-6 rounded-lg border-2" style={{ borderColor: '#C85A32' }}>
              <div className="flex items-center mb-4">
                <svg aria-hidden="true" className="w-12 h-12 mr-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <h3 className="text-xl font-bold" style={{ color: '#C85A32' }}>Cancer Awareness Walks</h3>
              </div>
              <p className="text-black">
                We participate in cancer awareness walks to raise consciousness about early detection, prevention, and the importance of regular screening. These walks bring together survivors, families, and supporters.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-2" style={{ borderColor: '#DA9B38' }}>
              <div className="flex items-center mb-4">
                <svg aria-hidden="true" className="w-12 h-12 mr-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <h3 className="text-xl font-bold" style={{ color: '#DA9B38' }}>Cancer Survivors Day</h3>
              </div>
              <p className="text-black">
                We celebrate National Cancer Survivors Day to honor those who have survived cancer, inspire those recently diagnosed, and recognize the contributions of families and caregivers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-2" style={{ borderColor: '#2C3E4C' }}>
              <div className="flex items-center mb-4">
                <svg aria-hidden="true" className="w-12 h-12 mr-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <h3 className="text-xl font-bold" style={{ color: '#2C3E4C' }}>Patient Support</h3>
              </div>
              <p className="text-black">
                We provide emotional and practical support to cancer patients and their families, connecting them with resources, treatment facilities, and support groups throughout their journey.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-2" style={{ borderColor: '#6C8293' }}>
              <div className="flex items-center mb-4">
                <svg aria-hidden="true" className="w-12 h-12 mr-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h3 className="text-xl font-bold" style={{ color: '#6C8293' }}>Partnerships</h3>
              </div>
              <p className="text-black">
                We collaborate with leading cancer treatment facilities and organizations to ensure our beneficiaries have access to quality care and support services.
              </p>
            </div>
          </div>
        </div>

        {/* Important Dates Section */}
        <div className="rounded-lg shadow-lg p-6 md:p-8 mb-8" style={{ backgroundColor: '#A3B899' }}>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Important Cancer Awareness Dates</h2>

          {/* Events Image and Download CTA */}
          <div className="mt-8 pt-8 border-t border-gray-300">
            <div className="flex flex-col items-center">
              <Image
                src="/Events we attend.webp"
                alt="Events we attend"
                width={800}
                height={500}
                className="rounded-lg shadow-lg mb-6 w-full max-w-3xl object-cover"
              />
              <a
                href="/Events we attend.webp"
                download
                className="inline-block bg-[#2C3E4C] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1a2e3d] transition-colors"
              >
                Download Picture
              </a>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="rounded-lg shadow-lg p-8 text-center" style={{ backgroundColor: '#Ffffff' }}>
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
              href="/volunteer"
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