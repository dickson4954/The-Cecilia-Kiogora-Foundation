'use client';

export default function EducationInitiativeArticle() {
  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: '#Ffffff' }}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
            Education Initiative
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Supporting educational programs for underprivileged children in rural areas to build brighter futures
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Our Educational Impact</h2>
          
          <p className="text-gray-700 mb-6">
            The Cecilia Kiogora Foundation believes that education is the foundation for sustainable development and community transformation. Our education initiatives focus on removing barriers to learning for children in rural and underserved areas, ensuring that every child has the opportunity to reach their full potential.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-green-800 mb-2">Students Supported</h3>
              <p className="text-4xl font-bold text-green-900 mb-2">300+</p>
              <p className="text-gray-700">Children receiving educational support across rural Kenya</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-800 mb-2">Schools Partnered</h3>
              <p className="text-4xl font-bold text-blue-900 mb-2">12</p>
              <p className="text-gray-700">Primary and secondary schools in Kiambu and Machakos counties</p>
            </div>
          </div>
        </div>

        {/* Where We Helped */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Where the Foundation Helped</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Kiambu County rural schools</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Limuru, Githunguri, and Ruiru rural schools
              </p>
              <p className="text-gray-600">
                The foundation identified 5 primary schools in rural Kiambu County that lacked basic learning materials. We provided textbooks, exercise books, pens, mathematical sets, and school bags to 150 students from low-income families. The foundation also renovated dilapidated classrooms and installed proper lighting to improve the learning environment.
              </p>
              <div className="mt-3 p-3 bg-green-50 rounded">
                <p className="text-sm text-green-800">
                  <strong>Impact:</strong> Supplied 1,500+ textbooks, renovated 8 classrooms, and improved learning conditions for 150 students. School attendance increased by 40% following our intervention.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Machakos County secondary education</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Machakos Town and surrounding rural areas
              </p>
              <p className="text-gray-600">
                In partnership with local secondary schools, the foundation established a scholarship program for high-performing students from financially disadvantaged backgrounds. We covered school fees, examination fees, and provided monthly stipends for personal expenses. The program also included mentorship sessions to guide students through their academic journey.
              </p>
              <div className="mt-3 p-3 bg-blue-50 rounded">
                <p className="text-sm text-blue-800">
                  <strong>Impact:</strong> Sponsored 45 secondary school students, with 95% progressing to tertiary education. 3 scholarship recipients have since joined universities with full financial support.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Early childhood development centers</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Community-based ECD centers in informal settlements
              </p>
              <p className="text-gray-600">
                Recognizing the importance of early education, the foundation supported 4 early childhood development centers in Nairobi&rsquo;s informal settlements. We provided age-appropriate learning materials, play equipment, and trained caregivers in early childhood education methodologies. We also established feeding programs to ensure children received proper nutrition while at school.
              </p>
              <div className="mt-3 p-3 bg-purple-50 rounded">
                <p className="text-sm text-purple-800">
                  <strong>Impact:</strong> Supported 120 children aged 3-6 years, improved school readiness, and established daily feeding programs for all enrolled children.
                </p>
              </div>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Vocational training for youth</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Technical training institutes in Nairobi and Kiambu
              </p>
              <p className="text-gray-600">
                For youth who may not pursue traditional academic paths, the foundation partnered with technical training institutes to sponsor vocational courses. We supported youth in areas such as carpentry, tailoring, electrical installation, and hospitality. The program included practical skills training and business development support for graduates.
              </p>
              <div className="mt-3 p-3 bg-orange-50 rounded">
                <p className="text-sm text-orange-800">
                  <strong>Impact:</strong> Trained 85 youth in various vocational skills, with 70% now self-employed or working in their chosen trades. 12 graduates have started their own small businesses.
                </p>
              </div>
            </div>

            <div className="border-l-4 pl-4" style={{ borderColor: '#C85A32' }}>
              <h3 className="text-xl font-bold text-black mb-2">Direct Student Support Program</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Various schools across Kenya
              </p>
              <p className="text-gray-600">
                We have directly supported 5+ students by paying their school fees and securing admission to schools for them. These students, who were unable to continue their education due to financial constraints, are now attending school regularly. The foundation covers their tuition, examination fees, and provides essential learning materials to ensure they can focus on their studies without financial burden.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#C85A32' }}>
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
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-pink-800">Scholarship Program</h3>
              </div>
              <p className="text-gray-700">
                Full and partial scholarships for secondary and tertiary education targeting bright students from low-income families.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-purple-800">School Supplies Distribution</h3>
              </div>
              <p className="text-gray-700">
                Annual distribution of textbooks, stationery, uniforms, and learning materials to under-resourced schools.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-800">Mentorship Program</h3>
              </div>
              <p className="text-gray-700">
                Connecting students with professionals and role models who provide guidance, career advice, and academic support.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800">School Infrastructure</h3>
              </div>
              <p className="text-gray-700">
                Renovating classrooms, constructing libraries, and improving sanitation facilities in partner schools.
              </p>
            </div>
          </div>
        </div>

        {/* Success Stories */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Success Stories</h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-black mb-2">From Village to University</h3>
              <p className="text-gray-700">
                Mary, a student from rural Kiambu, was on the verge of dropping out due to lack of school fees. The foundation provided a full scholarship through her secondary education. She excelled in her exams and is now pursuing a degree in Medicine at the University of Nairobi, with the foundation continuing to support her tertiary education.
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-black mb-2">Building Future Leaders</h3>
              <p className="text-gray-700">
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