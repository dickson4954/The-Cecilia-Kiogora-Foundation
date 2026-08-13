'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Whatwedo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cursor = cursorRef.current;
    if (!section || !cursor) return;

    // Cursor animation
    const handleMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: 'power2.out'
      });
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Stack animation for cards
    const cards = section.querySelectorAll('.tiles_stack_item');
    cards.forEach((card, index) => {
      gsap.set(card, {
        transform: `translate(${index * 0}%, ${index * 10}%) translate3d(0px, 0px, ${-index * 30}px)`,
        zIndex: cards.length - index
      });
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const services = [
    {
      id: 1,
      bgColor: 'hsla(246.88524590163937, 56.48%, 42.35%, 1.00)',
      title: 'Branding that drives conversion & funding.',
      description: 'We clarify your positioning, define a distinctive tone of voice, and build a visual system that works across acquisition and product. Each sprint ships a robust logo, pragmatic brand guidelines, and a social kit so you can launch fast. The goal is simple: perceived value up.',
      quote: 'Working with Brand Appart has been an absolute pleasure. Beyond their creativity and professionalism, there\'s a real sense of kindness and care in everything they do. The team is always open, generous, and never gets stuck on small details, they never say no. I was truly impressed by their reliability, flexibility, and collaborative spirit. I couldn\'t recommend them more!',
      author: {
        name: 'Jérémy Bendayan',
        job: 'Co-founder & COO @Jaws Group',
        image: 'https://cdn.sanity.io/images/0qihjmlq/production/9f166fedc9e5ac048f944771804e78e7f2a1294b-800x800.avif'
      },
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/a3c5de6a83f82e405ff353f562e19154bb06e4b6-362x363.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/34b583839833532b696cf40b9d909cb72bd7c1f2-362x363.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/7063fa2676befaeb16509b483699c5f3427f4f86-362x363.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/fabda2f1e72838c9727f67efc3ecdd7bde6205be-362x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/67e99dd5b2e482aa8ad408248813e4f4795bce72-362x362.avif'
      ]
    },
    {
      id: 2,
      bgColor: '#ff7722',
      title: 'Product experiences users adopt & keep using',
      description: 'We start from business goals, map the critical journeys, and prototype what actually moves the needle. Every sprint ships clear flows, a reusable UI library, and a dev-ready. Expect time-to-value down, UX friction down, retention/NPS up.',
      quote: 'A huge thank you to the entire Brand Appart team for your outstanding work on our rebranding! We\'re thrilled to have you as an integral part of the Incard team, and we can\'t wait to reveal what\'s coming next.',
      author: {
        name: 'Théo Cesarini',
        job: 'CEO & Co-Founder @Incard & @Fundree',
        image: 'https://cdn.sanity.io/images/0qihjmlq/production/b9a728001c09352b56746b1c80a927f43aaae91e-800x800.avif'
      },
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/f327a6c689813a98642e78f09dadcc921b1c4c7f-241x181.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/c7708f658ea134a5d6d01cd89bca9d5d5b7c6e80-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/b18282752ef0eadb1270bbbdc5cbb54d58bfdbb9-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/ae9471a4ff1395853a46b5d23bf34bba82535abf-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/427e2967d6055437c54e02e774aa39435eb144fc-482x362.avif'
      ]
    },
    {
      id: 3,
      bgColor: '#ff3c34',
      title: 'Web Design for growing teams & business.',
      description: 'We align messaging, page architecture, and UI. You get clear structure, sections. The site loads fast, tells the right story, and pushes to action without dev firefighting. Your team gets a scalable base they can evolve without calling us for every change.',
      quote: 'I\'ve worked with Brand Appart on multiple projects website development, landing pages for branding, and PowerPoint presentations. I love how flexible, fast, and professional the team is. That speed and agility are exactly what we needed at Ircam Amplify.',
      author: {
        name: 'Alexis Botaya',
        job: 'Managing director @Sound Experience',
        image: 'https://cdn.sanity.io/images/0qihjmlq/production/0affac3bd95f8ef439ce1af069969e3bd9b7d38e-416x416.avif'
      },
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/0d307ae56d80fa02547e33f73d903785b415aea9-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/94a212112d646b7f56954f0f4c09264f36766ee1-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/d8cfdc1021b07d7b22f583de0dd6f0e5e5eca9e6-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/35a5bafb64ce29ae66164801cb9c599a4aa186ee-482x362.avif',
        'https://cdn.sanity.io/images/0qihjmlq/production/5a1778208c02bcdfe61e1fe9d488ff889e1d0145-482x362.avif'
      ]
    },
    {
      id: 4,
      bgColor: '#785f47',
      title: 'Investor-proof decks that raise faster.',
      description: 'We craft the narrative that gets meetings and a precise ask. Design serves the story: readable numbers, rhythm across slides, and versions for teaser/one-pager. Your deck can be pitched in 5 minutes, read solo, and generates faster responses.',
      quote: '',
      author: null,
      gallery: [
        'https://cdn.sanity.io/images/0qihjmlq/production/bf04c642e6748abacc90bcb75af70bbbeff47cc2-482x362.avif'
      ]
    }
  ];

  return (
    <section id="services" className="services u-section py-20" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="headline mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="text-gray-500">What we ship.</span>
            <br />
            <span className="text-black">Our ways to move fast</span>
          </h2>
        </div>

        <div className="c-tiles-stack relative">
          {/* Custom Cursor */}
          <div 
            ref={cursorRef}
            className="cursor fixed pointer-events-none z-50 flex items-center gap-2"
            style={{ transform: 'translate(10%, 20%)' }}
          >
            <div className="text-youth text-sm font-medium">See our case studies</div>
            <div className="icon cursor-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 12 13" fill="none">
                <path d="M10 6.2973L2 6.2973" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M7.50014 8.79742C7.50014 8.79742 10.0001 6.9562 10.0001 6.2974C10.0001 5.63861 7.50012 3.79742 7.50012 3.79742" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <div className="tiles_stack_wrapper relative">
            <div className="tiles_stack_list relative" style={{ maxWidth: '400px', width: '400px', margin: '0 auto' }}>
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="tiles_stack_item absolute"
                  style={{
                    backgroundColor: service.bgColor,
                    zIndex: services.length - index,
                    transform: `translate(${index * 0}%, ${index * 10}%) translate3d(0px, 0px, ${-index * 30}px)`
                  }}
                >
                  <div className="service-card rounded-lg p-6 md:p-8 min-h-[500px]">
                    <a href="/works" className="service-card-link absolute inset-0 z-10"></a>
                    
                    <div className="service-card-title relative z-20">
                      <div className="service-card-count text-lg mb-4 opacity-70">
                        ({String(service.id).padStart(2, '0')})
                      </div>
                      <h3 className="service_card_title text-xl md:text-2xl font-bold text-white mb-4">
                        {service.title}
                      </h3>
                      <div className="service-card-desc text-white/90 text-sm md:text-base leading-relaxed">
                        {service.description}
                      </div>
                    </div>

                    <div className="service-card-content relative z-20 mt-6">
                      {service.quote && service.author && (
                        <div className="service-card-quote mb-6">
                          <blockquote className="text-xs text-white/80 italic mb-4">
                            {service.quote}
                          </blockquote>
                          <div className="author flex items-center gap-3">
                            <div className="author_pic rounded-full overflow-hidden w-10 h-10">
                              <Image
                                src={service.author.image}
                                alt={service.author.name}
                                width={40}
                                height={40}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="author-infos">
                              <span className="author_name block text-white font-medium text-sm">
                                {service.author.name}
                              </span>
                              <span className="author_job block text-white/70 text-xs">
                                {service.author.job}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {service.gallery && service.gallery.length > 0 && (
                        <div className="service-gallery-wrapper">
                          <div className="service-gallery grid grid-cols-2 gap-2">
                            {service.gallery.map((img, imgIndex) => (
                              <div
                                key={imgIndex}
                                className="service-gallery-item rounded-lg overflow-hidden aspect-video"
                              >
                                <Image
                                  src={img}
                                  alt={`Gallery ${imgIndex + 1}`}
                                  width={300}
                                  height={220}
                                  className="service-card-img w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}