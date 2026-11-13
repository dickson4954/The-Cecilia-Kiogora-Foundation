'use client';

import { useState, useEffect } from 'react';

export default function CommunityOutreachArticle() {
  const [communitiesCount, setCommunitiesCount] = useState(0);
  const [familiesCount, setFamiliesCount] = useState(0);

  useEffect(() => {
    let communities = 0;
    let families = 0;

    const communitiesInterval = setInterval(() => {
      communities += 1;
      if (communities <= 15) {
        setCommunitiesCount(communities);
      } else {
        clearInterval(communitiesInterval);
      }
    }, 400);

    const familiesInterval = setInterval(() => {
      families += 1;
      if (families <= 10) {
        setFamiliesCount(families);
      } else {
        clearInterval(familiesInterval);
      }
    }, 400);

    return () => {
      clearInterval(communitiesInterval);
      clearInterval(familiesInterval);
    };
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
            Community Outreach Program
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-6">
            Engaging with local communities to provide essential support and resources for sustainable development
          </p>
          
          {/* Share Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className="text-sm font-semibold text-gray-600 mr-2">Share:</span>

            {/* X (Twitter) */}
            <a
              href="https://twitter.com/intent/tweet?text=Community%20Outreach%20Program%20-%20Engaging%20with%20local%20communities%20to%20provide%20essential%20support%20and%20resources%20for%20sustainable%20development&url=https://ceciliakiogorafoundation.org/community-outreach"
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
              href="https://www.facebook.com/sharer/sharer.php?u=https://ceciliakiogorafoundation.org/community-outreach&quote=Community%20Outreach%20Program%20-%20Engaging%20with%20local%20communities%20to%20provide%20essential%20support%20and%20resources%20for%20sustainable%20development"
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
              href="https://www.linkedin.com/sharing/share-offsite/?url=https://ceciliakiogorafoundation.org/community-outreach&title=Community%20Outreach%20Program&summary=Engaging%20with%20local%20communities%20to%20provide%20essential%20support%20and%20resources%20for%20sustainable%20development"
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
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Our Community Impact</h2>
          
          <p className="text-gray-700 mb-6">
            The Cecilia Kiogora Foundation has established a strong presence in communities across Kenya, particularly in Nairobi and surrounding counties. Our community outreach programs focus on addressing immediate needs while building long-term capacity for sustainable development.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="p-6 rounded-lg" style={{ backgroundColor: '#A3B899' }}>
              <h3 className="text-xl font-bold text-black mb-2">Communities Reached</h3>
              <p className="text-4xl font-bold text-black mb-2">{communitiesCount}+</p>
              <p className="text-black italic">Different communities across Nairobi and Kiambu counties</p>
            </div>

            <div className="p-6 rounded-lg" style={{ backgroundColor: '#A3B899' }}>
              <h3 className="text-xl font-bold text-black mb-2">Families Supported</h3>
              <p className="text-4xl font-bold text-black mb-2">{familiesCount}+</p>
              <p className="text-black italic">Families directly supported by our outreach programs</p>
            </div>
          </div>
        </div>

        {/* Where We Helped */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Where the Foundation Helped</h2>
          
          <div className="space-y-6">
            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Nairobi informal settlements</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Kibera, Mathare, and Korogocho slums
              </p>
              <p className="text-gray-600">
                The foundation provided food packages, hygiene supplies, and educational materials to over 200 families living in informal settlements. We partnered with local community leaders to identify the most vulnerable households, including elderly residents, single mothers, and families with disabled members.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Distributed 500+ food packages, 300 hygiene kits, and established 3 community support centers that continue to serve residents.
                </p>
              </div>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Rural Kiambu County communities</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Limuru, Githunguri, and Ruiru areas
              </p>
              <p className="text-gray-600">
                In rural communities, the foundation focused on agricultural support and sustainable farming initiatives. We provided seeds, farming tools, and training to smallholder farmers, helping them improve crop yields and establish sustainable food sources for their families.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Supported 50 farming families with agricultural inputs, trained 100+ farmers in sustainable practices, and helped establish 2 community gardens.
                </p>
              </div>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Youth empowerment programs</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Various community centers in Nairobi
              </p>
              <p className="text-gray-600">
                The foundation organized youth mentorship programs, vocational training workshops, and entrepreneurship sessions. We connected young people with mentors from various professions and provided starter kits for those interested in small businesses.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Trained 75+ youth in vocational skills, mentored 100+ young people, and supported 15 youth-led small businesses with startup capital.
                </p>
              </div>
            </div>

            <div className="pl-4">
              <h3 className="text-xl font-bold text-black mb-2">Elderly care initiatives</h3>
              <p className="text-gray-700 mb-2">
                <strong>Location:</strong> Senior centers and homes across Nairobi
              </p>
              <p className="text-gray-600">
                Recognizing the vulnerability of elderly community members, the foundation established regular visitation programs, provided nutritional supplements, and arranged medical checkups for isolated seniors. We also organized social activities to reduce loneliness among elderly residents.
              </p>
              <div className="mt-3 p-3 rounded" style={{ backgroundColor: '#0F8E4B' }}>
                <p className="text-sm text-white">
                  <strong>Impact:</strong> Supported 80+ elderly individuals with regular care packages, facilitated 200+ medical checkups, and created a volunteer network of 50+ youth caregivers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Initiatives */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">Key Outreach Initiatives</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg" style={{ backgroundColor: '#C85A32' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6" style={{ color: '#C85A32' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black">Food Distribution</h3>
              </div>
              <p className="text-white">
                Regular food distribution programs targeting food-insecure households, especially during holiday seasons and drought periods.
              </p>
            </div>

            <div className="p-6 rounded-lg" style={{ backgroundColor: '#DA9B38' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6" style={{ color: '#DA9B38' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black">Educational Support</h3>
              </div>
              <p className="text-white">
                Providing school supplies, textbooks, and tuition assistance to children from low-income families to ensure education access.
              </p>
            </div>

            <div className="p-6 rounded-lg" style={{ backgroundColor: '#2C3E4C' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6" style={{ color: '#2C3E4C' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Health Screenings</h3>
              </div>
              <p className="text-white">
                Organizing free health screening camps in partnership with local healthcare providers for early detection of common health issues.
              </p>
            </div>

            <div className="p-6 rounded-lg" style={{ backgroundColor: '#A3B899' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                  <svg aria-hidden="true" className="w-6 h-6" style={{ color: '#A3B899' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black">Community Building</h3>
              </div>
              <p className="text-white">
                Facilitating community dialogues, conflict resolution sessions, and cultural exchange programs to strengthen social cohesion.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Join Our Community Outreach Efforts</h2>
          <p className="text-black mb-6 max-w-2xl mx-auto">
            Your support can help us reach more communities and provide essential services to those who need them most. Together, we can build stronger, more resilient communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/donate"
              className="inline-block bg-[#2C3E4C] text-white px-8 py-3 rounded-lg font-semibold"
            >
              Support Our Outreach Programs
            </a>
            <a
              href="/contact"
              className="inline-block bg-black border-2 border-white text-white px-8 py-3 rounded-lg font-semibold"
            >
              Volunteer With Us
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}