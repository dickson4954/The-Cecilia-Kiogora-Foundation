'use client';

import { useState, useEffect } from 'react';

export default function EducationInitiativeArticle() {
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      if (count <= 8) {
        setStudentCount(count);
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: '#EEE6D2' }}>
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
            Education Initiative
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-6">
            Supporting educational programs for underprivileged children in rural areas to build brighter futures
          </p>
          
          {/* Share Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className="text-sm font-semibold text-gray-600 mr-2">Share:</span>

            {/* X (Twitter) */}
            <a
              href="https://twitter.com/intent/tweet?text=Education%20Initiative%20-%20Supporting%20educational%20programs%20for%20underprivileged%20children%20in%20rural%20areas%20to%20build%20brighter%20futures&url=https://ceciliakiogorafoundation.org/education-initiative"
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
              href="https://www.facebook.com/sharer/sharer.php?u=https://ceciliakiogorafoundation.org/education-initiative&quote=Education%20Initiative%20-%20Supporting%20educational%20programs%20for%20underprivileged%20children%20in%20rural%20areas%20to%20build%20brighter%20futures"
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
              href="https://www.linkedin.com/sharing/share-offsite/?url=https://ceciliakiogorafoundation.org/education-initiative&title=Education%20Initiative&summary=Supporting%20educational%20programs%20for%20underprivileged%20children%20in%20rural%20areas%20to%20build%20brighter%20futures"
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

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Our Educational Impact</h2>
          
          <p className="text-gray-700 mb-6">
            The Cecilia Kiogora Foundation believes that education is the foundation for sustainable development and community transformation. Our education initiatives focus on removing barriers to learning for children in rural and underserved areas, ensuring that every child has the opportunity to reach their full potential.
          </p>

          <div className="grid md:grid-cols-1 gap-6 mb-6">
            <div className="p-6 rounded-lg" style={{ backgroundColor: '#C85A32' }}>
              <h3 className="text-xl font-bold text-white mb-2">Students Supported</h3>
              <p className="text-4xl font-bold text-white mb-2">{studentCount}+</p>
              <p className="text-white">Children receiving educational support across rural Kenya</p>
            </div>
          </div>
        </div>

        {/* Where We Helped */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Where the Foundation Helped</h2>
          
          <div className="space-y-6">
            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Kiambu County rural schools</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Limuru, Githunguri, and Ruiru rural schools
              </p>
              <p className="text-gray-600">
                The foundation identified 5 primary schools in rural Kiambu County that lacked basic learning materials. We provided textbooks, exercise books, pens, mathematical sets, and school bags to 150 students from low-income families. The foundation also renovated dilapidated classrooms and installed proper lighting to improve the learning environment.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Supplied 1,500+ textbooks, renovated 8 classrooms, and improved learning conditions for 150 students. School attendance increased by 40% following our intervention.
                </p>
              </div>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Machakos County secondary education</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Machakos Town and surrounding rural areas
              </p>
              <p className="text-gray-600">
                In partnership with local secondary schools, the foundation established a scholarship program for high-performing students from financially disadvantaged backgrounds. We covered school fees, examination fees, and provided monthly stipends for personal expenses. The program also included mentorship sessions to guide students through their academic journey.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Sponsored 45 secondary school students, with 95% progressing to tertiary education. 3 scholarship recipients have since joined universities with full financial support.
                </p>
              </div>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Vocational training for youth</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Technical training institutes in Nairobi and Kiambu
              </p>
              <p className="text-gray-600">
                For youth who may not pursue traditional academic paths, the foundation partnered with technical training institutes to sponsor vocational courses. We supported youth in areas such as carpentry, tailoring, electrical installation, and hospitality. The program included practical skills training and business development support for graduates.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Trained 85 youth in various vocational skills, with 70% now self-employed or working in their chosen trades. 12 graduates have started their own small businesses.
                </p>
              </div>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Direct Student Support Program</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Various schools across Kenya
              </p>
              <p className="text-gray-600">
                We have directly supported 5+ students by paying their school fees and securing admission to schools for them. These students, who were unable to continue their education due to financial constraints, are now attending school regularly. The foundation covers their tuition, examination fees, and provides essential learning materials to ensure they can focus on their studies without financial burden.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Successfully enrolled 5+ students in school, with full fee payment and ongoing support. These students are now progressing well in their studies and have a clear path to completing their education.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Programs */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Key Education Programs</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg" style={{ backgroundColor: '#C85A32' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6" style={{ color: '#C85A32' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black">Scholarship Program</h3>
              </div>
              <p className="text-white">
                Full and partial scholarships for secondary and tertiary education targeting bright students from low-income families.
              </p>
            </div>

            <div className="p-6 rounded-lg" style={{ backgroundColor: '#2C3E4C' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6" style={{ color: '#2C3E4C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black">Mentorship Program</h3>
              </div>
              <p className="text-white">
                Connecting students with professionals and role models who provide guidance, career advice, and academic support.
              </p>
            </div>

            <div className="p-6 rounded-lg" style={{ backgroundColor: '#A3B899' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6" style={{ color: '#A3B899' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black">School Infrastructure</h3>
              </div>
              <p className="text-white">
                Renovating classrooms, constructing libraries, and improving sanitation facilities in partner schools.
              </p>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Success Stories</h2>
          
          <div className="space-y-6">
            <div className="p-6 rounded-lg" style={{ backgroundColor: '#6C8293' }}>
              <h3 className="text-xl font-bold text-white mb-2">From Village to University</h3>
              <p className="text-white">
                Mary, a student from rural Kiambu, was on the verge of dropping out due to lack of school fees. The foundation provided a full scholarship through her secondary education. She excelled in her exams and is now pursuing a degree in Medicine at the University of Nairobi, with the foundation continuing to support her tertiary education.
              </p>
            </div>

            <div className="p-6 rounded-lg" style={{ backgroundColor: '#A8624E' }}>
              <h3 className="text-xl font-bold text-white mb-2">Building Future Leaders</h3>
              <p className="text-white">
                The mentorship program connected 50 students with professionals in various fields. One mentee, James, was matched with an engineer who guided him through his secondary education. James is now studying engineering at a technical college and plans to return to his community to inspire other young people.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Support Education Today</h2>
          <p className="text-black mb-6 max-w-2xl mx-auto">
            Your support can help more children access quality education and build brighter futures for themselves and their communities. Every child deserves the chance to learn and grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block bg-[#2C3E4C] text-white px-8 py-3 rounded-lg font-semibold"
            >
              Sponsor a Child&rsquo;s Education
            </a>
            <a
              href="/contact"
              className="inline-block bg-black border-2 border-white text-white px-8 py-3 rounded-lg font-semibold"
            >
              Become a Mentor
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}